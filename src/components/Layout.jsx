import {
  AudioLines,
  BookOpen,
  Brain,
  CalendarDays,
  ChartNoAxesCombined,
  CircleHelp,
  Compass,
  Menu,
  NotebookPen,
  Settings,
  ShieldCheck,
  Sprout,
  Target,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useAppData } from "../context/AppData.jsx";

const primaryLinks = [
  { to: "/", label: "Today", icon: CalendarDays, end: true },
  { to: "/goals", label: "Goals", icon: Target },
  { to: "/library", label: "Affirmation library", icon: BookOpen },
  { to: "/evidence", label: "Evidence", icon: NotebookPen },
];

const extraLinks = [
  { to: "/rituals", label: "Rituals", icon: AudioLines },
  { to: "/block-helper", label: "Thought practice", icon: Brain },
  { to: "/insights", label: "Insights", icon: ChartNoAxesCombined },
  { to: "/settings", label: "Settings", icon: Settings },
];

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
        <span className="privacy-chip"><ShieldCheck size={15} /> PRIVATE TO THIS BROWSER</span>
      </div>
    </header>
  );
}

function NavigationLinks({ links, onClose }) {
  return links.map(({ to, label, icon: Icon, end }) => (
    <NavLink key={to} to={to} end={end} onClick={onClose} className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}>
      <Icon size={17} strokeWidth={1.8} /><span>{label}</span>
    </NavLink>
  ));
}

export function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <button className="sidebar-backdrop" aria-label="Close navigation" onClick={onClose} />}
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="sidebar-label">YOUR PRACTICE</div>
        <nav className="side-nav" aria-label="Primary navigation">
          <NavigationLinks links={primaryLinks} onClose={onClose} />
        </nav>
        <div className="sidebar-divider" />
        <div className="sidebar-label">EXPLORE</div>
        <nav className="side-nav" aria-label="More navigation">
          <NavigationLinks links={extraLinks} onClose={onClose} />
        </nav>
        <div className="sidebar-divider" />
        <div className="side-note">
          <div className="side-note-icon"><Compass size={16} /></div>
          <p className="side-note-title">A grounded reminder</p>
          <p className="side-note-copy">Reflection can guide your next step. Your choices shape the part of the journey that is yours.</p>
        </div>
        <div className="sidebar-bottom">
          <a className="help-link" href="mailto:hello@manifest.app"><CircleHelp size={17} />Need a moment?</a>
          <div className="sidebar-version">YOUR DATA STAYS HERE <span>LOCAL</span></div>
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

export function NoticeBanner() {
  const { storageError, actions } = useAppData();
  return storageError ? (
    <div className="storage-notice" role="alert">
      {storageError}<button type="button" onClick={actions.dismissStorageError} aria-label="Dismiss storage warning">Dismiss</button>
    </div>
  ) : null;
}

export function Footer() {
  return (
    <footer className="footer">
      <span>manifest<span className="wordmark-period">.</span> <span className="footer-note">Notice what matters. Choose a next step.</span></span>
      <span className="footer-disclaimer">Intention, imagination, and action meet a world of possibilities.</span>
    </footer>
  );
}
