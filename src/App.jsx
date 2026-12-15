import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { navigation, profile } from "./data.js";
import {
  BooksPage,
  ContactPage,
  CybersimmanPage,
  ExperiencePage,
  HomePage,
  InterviewsPage,
  LecturerPage,
  NotFoundPage,
  PlatformsPage,
  SeminarsPage,
  SeriesPage,
} from "./pages.jsx";

function Sidebar({ open, onNavigate }) {
  return (
    <aside className={`sidebar${open ? " sidebar-open" : ""}`}>
      <Link className="brand" to="/" onClick={onNavigate} aria-label="CyberSimman home">
        <span className="brand-mark" aria-hidden="true">C.</span>
        <span className="brand-name">CYBERSIMMAN<span>PROFILE</span></span>
      </Link>
      <div className="sidebar-rule" />
      <p className="nav-caption">Explore</p>
      <nav id="main-navigation" aria-label="Main navigation">
        {navigation.map((item, index) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            onClick={onNavigate}
            className={({ isActive }) => `nav-link${isActive ? " nav-link-active" : ""}`}
          >
            <span className="nav-index">{String(index + 1).padStart(2, "0")}</span>
            <span>{item.label}</span>
            <span className="nav-arrow" aria-hidden="true">↗</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <span className="availability-dot" aria-hidden="true" />
        <span>Writing about the web &amp; AI</span>
      </div>
    </aside>
  );
}

function ThemeToggle({ dark, onToggle }) {
  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${dark ? "light" : "dark"} theme`}
      title={`Switch to ${dark ? "light" : "dark"} theme`}
    >
      <span aria-hidden="true">{dark ? "☼" : "◐"}</span>
      <span className="theme-label">{dark ? "Light" : "Dark"} mode</span>
    </button>
  );
}

function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem("cybersimman-theme") === "dark");
  const location = useLocation();

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("cybersimman-theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname]);

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="site-frame">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Sidebar open={menuOpen} onNavigate={closeMenu} />
      {menuOpen && (
        <button
          type="button"
          className="menu-scrim"
          aria-label="Close navigation menu"
          onClick={closeMenu}
        />
      )}
      <div className="site-main">
        <header className="mobile-header">
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
          </button>
          <Link to="/" className="mobile-brand">CYBERSIMMAN<span>PROFILE</span></Link>
          <ThemeToggle dark={dark} onToggle={() => setDark((value) => !value)} />
        </header>
        <div className="desktop-theme"><ThemeToggle dark={dark} onToggle={() => setDark((value) => !value)} /></div>
        <main id="main-content" tabIndex="-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/cybersimman-things" element={<CybersimmanPage />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/books" element={<BooksPage />} />
            <Route path="/series" element={<SeriesPage />} />
            <Route path="/lecturer" element={<LecturerPage />} />
            <Route path="/seminars" element={<SeminarsPage />} />
            <Route path="/interviews" element={<InterviewsPage />} />
            <Route path="/platforms" element={<PlatformsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <footer className="site-footer">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Content originally created in Tamil, translated into English. Website developed with AI assistance.</span>
        </footer>
      </div>
    </div>
  );
}

export default function App() {
  return <SiteLayout />;
}
