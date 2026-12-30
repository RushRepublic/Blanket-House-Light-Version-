import { randomBytes } from "node:crypto";
import { execute, query } from "./db";
import { sendToSheet, sheetsConfigured } from "./sheets";
import {
  BOOKING_SOURCES,
  BOOKING_STATUSES,
  STAY_OPTIONS,
  stayLabel,
  sourceLabel,
  type Booking,
  type BookingErrors,
  type BookingPayload,
  type BookingSource,
  type BookingStatus,
  type ClickKind,
  type DashboardStats,
  phoneProblem,
} from "./shared";

// Everything about bookings: counting clicks on the website's booking widget, saving enquiry forms,
// staff entering bookings by hand, and the numbers shown on the admin dashboard.
// "Today" and the daily chart use Indian time (UTC+5:30); the database itself stores UTC.

const IST = "INTERVAL 330 MINUTE";

type Row = {
  id: number;
  source: BookingSource;
  status: BookingStatus;
  stay: string;
  guest_name: string;
  email: string;
  phone: string;
  check_in: string | null;
  check_out: string | null;
  guests: string;
  notes: string;
  page: string;
  created_at: Date;
};

const COLUMNS = `id, source, status, stay, guest_name, email, phone,
  DATE_FORMAT(check_in, '%Y-%m-%d') AS check_in, DATE_FORMAT(check_out, '%Y-%m-%d') AS check_out,
  guests, notes, page, created_at`;

const toBooking = (r: Row): Booking => ({
  id: r.id,
  source: r.source,
  status: r.status,
  stay: r.stay,
  guestName: r.guest_name,
  email: r.email,
  phone: r.phone,
  checkIn: r.check_in,
  checkOut: r.check_out,
  guests: r.guests,
  notes: r.notes,
  page: r.page,
  createdAt: new Date(r.created_at).toISOString(),
});

// ---------- Cleaning what people type ----------

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim().slice(0, max) : "");
const oneLine = (v: unknown, max: number) => clean(v, max).replace(/\s+/g, " ");
const isDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(`${v}T00:00:00Z`)) && new Date(`${v}T00:00:00Z`).toISOString().startsWith(v);
const dateOrNull = (v: unknown) => {
  const s = oneLine(v, 10);
  return isDate(s) ? s : null;
};
const stayOf = (v: unknown) => {
  const s = oneLine(v, 60);
  return STAY_OPTIONS.some((o) => o.slug === s) ? s : "all";
};
const GUEST_LABELS: Record<string, string> = { "2a": "2 adults", "2a1c": "2 adults, 1 child", group: "Family or group" };
const guestsOf = (v: unknown) => {
  const s = oneLine(v, 40);
  return GUEST_LABELS[s] ?? s;
};
const pageOf = (v: unknown) => {
  const s = oneLine(v, 200);
  return s.startsWith("/") ? s : "";
};
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phoneOk = (v: string) => /^[+\d][\d\s().-]{5,}$/.test(v) && v.replace(/\D/g, "").length >= 6;

// ---------- Public: the website reports what visitors do ----------

/** Someone pressed "Begin your stay" with their dates filled in. Counts as one booking request. */
export async function trackWidgetSearch(raw: Record<string, unknown>): Promise<{ id: number; token: string }> {
  const checkIn = dateOrNull(raw.checkin);
  const checkOut = dateOrNull(raw.checkout);
  const token = randomBytes(16).toString("hex");
  const res = await execute(
    `INSERT INTO bookings (source, status, stay, check_in, check_out, guests, notes, page, token, created_at)
     VALUES ('widget', 'new', ?, ?, ?, ?, '', ?, ?, UTC_TIMESTAMP())`,
    [stayOf(raw.stay), checkIn, checkOut && checkIn && checkOut >= checkIn ? checkOut : null, guestsOf(raw.guests), pageOf(raw.page), token],
  );
  return { id: res.insertId, token };
}

const CLICKS: ClickKind[] = ["reserve", "call", "whatsapp", "email"];
export const isClickKind = (v: unknown): v is ClickKind => typeof v === "string" && (CLICKS as string[]).includes(v);

/** A visitor pressed Reserve, Call, WhatsApp or Email in the side bar. */
export async function trackClick(kind: ClickKind, page: unknown) {
  await execute("INSERT INTO click_events (kind, page, created_at) VALUES (?, ?, UTC_TIMESTAMP())", [kind, pageOf(page)]);
}

type EnquiryResult = { ok: true; id: number } | { ok: false; errors: Record<string, string> };

