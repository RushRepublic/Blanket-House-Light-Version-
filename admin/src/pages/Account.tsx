import { useState, type FormEvent } from "react";
import { api } from "../api";

export default function AccountPage() {
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setBusy(true);
    setError("");
    setDone(false);
    try {
      await api("/password", { method: "POST", body: { current: fd.get("current"), next: fd.get("next"), again: fd.get("again") } });
      setDone(true);
      form.reset();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <div className="adm-pagehead"><h1 className="adm-h1">Account</h1></div>
      <form onSubmit={submit} className="adm-card adm-narrow">
        <h2 className="adm-h2">Change password</h2>
        {error && <p className="adm-alert adm-alert--bad" role="alert">{error}</p>}
        {done && <p className="adm-alert adm-alert--ok">Your password was changed.</p>}
        <label className="adm-label" htmlFor="current">Current password</label>
        <input id="current" name="current" type="password" className="adm-input" autoComplete="current-password" required />
        <label className="adm-label" htmlFor="next">New password</label>
        <input id="next" name="next" type="password" className="adm-input" autoComplete="new-password" minLength={10} required />
        <p className="adm-hint">At least 10 characters, with letters and numbers.</p>
        <label className="adm-label" htmlFor="again">New password again</label>
        <input id="again" name="again" type="password" className="adm-input" autoComplete="new-password" required />
        <button type="submit" className="adm-btn adm-btn--primary" disabled={busy}>{busy ? "Saving…" : "Change password"}</button>
      </form>
    </>
  );
}
