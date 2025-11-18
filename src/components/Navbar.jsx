import React from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/beaver-logo.png";
import "../styles/Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">

      {/* Make whole left area clickable */}
      <NavLink to="/" className="nav-left">
        <img src={logo} className="nav-logo" alt="logo" />
        <span className="nav-title">
          BEAVER <br />
          STUDIO
        </span>
      </NavLink>

      <div className="nav-links">
        <NavLink to="/" end className="nav-item">
          Home
        </NavLink>

        <NavLink to="/about" className="nav-item">
          About Us
        </NavLink>

        <NavLink to="/blog" className="nav-item">
          Blog
        </NavLink>

        <NavLink to="/portfolio" className="nav-item">
          Portfolio
        </NavLink>

        <NavLink to="/contact" className="nav-item">
          Contact Us
        </NavLink>
      </div>
    </nav>
  );
}
