import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// ✅ Hardcoded allowed pages
const navLinks = {
  admin: [
    { path: "/home", label: "Home" },
    { path: "/departments", label: "Departments" },
    { path: "/doctors", label: "Doctors" },
    { path: "/patients", label: "Patients" },
    { path: "/patient-visit", label: "Patient Visit" },
    { path: "/prescription", label: "Prescription" },
    { path: "/appointments", label: "Appointments" },
    { path: "/contact", label: "Contact" }, // only admin can see Contact
  ],
  doctor: [
    { path: "/home", label: "Home" },
    { path: "/departments", label: "Departments" },
    { path: "/doctors", label: "Doctors" },
    { path: "/patients", label: "Patients" },
    { path: "/patient-visit", label: "Patient Visit" },
    { path: "/prescription", label: "Prescription" },
    { path: "/appointments", label: "Appointments" },
  ],
};

export default function Navbar() {
  const { role, logout } = useAuth();
  const navigate = useNavigate();

  if (!role) return null;

  const links = navLinks[role] || [];

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/home">My Hospital</Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div id="navbarNav" className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            {links.map((link) => (
              <li key={link.path} className="nav-item">
                <Link className="nav-link" to={link.path}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="nav-item">
  <a className="nav-link" href="/scan-patient">Scan Patient</a>
</li>

            <li className="nav-item">
              <button
                className="btn btn-outline-danger ms-3"
                onClick={() => {
                  logout();
                  navigate("/");
                }}
              >
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
