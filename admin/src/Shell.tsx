import { Navigate, NavLink, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "./auth";
import logo from "../../src/assets/logo-blanket.webp";

export default function Shell() {
  const { admin, loading, logout } = useAuth();
  const loc = useLocation();
  if (loading) return <div className="adm"><p className="adm-loading">Loading…</p></div>;
  if (!admin) return <Navigate to="/login" replace state={{ from: loc.pathname }} />;
  return (
    <div className="adm adm--shell">
      <aside className="adm-sidebar">
        <NavLink to="/" className="adm-brand adm-brand--logo" aria-label="Blanket Hotel & Spa admin, dashboard">
          <img src={logo} alt="Blanket Hotel & Spa" className="adm-logo" />
          <span>Admin</span>
        </NavLink>
        <nav className="adm-nav" aria-label="Admin">
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/bookings">Bookings</NavLink>
          <NavLink to="/posts">Blog posts</NavLink>
          <NavLink to="/account">Account</NavLink>
          <a href="/blog" target="_blank" rel="noopener noreferrer">View blog</a>
        </nav>
        <div className="adm-top__user">
          <span title={admin.email}>{admin.email}</span>
          <button type="button" className="adm-link" onClick={logout}>Log out</button>
        </div>
      </aside>
      <main className="adm-wrap"><Outlet /></main>
    </div>
  );
}
