
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";

import "../styles/navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-container">

        
       <Link to="/" className="brand" onClick={closeMenu}>
        <img
          src="https://builderexhibitions.in/wp-content/uploads/2025/08/Logo-and-stationary.cdr02-1_page-0001-300x124.jpg"
          alt="Builder Exhibitions Logo"
          className="brand-logo"
        />
      </Link>
        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/about" onClick={closeMenu}>
            About Us
          </NavLink>

          <NavLink to="/gallery" onClick={closeMenu}>
            Gallery
          </NavLink>

          <NavLink to="/contact" onClick={closeMenu}>
            Contact Us
          </NavLink>

          <Link
            to="/contact"
            className="btn-primary mobile-contact"
            onClick={closeMenu}
          >
            Get in Touch <ArrowUpRight size={17} />
          </Link>
        </nav>

        <Link to="/contact" className="btn-primary desktop-contact">
          Get in Touch <ArrowUpRight size={17} />
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>
    </header>
  );
}

export default Navbar;
