"use client";

import { useState, type FormEvent } from "react";
import { stays } from "@/content/site";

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

// TODO: send the application to the careers inbox (or an HR system) once Blanket confirms where
// applications should go. Until then the form validates and confirms on screen but sends nothing.
export default function CareersForm() {
  const [status, setStatus] = useState<"idle" | "done">("idle");
  const [error, setError] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const cv = data.get("cv");
    if (cv instanceof File && cv.size > MAX_CV_MB * 1024 * 1024) {
      setError(`Please attach a CV smaller than ${MAX_CV_MB} MB.`);
      return;
    }
    setError("");
    setStatus("done");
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
          <input name="phone" type="tel" required autoComplete="tel" />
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

      <p className="careers-form__error" role="alert">{error}</p>
      <button type="submit" className="btn btn--gold">Send enquiry</button>
    </form>
  );
}
