"use client";

import { useState } from "react";
import Link from "next/link";
import { useScrolledPast } from "../hooks/useScrolledPast";

const links = [
  { href: "/#page-top", label: "HOME" },
  { href: "/portfolio", label: "PORTFOLIO" },
  { href: "/#contact", label: "CONTACT" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const shrink = useScrolledPast(100);

  return (
    <nav
      className={`navbar navbar-expand-lg bg-secondary fixed-top ${shrink ? "navbar-shrink" : ""}`}
      id="mainNav"
    >
      <div className="container">
        <Link className="navbar-brand" href="/#page-top">Joshua Wu</Link>

        <button
          className="navbar-toggler navbar-toggler-right font-weight-bold bg-primary text-white rounded"
          type="button"
          aria-controls="navbarResponsive"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
        >
          Menu <i className="fas fa-bars"></i>
        </button>

        <div className={`collapse navbar-collapse ${open ? "show" : ""}`} id="navbarResponsive">
          <ul className="navbar-nav ml-auto">
            {links.map((link) => (
              <li className="nav-item mx-0 mx-lg-1" key={link.href}>
                <Link
                  className="nav-link py-3 px-0 px-lg-3 rounded"
                  href={link.href}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}