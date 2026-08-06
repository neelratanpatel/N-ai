import "./Navbar.css";
import { useEffect, useState } from "react";

function Navbar({ colors, isDark, setIsDark }) {
  const [shrink, setShrink] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShrink(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });

      setMenuOpen(false);
    }
  };

  return (
    <nav
      className={`navbar ${shrink ? "navbar-shrink" : ""}`}
      style={{
        background: colors.card,
        borderBottom: `1px solid ${colors.border}`,
      }}
    >
      <div className="navbar__logo">
        <span className="logo-n">N</span>
        <span className="logo-dash">-</span>
        <span className="logo-rest">Ai</span>
      </div>

      <ul className={`navbar__links ${menuOpen ? "active" : ""}`}>
        <li onClick={() => scrollToSection("hero")}>Home</li>
        <li onClick={() => scrollToSection("products")}>Products</li>
        <li onClick={() => scrollToSection("dashboard")}>Dashboard</li>
        <li onClick={() => scrollToSection("how-it-works")}>How It Works</li>
        <li onClick={() => scrollToSection("testimonials")}>Reviews</li>
        <li onClick={() => scrollToSection("cta")}>Ready To Start</li>
        <li onClick={() => scrollToSection("footer")}>Contact</li>
      </ul>

      <div className="navbar__actions">
        <button className="theme-btn" onClick={() => setIsDark(!isDark)}>
          {isDark ? "☀️" : "🌙"}
        </button>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "✕" : "☰"}
        </button>

        <button
          className="start-btn"
          style={{
            background: `linear-gradient(
      135deg,
      ${colors.primary},
      ${colors.secondary}
    )`,
            border: `1px solid ${colors.border}`,
          }}
        >
          <span>Get Started</span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
