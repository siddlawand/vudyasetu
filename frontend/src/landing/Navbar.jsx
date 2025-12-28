import React from "react";
import "./Navbar.css";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";
import {
  FaHome,
  FaUserGraduate,
  FaUsers,
  FaClipboardList,
  FaQuestionCircle,
  FaSignInAlt,
  FaInfoCircle,
  FaCogs,
  FaChartLine
} from "react-icons/fa";

/**
 * Navbar works as a section switcher (NO SCROLL)
 * activeSection  -> current visible section
 * setActiveSection -> updates visible section
 */
export default function Navbar({ activeSection, setActiveSection }) {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <img src={logo} className="nav-logo" alt="logo" />
        <h1 className="nav-title">VIDYASETU</h1>

        {/* HOME (optional – can show default section) */}
        <div
          className={`nav-link ${activeSection === "home" ? "active" : ""}`}
          onClick={() => setActiveSection("home")}
        >
          <FaHome /> Home
        </div>

        {/* ABOUT */}
        <div
          className={`nav-link ${activeSection === "about" ? "active" : ""}`}
          onClick={() => setActiveSection("about")}
        >
          <FaInfoCircle /> About Us
        </div>

        {/* SERVICES */}
        <div
          className={`nav-link ${activeSection === "services" ? "active" : ""}`}
          onClick={() => setActiveSection("services")}
        >
          <FaCogs /> Services
        </div>

        {/* IMPACT */}
        <div
          className={`nav-link ${activeSection === "impact" ? "active" : ""}`}
          onClick={() => setActiveSection("impact")}
        >
          <FaChartLine /> Impacts
        </div>

        {/* STUDENTS */}
        <div
          className={`nav-link ${activeSection === "students" ? "active" : ""}`}
          onClick={() => setActiveSection("students")}
        >
          <FaUserGraduate /> Students
        </div>

        {/* DONORS */}
        <div
          className={`nav-link ${activeSection === "donors" ? "active" : ""}`}
          onClick={() => setActiveSection("donors")}
        >
          <FaUsers /> Donors
        </div>

        {/* APPLY */}
        <div
          className={`nav-link ${activeSection === "apply" ? "active" : ""}`}
          onClick={() => setActiveSection("apply")}
        >
          <FaClipboardList /> Apply
        </div>

        {/* FAQ */}
        <div
          className={`nav-link ${activeSection === "faq" ? "active" : ""}`}
          onClick={() => setActiveSection("faq")}
        >
          <FaQuestionCircle /> FAQ
        </div>
      </div>

      <div className="nav-right">
        <Link to="/login" className="login-btn">
          <FaSignInAlt /> Login
        </Link>
      </div>
    </nav>
  );
}