/** Adds the enquiry to the Google Sheet. The enquiry is already saved in the database, so a sheet problem is only logged. */
async function copyToSheet(raw: Record<string, unknown>, e: { name: string; email: string; phone: string; message: string; checkIn: string | null; checkOut: string | null }) {
  if (!sheetsConfigured()) return;
  try {
    await sendToSheet({
      form: "enquiry",
      stay: stayOf(raw.stay),
      name: e.name,
      phone: e.phone,
      email: e.email,
      checkin: e.checkIn ?? "",
      checkout: e.checkIn && e.checkOut ? e.checkOut : "",
      guests: guestsOf(raw.guests),
      message: e.message,
      page: pageOf(raw.page),
    });
  } catch (err) {
    console.error("[sheets] enquiry not added:", (err as Error).message);
  }
}

/** The enquiry form under the booking widget. Upgrades the visitor's widget request when it is still theirs. */
export async function submitEnquiry(raw: Record<string, unknown>): Promise<EnquiryResult> {
  const errors: Record<string, string> = {};
  const name = oneLine(raw.name, 120);
  const email = oneLine(raw.email, 190).toLowerCase();
  const phone = oneLine(raw.phone, 40);
  if (name.length < 2) errors.name = "Please enter your name.";
  if (!email && !phone) errors.phone = "Please add a phone number or an email so we can reach you.";
  if (email && !EMAIL.test(email)) errors.email = "That email address does not look right.";
  if (phone) {
    const problem = phoneProblem(phone);
    if (problem) errors.phone = problem;
  }
  if (Object.keys(errors).length) return { ok: false, errors };

  const message = clean(raw.message, 1000);
  const checkIn = dateOrNull(raw.checkin);
  const checkOutRaw = dateOrNull(raw.checkout);
  const checkOut = checkIn && checkOutRaw && checkOutRaw >= checkIn ? checkOutRaw : null;

  const widgetId = Number(raw.widgetId);
  const token = typeof raw.token === "string" ? raw.token : "";
  if (Number.isInteger(widgetId) && widgetId > 0 && /^[a-f0-9]{32}$/.test(token)) {
    const upgraded = await execute(
      `UPDATE bookings SET source = 'form', guest_name = ?, email = ?, phone = ?, notes = ?
       WHERE id = ? AND token = ? AND source = 'widget' AND guest_name = '' AND created_at > UTC_TIMESTAMP() - INTERVAL 2 HOUR`,
      [name, email, phone, message, widgetId, token],
    );
    if (upgraded.affectedRows) {
      await copyToSheet(raw, { name, email, phone, message, checkIn, checkOut });
      return { ok: true, id: widgetId };
    }
  }
  const res = await execute(
    `INSERT INTO bookings (source, status, stay, guest_name, email, phone, check_in, check_out, guests, notes, page, created_at)
     VALUES ('form', 'new', ?, ?, ?, ?, ?, ?, ?, ?, ?, UTC_TIMESTAMP())`,
    [stayOf(raw.stay), name, email, phone, checkIn, checkOut, guestsOf(raw.guests), message, pageOf(raw.page)],
  );
  await copyToSheet(raw, { name, email, phone, message, checkIn, checkOut });
  return { ok: true, id: res.insertId };
}

// ---------- Admin: the bookings list ----------

export type BookingFilters = { source?: string; status?: string; stay?: string; q?: string; from?: string; to?: string };

function whereOf(f: BookingFilters): { sql: string; params: unknown[] } {
  const parts: string[] = [];
  const params: unknown[] = [];
  const add = (sql: string, ...values: unknown[]) => {
    parts.push(sql);
    params.push(...values);
  };
  if (BOOKING_SOURCES.some((s) => s.value === f.source)) add("source = ?", f.source);
  if (BOOKING_STATUSES.some((s) => s.value === f.status)) add("status = ?", f.status);
  if (f.stay && STAY_OPTIONS.some((s) => s.slug === f.stay)) add("stay = ?", f.stay);
  if (f.q) {
    const like = `%${f.q.replace(/[\\%_]/g, "\\$&").slice(0, 80)}%`;
    parts.push("(guest_name LIKE ? OR email LIKE ? OR phone LIKE ? OR notes LIKE ?)");
    params.push(like, like, like, like);
  }
  if (f.from && isDate(f.from)) add(`DATE(created_at + ${IST}) >= ?`, f.from);
  if (f.to && isDate(f.to)) add(`DATE(created_at + ${IST}) <= ?`, f.to);
  return { sql: parts.length ? `WHERE ${parts.join(" AND ")}` : "", params };
}

export const PAGE_SIZE = 50;

