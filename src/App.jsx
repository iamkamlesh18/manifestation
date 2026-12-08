import { lazy, Suspense, useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Footer, Header, NoticeBanner, Sidebar } from "./components/Layout.jsx";
import { AppDataProvider } from "./context/AppData.jsx";

const Dashboard = lazy(() => import("./pages/Dashboard.jsx"));
const GoalsPage = lazy(() => import("./pages/GoalsPage.jsx"));
const LibraryPage = lazy(() => import("./pages/LibraryPage.jsx"));
const EvidencePage = lazy(() => import("./pages/EvidencePage.jsx"));
const RitualsPage = lazy(() => import("./pages/RitualsPage.jsx"));
const BlockHelperPage = lazy(() => import("./pages/BlockHelperPage.jsx"));
const InsightsPage = lazy(() => import("./pages/InsightsPage.jsx"));
const SettingsPage = lazy(() => import("./pages/SettingsPage.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

function AppLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <Header onMenu={() => setMenuOpen(true)} />
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main className="main-content">
        <div className="content-inner">
          <Suspense fallback={<div className="route-loading" role="status">Making a little space…</div>}>
            <NoticeBanner />
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/goals" element={<GoalsPage />} />
              <Route path="/library" element={<LibraryPage />} />
              <Route path="/evidence" element={<EvidencePage />} />
              <Route path="/rituals" element={<RitualsPage />} />
              <Route path="/block-helper" element={<BlockHelperPage />} />
              <Route path="/insights" element={<InsightsPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/intentions" element={<Navigate to="/goals" replace />} />
              <Route path="/practice" element={<Navigate to="/rituals" replace />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
          <Footer />
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return <AppDataProvider><AppLayout /></AppDataProvider>;
}
