import {
  AudioLines,
  Bell,
  ChevronDown,
  CircleHelp,
  Compass,
  Heart,
  Menu,
  Sparkles,
  Sprout,
  Target,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";

export function Header({ onMenu }) {
  return (
    <header className="topbar">
      <button className="icon-button mobile-menu" aria-label="Open navigation" onClick={onMenu}>
        <Menu size={19} />
      </button>
      <Link className="wordmark" to="/">
        <span className="wordmark-icon"><Sprout size={19} /></span>
        manifest<span className="wordmark-period">.</span>
      </Link>
      <div className="topbar-right">
        <button className="icon-button notification-button" aria-label="Notifications"><Bell size={18} /><i /></button>
        <span className="topbar-divider" />
        <button className="profile-button" aria-label="Profile menu">
          <span className="avatar">A</span><span className="profile-name">Alex Morgan</span><ChevronDown size={15} />
        </button>
      </div>
    </header>
  );
}

export function Sidebar({ open, onClose }) {
  const nav = [
    { to: "/", label: "Overview", icon: Compass, end: true },
    { to: "/intentions", label: "My intentions", icon: Target },
    { to: "/practice", label: "Daily practice", icon: AudioLines },
  ];

  return (
    <>
      {open && <button className="sidebar-backdrop" aria-label="Close navigation" onClick={onClose} />}
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="sidebar-label">YOUR SPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          {nav.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={onClose} className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}>
              <Icon size={18} strokeWidth={1.8} /><span>{label}</span>
              {label === "My intentions" && <span className="nav-count">3</span>}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-divider" />
        <div className="side-note">
          <div className="side-note-icon"><Sparkles size={16} /></div>
          <p className="side-note-title">A little reminder</p>
          <p className="side-note-copy">You don’t need the whole plan. Just choose the next kind step.</p>
          <span className="side-note-author">A NOTE TO YOURSELF</span>
        </div>
        <div className="sidebar-bottom">
          <a className="help-link" href="mailto:hello@manifest.app"><CircleHelp size={17} />Need a moment?</a>
          <div className="sidebar-version">YOUR SPACE TO GROW <span>v1.0</span></div>
        </div>
      </aside>
    </>
  );
}

export function PageHeading({ eyebrow, title, subtitle, action }) {
  return (
    <div className="page-heading">
      <div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>
      {action}
    </div>
  );
}

export function Metric({ icon: Icon, label, value, note, trend, accent }) {
  return (
    <article className="metric-card">
      <div className={`metric-icon metric-icon-${accent}`}><Icon size={17} strokeWidth={1.8} /></div>
      <div className="metric-label">{label}</div><div className="metric-value">{value}</div>
      <div className="metric-bottom"><span>{note}</span><span className="metric-trend">{trend}</span></div>
    </article>
  );
}

export function IntentionRow({ title, category, progress, color, index }) {
  return (
    <article className="intention-row">
      <span className="intention-index">{String(index).padStart(2, "0")}</span>
      <div className="intention-copy"><span className="intention-category">{category}</span><h3>{title}</h3></div>
      <div className="intention-progress" aria-label={`${progress}% in motion`}>
        <div className="progress-label"><span>IN MOTION</span><strong>{progress}%</strong></div>
        <div className="progress-track"><div className={`progress-fill fill-${color}`} style={{ width: `${progress}%` }} /></div>
      </div>
      <span className="intention-arrow" aria-hidden="true">↗</span>
    </article>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <span>manifest<span className="wordmark-period">.</span> <span className="footer-note">A little closer to the life you imagine.</span></span>
      <a href="mailto:hello@manifest.app">MADE WITH INTENTION <Heart size={12} /></a>
    </footer>
  );
}