export async function listBookings(f: BookingFilters, page = 1): Promise<{ bookings: Booking[]; total: number; page: number; pages: number }> {
  const w = whereOf(f);
  const [{ n }] = await query<{ n: number }>(`SELECT COUNT(*) AS n FROM bookings ${w.sql}`, w.params);
  const total = Number(n);
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const p = Math.min(Math.max(1, Math.floor(page) || 1), pages);
  const rows = await query<Row>(`SELECT ${COLUMNS} FROM bookings ${w.sql} ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?`, [...w.params, PAGE_SIZE, (p - 1) * PAGE_SIZE]);
  return { bookings: rows.map(toBooking), total, page: p, pages };
}

export async function getBooking(id: number): Promise<Booking | null> {
  const rows = await query<Row>(`SELECT ${COLUMNS} FROM bookings WHERE id = ?`, [id]);
  return rows[0] ? toBooking(rows[0]) : null;
}

type Validated = { ok: true; value: BookingPayload } | { ok: false; errors: BookingErrors };

/** Checks what staff typed in the booking form. `source` is fixed by the caller, never taken from the form. */
export function validateBooking(raw: Record<string, unknown>, source: BookingSource): Validated {
  const errors: BookingErrors = {};
  const guestName = oneLine(raw.guestName, 120);
  const email = oneLine(raw.email, 190).toLowerCase();
  const phone = oneLine(raw.phone, 40);
  const status = BOOKING_STATUSES.find((s) => s.value === raw.status)?.value ?? "new";
  const checkIn = dateOrNull(raw.checkIn);
  const checkOut = dateOrNull(raw.checkOut);

  if (source !== "widget" && guestName.length < 2) errors.guestName = "Enter the guest's name.";
  if (source === "manual" && !email && !phone) errors.phone = "Add a phone number or an email.";
  if (email && !EMAIL.test(email)) errors.email = "That email address does not look right.";
  if (phone && !phoneOk(phone)) errors.phone = "That phone number does not look right.";
  if (typeof raw.checkIn === "string" && raw.checkIn && !checkIn) errors.checkIn = "Choose a valid check-in date.";
  if (typeof raw.checkOut === "string" && raw.checkOut && !checkOut) errors.checkOut = "Choose a valid check-out date.";
  if (checkIn && checkOut && checkOut < checkIn) errors.checkOut = "Check-out must be on or after check-in.";
  if (Object.keys(errors).length) return { ok: false, errors };

  return {
    ok: true,
    value: { source, status, stay: stayOf(raw.stay), guestName, email, phone, checkIn, checkOut, guests: guestsOf(raw.guests), notes: clean(raw.notes, 2000) },
  };
}

export async function saveBooking(id: number | null, raw: Record<string, unknown>): Promise<{ ok: true; booking: Booking } | { ok: false; errors: BookingErrors; status: number }> {
  let source: BookingSource = "manual";
  if (id !== null) {
    const existing = await getBooking(id);
    if (!existing) return { ok: false, errors: { form: "That booking was not found." }, status: 404 };
    source = existing.source;
  }
  const v = validateBooking(raw, source);
  if (!v.ok) return { ok: false, errors: v.errors, status: 422 };
  const b = v.value;
  const values = [b.status, b.stay, b.guestName, b.email, b.phone, b.checkIn, b.checkOut, b.guests, b.notes];
  if (id === null) {
    const res = await execute(
      `INSERT INTO bookings (source, status, stay, guest_name, email, phone, check_in, check_out, guests, notes, created_at)
       VALUES ('manual', ?, ?, ?, ?, ?, ?, ?, ?, ?, UTC_TIMESTAMP())`,
      values,
    );
    id = res.insertId;
  } else {
    await execute(
      "UPDATE bookings SET status = ?, stay = ?, guest_name = ?, email = ?, phone = ?, check_in = ?, check_out = ?, guests = ?, notes = ? WHERE id = ?",
      [...values, id],
    );
  }
  return { ok: true, booking: (await getBooking(id))! };
}

export async function setBookingStatus(id: number, status: unknown): Promise<Booking | null> {
  const s = BOOKING_STATUSES.find((x) => x.value === status)?.value;
  if (!s) return null;
  await execute("UPDATE bookings SET status = ? WHERE id = ?", [s, id]);
  return getBooking(id);
}

export async function deleteBooking(id: number) {
  await execute("DELETE FROM bookings WHERE id = ?", [id]);
}

// ---------- Admin: spreadsheet export ----------

// A cell that starts with = + - @ would run as a formula when opened in Excel, so it is prefixed with an apostrophe.
const cell = (v: string) => {
  const safe = /^[=+\-@\t\r]/.test(v) ? `'${v}` : v;
  return `"${safe.replace(/"/g, '""')}"`;
};

