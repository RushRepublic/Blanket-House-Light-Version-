import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BOOKING_SOURCES, CLICK_KINDS, stayLabel, type DashboardStats } from "../../../backend/shared";
import { api } from "../api";
import { BookingTable } from "./Bookings";

const SOURCE_NOTE: Record<string, string> = {
  widget: "Each time a visitor pressed “Begin your stay” with dates. This is interest, not a confirmed reservation.",
  form: "Visitors who left their name and contact details.",
  manual: "Bookings your team added by hand (phone, WhatsApp, walk-in).",
};

const dayLabel = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api<{ stats: DashboardStats }>("/stats")
      .then((r) => setStats(r.stats))
      .catch((e: Error) => setError(e.message));
  }, []);

  if (error) return <p className="adm-alert adm-alert--bad" role="alert">{error}</p>;
  if (!stats) return <p className="adm-loading">Loading the dashboard…</p>;

  const { totals, bySource, byStay, daily, clicks, recent } = stats;
  const max = Math.max(1, ...daily.map((d) => d.widget + d.form + d.manual));
  const sourceMax = Math.max(1, ...Object.values(bySource));
  const stayMax = Math.max(1, ...byStay.map((s) => s.count));
  const cards = [
    { label: "Today", value: totals.today },
    { label: "Last 7 days", value: totals.week },
    { label: "Last 30 days", value: totals.month },
    { label: "All time", value: totals.all },
  ];

  return (
    <>
      <div className="adm-pagehead">
        <div>
          <h1 className="adm-h1">Dashboard</h1>
          <p className="adm-hint">Booking requests from the website and your team. Cancelled bookings are not counted.</p>
        </div>
        <div className="adm-pagehead__side">
          <Link to="/bookings/new" className="adm-btn adm-btn--primary">Add a booking</Link>
        </div>
      </div>

      <div className="adm-stats">
        {cards.map((c) => (
          <div className="adm-stat" key={c.label}>
            <span className="adm-stat__label">{c.label}</span>
            <strong className="adm-stat__num">{c.value}</strong>
          </div>
        ))}
      </div>
      <p className="adm-hint adm-stats__note">
        <strong>{totals.confirmed}</strong> confirmed · <strong>{totals.cancelled}</strong> cancelled · numbers use Indian time.
      </p>

      <section className="adm-card">
        <div className="adm-cardhead">
          <h2 className="adm-h2">Last 30 days</h2>
          <ul className="adm-legend">
            {BOOKING_SOURCES.map((s) => (
              <li key={s.value}><i className={`adm-dot adm-dot--${s.value}`} />{s.label}</li>
            ))}
          </ul>
        </div>
        <div className="adm-bars" role="img" aria-label="Bookings per day for the last 30 days">
          {daily.map((d, i) => {
            const total = d.widget + d.form + d.manual;
            return (
              <div className="adm-bar" key={d.date} title={`${dayLabel(d.date)}: ${total} (widget ${d.widget}, form ${d.form}, staff ${d.manual})`}>
                <div className="adm-bar__stack" style={{ height: `${(total / max) * 100}%` }}>
                  {(["manual", "form", "widget"] as const).map((k) => (d[k] ? <span key={k} className={`adm-seg adm-seg--${k}`} style={{ flexGrow: d[k] }} /> : null))}
                </div>
                <span className="adm-bar__label">{i % 5 === 0 || i === daily.length - 1 ? dayLabel(d.date) : ""}</span>
              </div>
            );
          })}
        </div>
      </section>

      <div className="adm-two">
        <section className="adm-card">
          <h2 className="adm-h2">Where they come from</h2>
          {BOOKING_SOURCES.map((s) => (
            <div className="adm-meter" key={s.value}>
              <div className="adm-meter__row"><span>{s.label}</span><strong>{bySource[s.value]}</strong></div>
              <div className="adm-meter__track"><i className={`adm-seg--${s.value}`} style={{ width: `${(bySource[s.value] / sourceMax) * 100}%` }} /></div>
              <p className="adm-hint">{SOURCE_NOTE[s.value]}</p>
            </div>
          ))}
        </section>

        <section className="adm-card">
          <h2 className="adm-h2">By resort</h2>
          {byStay.length === 0 && <p className="adm-hint">Nothing yet.</p>}
          {byStay.map((s) => (
            <div className="adm-meter" key={s.stay}>
              <div className="adm-meter__row"><span>{stayLabel(s.stay)}</span><strong>{s.count}</strong></div>
              <div className="adm-meter__track"><i className="adm-seg--stay" style={{ width: `${(s.count / stayMax) * 100}%` }} /></div>
            </div>
          ))}
          <h2 className="adm-h2 adm-h2--gap">Button clicks, last 30 days</h2>
          <ul className="adm-clicks">
            {CLICK_KINDS.map((c) => (
              <li key={c.value}><span>{c.label}</span><strong>{clicks[c.value]}</strong></li>
            ))}
          </ul>
          <p className="adm-hint">Counted when someone taps Reserve, Call, WhatsApp or Email on the site.</p>
        </section>
      </div>

      <section>
        <div className="adm-cardhead adm-cardhead--flat">
          <h2 className="adm-h2">Latest bookings</h2>
          <Link to="/bookings" className="adm-link">See all</Link>
        </div>
        {recent.length === 0 ? (
          <div className="adm-card adm-empty">
            <p>No bookings yet.</p>
            <Link to="/bookings/new" className="adm-btn adm-btn--primary">Add the first booking</Link>
          </div>
        ) : (
          <BookingTable bookings={recent} />
        )}
      </section>
    </>
  );
}
