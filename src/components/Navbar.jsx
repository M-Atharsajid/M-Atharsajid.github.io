import { useEffect, useRef, useState } from "react";
import { profile } from "../data/profile";
import LogoMark from "./LogoMark";

const navItems = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Experience", "#experience"],
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 30);

      // Hide when scrolling down (past the hero area), show when scrolling up.
      if (y > lastY.current && y > 120) {
        setHidden(true);
      } else if (y < lastY.current) {
        setHidden(false);
      }
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Never hide the bar while the mobile menu is open.
  const isHidden = hidden && !menuOpen;

  return (
    <nav
      className={`nav ${scrolled ? "scrolled" : ""} ${
        isHidden ? "hidden" : ""
      }`}
    >
      <div className="nav-inner">
        <a href="#top" className="brand">
          <LogoMark />
          <span className="brand-text">{profile.brand}</span>
        </a>
        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navItems.map(([label, href]) => (
            <li key={href}>
              <a href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              className="nav-cta"
              href="#contact"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </a>
          </li>
        </ul>
        <button
          className="nav-toggle"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