export async function bookingsCsv(f: BookingFilters): Promise<string> {
  const w = whereOf(f);
  const rows = await query<Row>(`SELECT ${COLUMNS} FROM bookings ${w.sql} ORDER BY created_at DESC, id DESC LIMIT 20000`, w.params);
  const head = ["ID", "Received (IST)", "Source", "Status", "Resort", "Guest", "Phone", "Email", "Check-in", "Check-out", "Guests", "Notes", "Page"];
  const lines = [head.map(cell).join(",")];
  for (const r of rows) {
    const b = toBooking(r);
    const received = new Date(new Date(b.createdAt).getTime() + 330 * 60000).toISOString().replace("T", " ").slice(0, 16);
    lines.push(
      [String(b.id), received, sourceLabel(b.source), BOOKING_STATUSES.find((s) => s.value === b.status)?.label ?? b.status, stayLabel(b.stay), b.guestName, b.phone, b.email, b.checkIn ?? "", b.checkOut ?? "", b.guests, b.notes, b.page]
        .map(cell)
        .join(","),
    );
  }
  return "\ufeff" + lines.join("\r\n") + "\r\n"; // the BOM makes Excel read accents and rupee signs correctly
}

// ---------- Admin: dashboard numbers ----------

const istDay = (offsetDays: number) => new Date(Date.now() + 330 * 60000 - offsetDays * 86400000).toISOString().slice(0, 10);

export async function dashboardStats(): Promise<DashboardStats> {
  const live = "status <> 'cancelled'";
  const [t] = await query<Record<string, number | string | null>>(
    `SELECT
       SUM(status <> 'cancelled') AS total,
       SUM(status <> 'cancelled' AND DATE(created_at + ${IST}) = DATE(UTC_TIMESTAMP() + ${IST})) AS today,
       SUM(status <> 'cancelled' AND created_at >= UTC_TIMESTAMP() - INTERVAL 7 DAY) AS week,
       SUM(status <> 'cancelled' AND created_at >= UTC_TIMESTAMP() - INTERVAL 30 DAY) AS month,
       SUM(status = 'confirmed') AS confirmed,
       SUM(status = 'cancelled') AS cancelled
     FROM bookings`,
  );
  const n = (v: unknown) => Number(v ?? 0);

  const bySource: Record<BookingSource, number> = { widget: 0, form: 0, manual: 0 };
  for (const r of await query<{ source: BookingSource; c: number }>(`SELECT source, COUNT(*) AS c FROM bookings WHERE ${live} GROUP BY source`)) bySource[r.source] = n(r.c);

  const byStay = (await query<{ stay: string; c: number }>(`SELECT stay, COUNT(*) AS c FROM bookings WHERE ${live} GROUP BY stay ORDER BY c DESC`)).map((r) => ({ stay: r.stay, count: n(r.c) }));

  const days: DashboardStats["daily"] = [];
  const index = new Map<string, number>();
  for (let i = 29; i >= 0; i--) {
    const date = istDay(i);
    index.set(date, days.length);
    days.push({ date, widget: 0, form: 0, manual: 0 });
  }
  const daily = await query<{ d: string; source: BookingSource; c: number }>(
    `SELECT DATE_FORMAT(created_at + ${IST}, '%Y-%m-%d') AS d, source, COUNT(*) AS c FROM bookings
     WHERE ${live} AND created_at >= UTC_TIMESTAMP() - INTERVAL 32 DAY GROUP BY d, source`,
  );
  for (const r of daily) {
    const i = index.get(r.d);
    if (i !== undefined) days[i][r.source] = n(r.c);
  }

  const clicks: DashboardStats["clicks"] = { reserve: 0, call: 0, whatsapp: 0, email: 0 };
  for (const r of await query<{ kind: ClickKind; c: number }>("SELECT kind, COUNT(*) AS c FROM click_events WHERE created_at >= UTC_TIMESTAMP() - INTERVAL 30 DAY GROUP BY kind")) {
    if (r.kind in clicks) clicks[r.kind] = n(r.c);
  }

  const recent = (await query<Row>(`SELECT ${COLUMNS} FROM bookings ORDER BY created_at DESC, id DESC LIMIT 8`)).map(toBooking);

  return {
    totals: { all: n(t.total), today: n(t.today), week: n(t.week), month: n(t.month), confirmed: n(t.confirmed), cancelled: n(t.cancelled) },
    bySource,
    byStay,
    daily: days,
    clicks,
    recent,
  };
}
