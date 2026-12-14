/** @format */

import React, { useState } from "react";
import heroImg from "../images/working_with_computer.png";
import brandIcon from "../images/Combined Shape.png";
import recordsIcon from "../images/Combined Shape-1.png";
import customIcon from "../images/Shape.png";
import ovalBg1 from "../images/Oval.png";
import ovalBg2 from "../images/Oval-1.png";
import ovalBg3 from "../images/Oval-2.png";
import boostBg from "../images/Path 2.png";
import "./App.css";

const statisticsData = [
  {
    id: 1,
    title: "Brand Recognition",
    description:
      "Boost your brand recognition with each click. Generic links don't mean a thing. Branded links help instil confidence in your content.",
    icon: brandIcon,
    ovalBg: ovalBg1,
    alt: "Brand Recognition Icon",
  },
  {
    id: 2,
    title: "Detailed Records",
    description:
      "Gain insights into who is clicking your links. Knowing when and where people engage with your content helps inform better decisions.",
    icon: recordsIcon,
    ovalBg: ovalBg2,
    alt: "Detailed Records Icon",
  },
  {
    id: 3,
    title: "Fully Customizable",
    description:
      "Improve brand awareness and content discoverability through customizable links, supercharging audience engagement.",
    icon: customIcon,
    ovalBg: ovalBg3,
    alt: "Fully Customizable Icon",
  },
];

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="page-wrapper" id="top">
      {/* HEADER / NAVBAR */}
      <header className="header">
        <div className="container nav-container">
          <div className="nav-left">
            <a href="#top" className="logo">
              Shortly
            </a>
            <nav className="desktop-nav">
              <a href="#features">Features</a>
              <a href="#pricing">Pricing</a>
              <a href="#resources">Resources</a>
            </nav>
          </div>

          <div className="nav-right desktop-auth">
            <button type="button" className="btn-login">
              Login
            </button>
            <button type="button" className="btn-primary btn-sm">
              Sign Up
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="hamburger"
            aria-label="Toggle Menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="container mobile-menu-wrapper">
            <div className="mobile-menu">
              <a href="#features" onClick={() => setMobileMenuOpen(false)}>
                Features
              </a>
              <a href="#pricing" onClick={() => setMobileMenuOpen(false)}>
                Pricing
              </a>
              <a href="#resources" onClick={() => setMobileMenuOpen(false)}>
                Resources
              </a>
              <hr />
              <button type="button" className="mobile-login">
                Login
              </button>
              <button type="button" className="btn-primary mobile-signup">
                Sign Up
              </button>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <main>
        <section className="hero">
          <div className="container hero-container">
            <div className="hero-content">
              <h1 className="hero-title">More than just shorter links</h1>
              <p className="hero-subtitle">
                Build your brand’s recognition and get detailed insights on how
                your links are performing.
              </p>
              <a href="#statistics" className="btn-primary btn-lg">
                Get Started
              </a>
            </div>

            <div className="hero-image-box">
              <img
                src={heroImg}
                alt="Working with computer illustration"
                className="hero-img"
              />
            </div>
          </div>
        </section>

        {/* ADVANCED STATISTICS SECTION */}
        <section className="statistics" id="statistics">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Advanced Statistics</h2>
              <p className="section-subtitle">
                Track how your links are performing across the web with our
                advanced statistics dashboard.
              </p>
            </div>

            <div className="cards-wrapper">
              <div className="connector-line" aria-hidden="true"></div>

              {statisticsData.map((item, index) => (
                <article
                  key={item.id}
                  className={`stat-card stat-card-${index + 1}`}
                >
                  <div className="stat-icon-circle">
                    <img
                      src={item.ovalBg}
                      alt=""
                      aria-hidden="true"
                      className="stat-oval-bg"
                    />
                    <img
                      src={item.icon}
                      alt={item.alt}
                      className="stat-icon-img"
                    />
                  </div>
                  <h3 className="stat-card-title">{item.title}</h3>
                  <p className="stat-card-text">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* BOOST CTA BANNER (Path 2.png bilan) */}
        <section
          className="boost-cta"
          style={{ backgroundImage: `url(${boostBg})` }}
        >
          <div className="container boost-container">
            <h2 className="boost-title">Boost your links today</h2>
            <a href="#top" className="btn-primary btn-lg">
              Get Started
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-container">
          <div className="footer-brand">
            <a href="#top" className="footer-logo">
              Shortly
            </a>
          </div>

          <div className="footer-links-grid">
            <div className="footer-col">
              <h4>Features</h4>
              <ul>
                <li>
                  <a href="#shorten">Link Shortening</a>
                </li>
                <li>
                  <a href="#branded">Branded Links</a>
                </li>
                <li>
                  <a href="#analytics">Analytics</a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Resources</h4>
              <ul>
                <li>
                  <a href="#blog">Blog</a>
                </li>
                <li>
                  <a href="#developers">Developers</a>
                </li>
                <li>
                  <a href="#support">Support</a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Company</h4>
              <ul>
                <li>
                  <a href="#about">About</a>
                </li>
                <li>
                  <a href="#team">Our Team</a>
                </li>
                <li>
                  <a href="#careers">Careers</a>
                </li>
                <li>
                  <a href="#contact">Contact</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-socials">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
              </svg>
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
            >
              <svg
                width="24"
                height="20"
                viewBox="0 0 24 20"
                fill="currentColor"
              >
                <path d="M24 2.557a9.83 9.83 0 01-2.828.775A4.932 4.932 0 0023.337.608a9.864 9.864 0 01-3.127 1.195A4.916 4.916 0 0016.616.248c-3.179 0-5.515 2.966-4.797 6.045A13.978 13.978 0 011.671 1.149a4.93 4.93 0 001.523 6.574 4.903 4.903 0 01-2.229-.616c-.054 2.281 1.581 4.415 3.949 4.89a4.935 4.935 0 01-2.224.084 4.918 4.918 0 004.588 3.417A9.867 9.867 0 010 17.54a13.94 13.94 0 007.548 2.212c9.142 0 14.307-7.721 13.995-14.646A10.025 10.025 0 0024 2.557z" />
              </svg>
            </a>
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Pinterest"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
