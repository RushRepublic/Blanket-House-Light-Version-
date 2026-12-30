"use client";

import { useState, type FormEvent } from "react";
import { sendEnquiry } from "@/lib/track";
import { phoneProblem } from "@backend/shared";

// A short enquiry form for one resort. It posts to the same place as the brand booking bar,
// tagged with this resort's `stayId`, so the enquiry shows up under the right resort in the admin.
export default function EnquiryForm({ stayId, resortName }: { stayId: string; resortName: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [problem, setProblem] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === "sending") return;
    const f = new FormData(e.currentTarget);
    const val = (k: string) => String(f.get(k) ?? "").trim();
    const phoneIssue = phoneProblem(val("phone"));
    if (phoneIssue) {
      setErrors({ phone: phoneIssue });
      return;
    }
    setState("sending");
    setProblem("");
    setErrors({});
    const res = await sendEnquiry({
      stay: stayId,
      name: val("name"),
      phone: val("phone"),
      email: val("email"),
      checkin: val("checkin"),
      checkout: val("checkout"),
      guests: val("guests"),
      message: val("message"),
      website: val("website"), // hidden trap field: only bots fill it in
    });
    if (res.ok) {
      setState("sent");
    } else {
      setState("idle");
      setProblem(res.error);
      setErrors(res.errors ?? {});
    }
  };

  if (state === "sent") {
    return (
      <div className="pp-form pp-form--sent" role="status">
        <h3 className="h3">Thank you</h3>
        <p>Your enquiry has reached {resortName}. Our reservations team will reply with availability and rates shortly.</p>
      </div>
    );
  }

  return (
    <form className="pp-form" onSubmit={onSubmit} noValidate>
      <div className="pp-form__row">
        <label>
          <span>Your name</span>
          <input name="name" type="text" autoComplete="name" maxLength={120} required />
          {errors.name && <em>{errors.name}</em>}
        </label>
        <label>
          <span>Phone</span>
          <input name="phone" type="tel" autoComplete="tel" maxLength={40} />
          {errors.phone && <em>{errors.phone}</em>}
        </label>
      </div>
      <label>
        <span>Email</span>
        <input name="email" type="email" autoComplete="email" maxLength={190} />
        {errors.email && <em>{errors.email}</em>}
      </label>
      <div className="pp-form__row">
        <label>
          <span>Check-in</span>
          <input name="checkin" type="date" />
        </label>
        <label>
          <span>Check-out</span>
          <input name="checkout" type="date" />
        </label>
      </div>
      <label>
        <span>Guests</span>
        <select name="guests" defaultValue="2a">
          <option value="2a">2 adults</option>
          <option value="2a1c">2 adults, 1 child</option>
          <option value="group">Family or group</option>
        </select>
      </label>
      <label>
        <span>Message</span>
        <textarea name="message" rows={4} maxLength={1000} placeholder="Room type, celebration, questions…" />
      </label>
      <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="pp-form__trap" />
      {problem && <p className="pp-form__problem" role="alert">{problem}</p>}
      <button type="submit" className="btn btn--gold" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}
