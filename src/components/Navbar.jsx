import React, { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/beaver-logo.png";
import "../styles/Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }

    if (menuOpen) {
      document.addEventListener("click", handleClickOutside);
    } else {
      document.removeEventListener("click", handleClickOutside);
    }

    return () => document.removeEventListener("click", handleClickOutside);
  }, [menuOpen]);

  return (
    <nav className="navbar">

      <NavLink to="/" className="nav-left" onClick={() => setMenuOpen(false)}>
        <img src={logo} className="nav-logo" alt="logo" />
        <span className="nav-title">
          BEAVER <br /> STUDIO
        </span>
      </NavLink>

      <div className="nav-links">
        <NavLink to="/" end className="nav-item">Home</NavLink>
        <NavLink to="/about" className="nav-item">About Us</NavLink>
        <NavLink to="/blog" className="nav-item">Services</NavLink>
        <NavLink to="/portfolio" className="nav-item">Portfolio</NavLink>
        <NavLink to="/contact" className="nav-item">Contact Us</NavLink>
      </div>

      <div
        className={`hamburger ${menuOpen ? "open" : ""}`}
        onClick={(e) => {
          e.stopPropagation();
          setMenuOpen(!menuOpen);
        }}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div ref={menuRef} className={`mobile-menu ${menuOpen ? "show" : ""}`}>
        <button className="close-btn" onClick={() => setMenuOpen(false)}>✕</button>

        <NavLink to="/" end className="mobile-item" onClick={() => setMenuOpen(false)}>Home</NavLink>
        <NavLink to="/about" className="mobile-item" onClick={() => setMenuOpen(false)}>About Us</NavLink>
        <NavLink to="/blog" className="mobile-item" onClick={() => setMenuOpen(false)}>Blog</NavLink>
        <NavLink to="/portfolio" className="mobile-item" onClick={() => setMenuOpen(false)}>Portfolio</NavLink>
        <NavLink to="/contact" className="mobile-item" onClick={() => setMenuOpen(false)}>Contact Us</NavLink>
      </div>

    </nav>
  );
}
