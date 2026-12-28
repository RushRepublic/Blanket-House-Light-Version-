import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { BOOKING_STATUSES, STAY_OPTIONS, sourceLabel, type Booking, type BookingErrors } from "../../../backend/shared";
import { ApiError, api } from "../api";
import { useConfirm } from "../confirm";

type Form = { status: string; stay: string; guestName: string; phone: string; email: string; checkIn: string; checkOut: string; guests: string; notes: string };
const blank: Form = { status: "confirmed", stay: "all", guestName: "", phone: "", email: "", checkIn: "", checkOut: "", guests: "", notes: "" };

const fromBooking = (b: Booking): Form => ({ status: b.status, stay: b.stay, guestName: b.guestName, phone: b.phone, email: b.email, checkIn: b.checkIn ?? "", checkOut: b.checkOut ?? "", guests: b.guests, notes: b.notes });

export default function BookingEditorPage() {
  const confirm = useConfirm();
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState<Form>(blank);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [errors, setErrors] = useState<BookingErrors>({});
  const [loading, setLoading] = useState(Boolean(id));
  const [loadError, setLoadError] = useState("");
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!id) return;
    api<{ booking: Booking }>(`/bookings/${id}`)
      .then((r) => {
        setBooking(r.booking);
        setForm(fromBooking(r.booking));
      })
      .catch((e: Error) => setLoadError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  const set = (key: keyof Form, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setSaved(false);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErrors({});
    setSaved(false);
    try {
      const r = await api<{ booking: Booking }>(id ? `/bookings/${id}` : "/bookings", { method: id ? "PUT" : "POST", body: form });
      if (!id) {
        navigate("/bookings", { replace: true });
        return;
      }
      setBooking(r.booking);
      setForm(fromBooking(r.booking));
      setSaved(true);
    } catch (err) {
      setErrors(err instanceof ApiError && err.errors ? (err.errors as BookingErrors) : { form: (err as Error).message });
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    if (!id || !(await confirm({ title: "Delete this booking?", message: "This cannot be undone.", confirmLabel: "Delete booking", danger: true }))) return;
    setBusy(true);
    try {
      await api(`/bookings/${id}`, { method: "DELETE" });
      navigate("/bookings", { replace: true });
    } catch (err) {
      setErrors({ form: (err as Error).message });
      setBusy(false);
    }
  };

  if (loading) return <p className="adm-loading">Loading…</p>;
  if (loadError) return (
    <>
      <p className="adm-alert adm-alert--bad" role="alert">{loadError}</p>
      <Link to="/bookings" className="adm-btn">Back to bookings</Link>
    </>
  );

  const err = (k: keyof BookingErrors) => errors[k] && <p className="adm-err" role="alert">{errors[k]}</p>;

  return (
    <>
      <div className="adm-pagehead">
        <div>
          <p className="adm-crumb"><Link to="/bookings">Bookings</Link> / {id ? `Booking ${id}` : "New"}</p>
          <h1 className="adm-h1">{id ? "Booking details" : "Add a booking"}</h1>
        </div>
      </div>

      <form onSubmit={submit} className="adm-card adm-narrow adm-narrow--wide">
        {booking && (
          <p className="adm-status">
            <strong>{sourceLabel(booking.source)}</strong> · received {new Date(booking.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" })}
            {booking.page && <span className="adm-sub">From the page {booking.page}</span>}
          </p>
        )}
        {errors.form && <p className="adm-alert adm-alert--bad" role="alert">{errors.form}</p>}
        {saved && <p className="adm-alert adm-alert--ok">Saved.</p>}

        <label className="adm-label" htmlFor="guestName">Guest name</label>
        <input id="guestName" className="adm-input" value={form.guestName} onChange={(e) => set("guestName", e.target.value)} maxLength={120} autoFocus={!id} />
        {err("guestName")}

        <div className="adm-row2">
          <div>
            <label className="adm-label" htmlFor="phone">Phone</label>
            <input id="phone" type="tel" className="adm-input" value={form.phone} onChange={(e) => set("phone", e.target.value)} maxLength={40} />
            {err("phone")}
          </div>
          <div>
            <label className="adm-label" htmlFor="email">Email</label>
            <input id="email" type="email" className="adm-input" value={form.email} onChange={(e) => set("email", e.target.value)} maxLength={190} />
            {err("email")}
          </div>
        </div>

        <div className="adm-row2">
          <div>
            <label className="adm-label" htmlFor="stay">Resort</label>
            <select id="stay" className="adm-input" value={form.stay} onChange={(e) => set("stay", e.target.value)}>
              {STAY_OPTIONS.map((s) => <option key={s.slug} value={s.slug}>{s.label}</option>)}
            </select>
          </div>
          <div>
            <label className="adm-label" htmlFor="status">Status</label>
            <select id="status" className="adm-input" value={form.status} onChange={(e) => set("status", e.target.value)}>
              {BOOKING_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
          </div>
        </div>

        <div className="adm-row2">
          <div>
            <label className="adm-label" htmlFor="checkIn">Check-in</label>
            <input id="checkIn" type="date" className="adm-input" value={form.checkIn} onChange={(e) => set("checkIn", e.target.value)} />
            {err("checkIn")}
          </div>
          <div>
            <label className="adm-label" htmlFor="checkOut">Check-out</label>
            <input id="checkOut" type="date" className="adm-input" value={form.checkOut} onChange={(e) => set("checkOut", e.target.value)} />
            {err("checkOut")}
          </div>
        </div>

        <label className="adm-label" htmlFor="guests">Guests</label>
        <input id="guests" className="adm-input" value={form.guests} onChange={(e) => set("guests", e.target.value)} maxLength={40} placeholder="For example: 2 adults, 1 child" />

        <label className="adm-label" htmlFor="notes">Notes</label>
        <textarea id="notes" className="adm-input" value={form.notes} onChange={(e) => set("notes", e.target.value)} maxLength={2000} rows={4} placeholder="Room type, special requests, how the booking came in…" />

        <div className="adm-formactions">
          <button type="submit" className="adm-btn adm-btn--primary" disabled={busy}>{busy ? "Saving…" : id ? "Save changes" : "Add booking"}</button>
          <Link to="/bookings" className="adm-btn">Back</Link>
          {id && <button type="button" className="adm-btn adm-btn--danger" onClick={remove} disabled={busy}>Delete</button>}
        </div>
      </form>
    </>
  );
}
