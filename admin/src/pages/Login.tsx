import { useState, type FormEvent } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../auth";
import logo from "../../../src/assets/logo-blanket.webp";

export default function LoginPage() {
  const { admin, loading, login } = useAuth();
  const nav = useNavigate();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (!loading && admin) return <Navigate to="/" replace />;

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    try {
      await login(String(fd.get("email") ?? ""), String(fd.get("password") ?? ""));
      nav("/", { replace: true });
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="adm">
      <main className="adm-login">
        <div className="adm-login__card">
          <div className="adm-login__logo">
            <img src={logo} alt="Blanket Hotel & Spa" className="adm-logo adm-logo--lg" />
            <span>Admin</span>
          </div>
          <h1 className="adm-h1">Log in</h1>
          <p className="adm-hint">Sign in to manage bookings and blog posts.</p>
          <form onSubmit={submit} className="adm-login__form">
            {error && <p className="adm-alert adm-alert--bad" role="alert">{error}</p>}
            <label className="adm-label" htmlFor="email">Email</label>
            <input id="email" name="email" type="email" className="adm-input" autoComplete="username" required autoFocus />
            <label className="adm-label" htmlFor="password">Password</label>
            <input id="password" name="password" type="password" className="adm-input" autoComplete="current-password" required />
            <button type="submit" className="adm-btn adm-btn--primary adm-btn--block" disabled={busy}>{busy ? "Checking…" : "Log in"}</button>
          </form>
        </div>
      </main>
    </div>
  );
}
