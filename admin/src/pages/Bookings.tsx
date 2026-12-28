import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { BOOKING_SOURCES, BOOKING_STATUSES, STAY_OPTIONS, sourceLabel, stayLabel, type Booking, type BookingStatus } from "../../../backend/shared";
import { api } from "../api";

const when = (iso: string) => new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });
const day = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
export const stayDates = (b: Booking) => (b.checkIn ? `${day(b.checkIn)}${b.checkOut ? ` to ${day(b.checkOut)}` : ""}` : "No dates");

type TableProps = { bookings: Booking[]; onStatus?: (id: number, status: BookingStatus) => void };

/** Used on the dashboard (read-only) and on the Bookings page (with the status dropdown). */
export function BookingTable({ bookings, onStatus }: TableProps) {
  return (
    <div className="adm-card adm-tablewrap">
      <table className="adm-table">
        <thead>
          <tr><th>Received</th><th>Guest</th><th>Resort</th><th>Stay</th><th>Source</th><th>Status</th><th aria-label="Actions" /></tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b.id}>
              <td data-label="Received">{when(b.createdAt)}</td>
              <td data-label="Guest">
                <Link to={`/bookings/${b.id}`} className="adm-rowlink adm-rowlink--sm">{b.guestName || "Not given yet"}</Link>
                <span className="adm-sub">{[b.phone, b.email].filter(Boolean).join(" · ") || "No contact details"}</span>
              </td>
              <td data-label="Resort">{stayLabel(b.stay)}</td>
              <td data-label="Stay">{stayDates(b)}{b.guests && <span className="adm-sub">{b.guests}</span>}</td>
              <td data-label="Source"><span className={`adm-badge adm-badge--${b.source}`}>{sourceLabel(b.source)}</span></td>
              <td data-label="Status">
                {onStatus ? (
                  <select className="adm-input adm-input--sm" value={b.status} aria-label={`Status for booking ${b.id}`} onChange={(e) => onStatus(b.id, e.target.value as BookingStatus)}>
                    {BOOKING_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                  </select>
                ) : (
                  <span className={`adm-badge adm-badge--${b.status}`}>{BOOKING_STATUSES.find((s) => s.value === b.status)?.label}</span>
                )}
              </td>
              <td className="adm-rowactions"><Link to={`/bookings/${b.id}`}>Open</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

type Result = { bookings: Booking[]; total: number; page: number; pages: number };

export default function BookingsPage() {
  const [params, setParams] = useSearchParams();
  const [data, setData] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const [q, setQ] = useState(params.get("q") ?? "");
  const timer = useRef<number | undefined>(undefined);
  const search = params.toString();

  const load = useCallback(() => {
    api<Result>(`/bookings?${search}`)
      .then((r) => {
        setData(r);
        setError("");
      })
      .catch((e: Error) => setError(e.message));
  }, [search]);
  useEffect(load, [load]);

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key !== "page") next.delete("page");
    setParams(next, { replace: true });
  };

  const onQ = (value: string) => {
    setQ(value);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setParam("q", value.trim()), 350);
  };

  const changeStatus = async (id: number, status: BookingStatus) => {
    try {
      const r = await api<{ booking: Booking }>(`/bookings/${id}`, { method: "PATCH", body: { status } });
      setData((d) => (d ? { ...d, bookings: d.bookings.map((b) => (b.id === id ? r.booking : b)) } : d));
    } catch (e) {
      setError((e as Error).message);
    }
  };

  const filtered = ["source", "status", "stay", "q", "from", "to"].some((k) => params.get(k));
  const exportQuery = new URLSearchParams(params);
  exportQuery.delete("page");

  return (
    <>
      <div className="adm-pagehead">
        <h1 className="adm-h1">Bookings</h1>
        <div className="adm-pagehead__side">
          <a href={`/api/admin/bookings/export?${exportQuery}`} className="adm-btn">Download for Excel</a>
          <Link to="/bookings/new" className="adm-btn adm-btn--primary">Add a booking</Link>
        </div>
      </div>

      <div className="adm-card adm-filters">
        <label className="adm-filter adm-filter--wide"><span>Search</span><input className="adm-input adm-input--sm" value={q} onChange={(e) => onQ(e.target.value)} placeholder="Name, phone, email or notes" /></label>
        <label className="adm-filter"><span>Source</span>
          <select className="adm-input adm-input--sm" value={params.get("source") ?? ""} onChange={(e) => setParam("source", e.target.value)}>
            <option value="">All</option>
            {BOOKING_SOURCES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </label>
        <label className="adm-filter"><span>Status</span>
          <select className="adm-input adm-input--sm" value={params.get("status") ?? ""} onChange={(e) => setParam("status", e.target.value)}>
            <option value="">All</option>
            {BOOKING_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </label>
        <label className="adm-filter"><span>Resort</span>
          <select className="adm-input adm-input--sm" value={params.get("stay") ?? ""} onChange={(e) => setParam("stay", e.target.value)}>
            <option value="">All</option>
            {STAY_OPTIONS.map((s) => <option key={s.slug} value={s.slug}>{s.label}</option>)}
          </select>
        </label>
        <label className="adm-filter adm-filter--date"><span>Received from</span><input type="date" className="adm-input adm-input--sm" value={params.get("from") ?? ""} onChange={(e) => setParam("from", e.target.value)} /></label>
        <label className="adm-filter adm-filter--date"><span>Received to</span><input type="date" className="adm-input adm-input--sm" value={params.get("to") ?? ""} onChange={(e) => setParam("to", e.target.value)} /></label>
        {filtered && <button type="button" className="adm-link adm-filters__clear" onClick={() => { setQ(""); setParams({}, { replace: true }); }}>Clear filters</button>}
      </div>

      {error && <p className="adm-alert adm-alert--bad" role="alert">{error}</p>}
      {!error && data === null && <p className="adm-loading">Loading bookings…</p>}
      {data && data.bookings.length === 0 && (
        <div className="adm-card adm-empty">
          <p>{filtered ? "No bookings match these filters." : "No bookings yet."}</p>
          {!filtered && <Link to="/bookings/new" className="adm-btn adm-btn--primary">Add the first booking</Link>}
        </div>
      )}
      {data && data.bookings.length > 0 && (
        <>
          <p className="adm-hint adm-count-line">{data.total} {data.total === 1 ? "booking" : "bookings"}</p>
          <BookingTable bookings={data.bookings} onStatus={changeStatus} />
          {data.pages > 1 && (
            <div className="adm-pager">
              <button type="button" className="adm-btn" disabled={data.page <= 1} onClick={() => setParam("page", String(data.page - 1))}>Previous</button>
              <span>Page {data.page} of {data.pages}</span>
              <button type="button" className="adm-btn" disabled={data.page >= data.pages} onClick={() => setParam("page", String(data.page + 1))}>Next</button>
            </div>
          )}
        </>
      )}
    </>
  );
}
