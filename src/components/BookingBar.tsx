"use client";

import { useRef, useState, type FormEvent } from "react";
import { stays } from "@/content/site";
import { sendEnquiry, trackSearch, type SearchInfo } from "@/lib/track";
import { phoneProblem } from "@backend/shared";

export default function BookingBar() {
  const [message, setMessage] = useState("");
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  // After a search the visitor can leave contact details; the search is remembered so it becomes one enquiry, not two.
  const [search, setSearch] = useState<SearchInfo | null>(null);
  const tracked = useRef<Promise<{ id: number; token: string } | null> | null>(null);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [problem, setProblem] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  // TODO: hand the search to the booking engine once Blanket confirms which one it uses.
  // Until then every press is counted for the admin dashboard and the guest can leave their details.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (!data.get("checkin") || !data.get("checkout")) {
      setMessage("Choose your check-in and check-out dates to see availability.");
      return;
    }
    const info: SearchInfo = { stay: String(data.get("stay") || "all"), checkin: String(data.get("checkin")), checkout: String(data.get("checkout")), guests: String(data.get("guests") || "") };
    setMessage("Your dates are ready. Leave your details and our reservations team will confirm availability and rates.");
    setSent(false);
    setProblem("");
    setFieldErrors({});
    setSearch(info);
    tracked.current = trackSearch(info);
  };

  const submitEnquiry = async (box: HTMLElement) => {
    if (!search || sending) return;
    const val = (name: string) => (box.querySelector<HTMLInputElement | HTMLTextAreaElement>(`[name="${name}"]`)?.value ?? "").trim();
    const phoneIssue = phoneProblem(val("phone"));
    if (phoneIssue) {
      setFieldErrors({ phone: phoneIssue });
      return;
    }
    setSending(true);
    setProblem("");
    setFieldErrors({});
    const ref = await tracked.current; // wait for the search to be recorded, so it is attached to this enquiry and counted once
    const res = await sendEnquiry({
      widgetId: ref?.id ?? null,
      token: ref?.token ?? "",
      stay: search.stay,
      checkin: search.checkin,
      checkout: search.checkout,
      guests: search.guests,
      name: val("name"),
      phone: val("phone"),
      email: val("email"),
      message: val("message"),
      website: val("website"),
    });
    setSending(false);
    if (res.ok) {
      setSent(true);
      setMessage("");
    } else {
      setProblem(res.error);
      setFieldErrors(res.errors ?? {});
    }
  };

  return (
    <form id="book" className="booking" onSubmit={onSubmit} aria-label="Check availability">
      <label className="booking__field booking__field--where">
        <span>Select a resort</span>
        <select name="stay" defaultValue="all">
          <option value="all">All Blanket stays</option>
          {stays.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.short}, {s.location}
            </option>
          ))}
        </select>
      </label>
      <label className="booking__field">
        <span>Check-in</span>
        <div className="booking__date">
          <input
            type="date"
            name="checkin"
            value={checkin}
            onChange={(e) => setCheckin(e.target.value)}
            className={checkin ? undefined : "is-empty"}
          />
          {!checkin && <span className="booking__date-placeholder" aria-hidden="true">dd/mm/yyyy</span>}
        </div>
      </label>
      <label className="booking__field">
        <span>Check-out</span>
        <div className="booking__date">
          <input
            type="date"
            name="checkout"
            value={checkout}
            onChange={(e) => setCheckout(e.target.value)}
            className={checkout ? undefined : "is-empty"}
          />
          {!checkout && <span className="booking__date-placeholder" aria-hidden="true">dd/mm/yyyy</span>}
        </div>
      </label>
      <label className="booking__field">
        <span>Guests</span>
        <select name="guests" defaultValue="2a">
          <option value="2a">2 adults</option>
          <option value="2a1c">2 adults, 1 child</option>
          <option value="group">Family or group</option>
        </select>
      </label>
      <button type="submit" className="btn btn--gold booking__submit">
        Begin your stay
      </button>
      {message && (
        <p className="booking__note" aria-live="polite">
          {message}
        </p>
      )}
      {search && !sent && (
        <div
          className="booking__enquiry"
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.target as HTMLElement).tagName === "INPUT") {
              e.preventDefault();
              void submitEnquiry(e.currentTarget);
            }
          }}
        >
          <label className="booking__mini">
            <span>Your name</span>
            <input name="name" type="text" autoComplete="name" maxLength={120} />
            {fieldErrors.name && <em>{fieldErrors.name}</em>}
          </label>
          <label className="booking__mini">
            <span>Phone</span>
            <input name="phone" type="tel" autoComplete="tel" maxLength={40} />
            {fieldErrors.phone && <em>{fieldErrors.phone}</em>}
          </label>
          <label className="booking__mini">
            <span>Email</span>
            <input name="email" type="email" autoComplete="email" maxLength={190} />
            {fieldErrors.email && <em>{fieldErrors.email}</em>}
          </label>
          <label className="booking__mini booking__mini--wide">
            <span>Anything we should know (optional)</span>
            <input name="message" type="text" maxLength={1000} />
          </label>
          <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="booking__trap" />
          <button type="button" className="btn btn--gold booking__send" disabled={sending} onClick={(e) => void submitEnquiry(e.currentTarget.parentElement as HTMLElement)}>
            {sending ? "Sending…" : "Send enquiry"}
          </button>
          {problem && (
            <p className="booking__note booking__note--bad" role="alert">
              {problem}
            </p>
          )}
        </div>
      )}
      {sent && (
        <p className="booking__note booking__note--ok" role="status">
          Thank you. Your enquiry has reached our reservations team, who will be in touch shortly.
        </p>
      )}
    </form>
  );
}
