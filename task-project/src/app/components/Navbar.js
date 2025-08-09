"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState(null);

  const toggleDropdown = (menu) =>
    setActiveDropdown((prev) => (prev === menu ? null : menu));

  return (
    <nav className="navbar">
      <div className="navbar-wrapper">
        {/* Left Logo */}
        <div className="nav-left">
          <Link href="/" className="logo">
            <img src="/practo-logo.svg" alt="Practo" />
          </Link>
        </div>

        {/* Middle Navigation */}
        <div className="nav-mid">
          <Link href="/doctors" className="nav-item">
            Find Doctors
          </Link>
          <Link href="/consult" className="nav-item">
            Video Consult
          </Link>
          <Link href="/care" className="nav-item">
            Surgeries
          </Link>
        </div>

        {/* Right Navigation */}
        <div className="nav-right text-right">
          {/* For Corporates */}
          <div
            tabIndex={0}
            role="button"
            aria-expanded={activeDropdown === "corporates"}
            className={`para cushion-right-large display-inline nav-items nav-items--additional-link hover-dark u-d-trigger dropdown-toggle ${
              activeDropdown === "corporates" ? "open" : ""
            }`}
            onClick={() => toggleDropdown("corporates")}
          >
            <span className="u-d-item up-triangle">
              <span className="new-badge cushion-right-small">NEW</span>
              <span className="nav-interact">For Corporates</span>
              <span className="downarrow icon-ic_down_cheveron" />
            </span>

            {activeDropdown === "corporates" && (
              <div className="u-d nav-dropdown text-left">
                <div className="u-d-item">
                  <a
                    className="nav-interact"
                    href="/plus/corporate"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Health &amp; Wellness Plans
                  </a>
                </div>
                <div className="u-d-item">
                  <a
                    className="nav-interact"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Group Insurance
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* For Providers */}
          <div
            tabIndex={0}
            role="button"
            aria-expanded={activeDropdown === "providers"}
            className={`providers-marketing nav-items nav-items--additional-link hover-dark u-d-trigger dropdown-toggle ${
              activeDropdown === "providers" ? "open" : ""
            }`}
            onClick={() => toggleDropdown("providers")}
          >
            <span className="u-d-item up-triangle">For Providers</span>
            <span className="downarrow icon-ic_down_cheveron" />

            {activeDropdown === "providers" && (
              <div className="u-d nav-dropdown text-left">
                <div className="u-d-item">
                  <a
                    className="nav-interact"
                    href="/providers/prime"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Practo Prime <i className="ic icon-ic_done_badge" />
                    <span className="new">New</span>
                  </a>
                </div>
                <div className="u-d-item">
                  <a
                    className="nav-interact"
                    href="/providers"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Software for providers
                  </a>
                </div>
                <div className="u-d-item">
                  <a
                    className="nav-interact"
                    href="/providers/clinics/profile"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    List your practice for Free
                  </a>
                </div>
                <div className="u-d-item">
                  <a
                    className="nav-interact"
                    href="/providers/abdm"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ABDM
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Security & Help */}
          <div
            tabIndex={0}
            role="button"
            aria-expanded={activeDropdown === "security"}
            className={`nav-items nav-items--additional-link hover-dark u-d-trigger dropdown-toggle ${
              activeDropdown === "security" ? "open" : ""
            }`}
            onClick={() => toggleDropdown("security")}
          >
            <span className="u-d-item up-triangle">Security &amp; help</span>
            <span className="downarrow icon-ic_down_cheveron" />

            {activeDropdown === "security" && (
              <div className="u-d nav-dropdown text-left">
                <div className="u-d-item">
                  <a
                    href="/company/security"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Data security
                  </a>
                </div>
                <div className="u-d-item">
                  <a href="" target="_blank" rel="noopener noreferrer">
                    Help
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Login / Signup */}
          <div className="nav-right">
              {/* <Link href="/login"> */}
                <a className="login-btn">Login / Signup</a>
              {/* </Link> */}
            </div>
        {/* <div className="nav-right">
            <Link href="/login" className="btn-border nav-login">
              Login / Signup
            </Link>
          </div> */}
        </div>
      </div>
    </nav>
  );
}