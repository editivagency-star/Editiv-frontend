import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/navbar.css";
import { FiBriefcase, FiBarChart2, FiGrid, FiMail, FiMenu, FiX, FiUser } from "react-icons/fi";
import { LuIndianRupee } from "react-icons/lu";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? "navbar-glass" : ""}`}>
      <a
        href="#home"
        className="nav-logo"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        aria-label="Editiv Agency Home"
      >
        <img
          src="/Editiv.png"
          alt="Editiv Agency Logo"
        />
      </a>

      <ul className={`nav-links ${mobileMenuOpen ? "nav-active" : ""}`}>
        <li>
          <a href="#portfolio" onClick={(e) => scrollTo(e, "portfolio")}>
            <FiBriefcase /> Portfolio
          </a>
        </li>
        <li>
          <a href="#results" onClick={(e) => scrollTo(e, "results")}>
            <FiBarChart2 /> Results
          </a>
        </li>
        <li>
          <a href="#services" onClick={(e) => scrollTo(e, "services")}>
            <FiGrid /> Services
          </a>
        </li>
        <li>
          <a href="#pricing" onClick={(e) => scrollTo(e, "pricing")}>
            <LuIndianRupee /> Pricing
          </a>
        </li>
        <li>
          <a href="#contact" onClick={(e) => scrollTo(e, "contact")}>
            <FiMail /> Contact
          </a>
        </li>
        <li>
          <Link to="/client/login" className="nav-portal-link" onClick={() => setMobileMenuOpen(false)}>
            <FiUser /> Client Login
          </Link>
        </li>
      </ul>

      <div className="nav-right">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </nav>
  );
}
