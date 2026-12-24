"use client"; // this component is interactive (the menu button), so it runs in the browser

import { useState } from "react";
import Link from "next/link";

const links = [
  { href: "/", label: "HOME" },
  { href: "/portfolio", label: "PORTFOLIO" },
  { href: "/#contact", label: "CONTACT" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false); // is the mobile menu open?

  return (
    <nav className="navbar navbar-expand-lg bg-secondary fixed-top" id="mainNav">
      <div className="container">
        <Link className="navbar-brand" href="/">Joshua Wu</Link>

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