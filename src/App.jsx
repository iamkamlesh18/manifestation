import { lazy, Suspense, useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Footer, Header, Sidebar } from "./components/Layout.jsx";

const Dashboard = lazy(() => import("./pages/Dashboard.jsx"));
const IntentionsPage = lazy(() => import("./pages/IntentionsPage.jsx"));
const PracticePage = lazy(() => import("./pages/PracticePage.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

export default function App() {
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
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/intentions" element={<IntentionsPage />} />
              <Route path="/practice" element={<PracticePage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
          <Footer />
        </div>
      </main>
    </div>
  );
}
