import { lazy, Suspense, useEffect } from "react";
import { Navigate, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { Eye, Headphones, Sparkles } from "lucide-react";
import { Footer, Header, NoticeBanner } from "./components/Layout.jsx";
import { AppDataProvider } from "./context/AppData.jsx";
import { SoundscapeProvider } from "./context/Soundscape.jsx";

const SoundPage = lazy(() => import("./pages/SoundPage.jsx"));
const PracticePage = lazy(() => import("./pages/PracticePage.jsx"));
const AlignmentPage = lazy(() => import("./pages/AlignmentPage.jsx"));

const journeySteps = [
  { to: "/", label: "01 · ARRIVE", icon: Headphones, end: true },
  { to: "/practice", label: "02 · BECOME", icon: Eye },
  { to: "/alignment", label: "03 · ALIGN", icon: Sparkles },
];

function JourneyLayout() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="app-shell journey-app">
      <Header />
      <main className="journey-main">
        <nav className="journey-nav" aria-label="Your guided practice">
          {journeySteps.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => `journey-nav-step ${isActive ? "active" : ""}`}>
              <Icon size={15} /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="journey-content">
          <NoticeBanner />
          <Suspense fallback={<div className="route-loading" role="status">Your quiet space is opening…</div>}>
            <Routes>
              <Route path="/" element={<SoundPage />} />
              <Route path="/practice" element={<PracticePage />} />
              <Route path="/alignment" element={<AlignmentPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
          <Footer />
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppDataProvider>
      <SoundscapeProvider>
        <JourneyLayout />
      </SoundscapeProvider>
    </AppDataProvider>
  );
}
