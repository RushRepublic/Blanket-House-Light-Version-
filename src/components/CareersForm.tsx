"use client";

import { useState, type FormEvent } from "react";
import { stays } from "@/content/site";
import { phoneProblem } from "@backend/shared";

const departments = [
  "Front office & guest relations",
  "Housekeeping",
  "Food & beverage service",
  "Kitchen",
  "Spa & Ayurveda",
  "Nature, adventure & activities",
  "Maintenance & engineering",
  "Sales, marketing & reservations",
  "Other / general application",
];

const MAX_CV_MB = 5;

// The application goes to /api/careers, which adds it to the "Careers" tab of the Google Sheet (CV saved in Drive).
export default function CareersForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const data = new FormData(e.currentTarget);
    const cv = data.get("cv");
    if (cv instanceof File && cv.size > MAX_CV_MB * 1024 * 1024) {
      setError(`Please attach a CV smaller than ${MAX_CV_MB} MB.`);
      return;
    }
    const phoneIssue = phoneProblem(String(data.get("phone") ?? ""));
    if (phoneIssue) {
      setError(phoneIssue);
      return;
    }
    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/careers", { method: "POST", body: data });
      if (res.ok) {
        setStatus("done");
        return;
      }
      const body = (await res.json().catch(() => ({}))) as { error?: string; errors?: Record<string, string> };
      setError(body.errors?.phone || body.error || "We could not send your application. Please try again.");
    } catch {
      setError("We could not reach the server. Please check your connection and try again.");
    }
    setStatus("idle");
  };

  if (status === "done") {
    return (
      <div className="careers-form careers-form--done" role="status">
        <p className="eyebrow eyebrow--gold">Thank you</p>
        <h3 className="careers__h3">Your enquiry is on its way.</h3>
        <p>Our team reads every application. If there is a fit, we will be in touch with you directly.</p>
        <button type="button" className="text-link" onClick={() => setStatus("idle")}>Send another enquiry</button>
      </div>
    );
  }

  return (
    <form className="careers-form" onSubmit={onSubmit} aria-label="Careers enquiry">
      <div className="careers-form__grid">
        <label className="careers-form__field">
          <span>Full name *</span>
          <input name="name" type="text" required autoComplete="name" />
        </label>
        <label className="careers-form__field">
          <span>Email *</span>
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <label className="careers-form__field">
          <span>Phone *</span>
          <input name="phone" type="tel" required autoComplete="tel" maxLength={40} />
        </label>
        <label className="careers-form__field">
          <span>Department of interest *</span>
          <select name="department" required defaultValue="">
            <option value="" disabled>Select a department</option>
            {departments.map((d) => <option key={d}>{d}</option>)}
          </select>
        </label>
        <label className="careers-form__field">
          <span>Preferred resort</span>
          <select name="resort" defaultValue="Any resort">
            <option>Any resort</option>
            {stays.map((s) => <option key={s.slug}>{s.name} · {s.location}</option>)}
          </select>
        </label>
        <label className="careers-form__field">
          <span>Attach your CV (PDF or Word, up to {MAX_CV_MB} MB)</span>
          <input name="cv" type="file" accept=".pdf,.doc,.docx" />
        </label>
        <label className="careers-form__field careers-form__field--wide">
          <span>Tell us a little about yourself</span>
          <textarea name="message" rows={5} />
        </label>
      </div>

      <label className="careers-form__consent">
        <input name="consent" type="checkbox" required />
        <span>I agree to Blanket Hotels &amp; Resorts keeping my details to consider me for roles.</span>
      </label>

      <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
      <p className="careers-form__error" role="alert">{error}</p>
      <button type="submit" className="btn btn--gold" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send application"}</button>
    </form>
  );
}
