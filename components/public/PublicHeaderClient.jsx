"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import AuthModals from "@/components/public/AuthModals";

const navItems = [
  { label: "Home", href: "/#home-section" },
  { label: "Services", href: "/#services-section" },
  { label: "Listing", href: "/#properties-section" },
  { label: "About", href: "/#about-section" },
  { label: "How it works", href: "/#workflow-section" },
  { label: "Agent", href: "/#agent-section" },
  { label: "Blog", href: "/#blog-section" },
  { label: "Contact", href: "/#contact-section" },
];

export default function PublicHeaderClient({ session, showAuthModals = false }) {
  const pathname = usePathname();
  const [navOpen, setNavOpen] = useState(false);
  const [authMode, setAuthMode] = useState(null);
  const [scrollState, setScrollState] = useState({ scrolled: false, awake: false, sleep: false });

  useEffect(() => {
    const updateScrollState = () => {
      const scrollTop = window.scrollY;

      setScrollState({
        scrolled: scrollTop > 150,
        awake: scrollTop > 350,
        sleep: scrollTop > 150 && scrollTop <= 350,
      });
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScrollState);
    };
  }, []);

  const dashboardHref = !session ? "/login" : session.role === "admin" ? "/admin" : "/dashboard";

  const navbarClassName = [
    "navbar navbar-expand-lg navbar-dark ftco_navbar bg-dark ftco-navbar-light site-navbar-target",
    scrollState.scrolled ? "scrolled" : "",
    scrollState.awake ? "awake" : "",
    scrollState.sleep ? "sleep" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const handleNavLinkClick = () => {
    setNavOpen(false);
  };

  const isHomeRoute = pathname === "/";

  return (
    <>
      {showAuthModals && !session ? (
        <AuthModals mode={authMode} onClose={() => setAuthMode(null)} onOpen={setAuthMode} />
      ) : null}

      <div className="py-1 bg-black top">
        <div className="container">
          <div className="row no-gutters d-flex align-items-start align-items-center px-md-0">
            <div className="col-lg-12 d-block">
              <div className="row d-flex">
                <div className="col-md pr-4 d-flex topper align-items-center">
                  <div className="icon mr-2 d-flex justify-content-center align-items-center">
                    <span className="icon-phone2"></span>
                  </div>
                  <span className="text">+91 9990850599</span>
                </div>
                <div className="col-md pr-4 d-flex topper align-items-center">
                  <div className="icon mr-2 d-flex justify-content-center align-items-center">
                    <span className="icon-paper-plane"></span>
                  </div>
                  <span className="text">homexpert999@gmail.com</span>
                </div>
                <div className="col-md-5 pr-4 d-flex topper align-items-center text-lg-right justify-content-end">
                  <div className="mb-0 register-link">
                    {session ? (
                      <>
                        <Link className="mr-3" href={dashboardHref}>
                          {session.role === "admin" ? "Admin Panel" : "Dashboard"}
                        </Link>
                        <form action="/api/auth/logout" method="POST" className="d-inline">
                          <button type="submit" className="theme-link-button text-white">
                            Logout
                          </button>
                        </form>
                      </>
                    ) : showAuthModals ? (
                      <>
                        <button type="button" className="theme-link-button text-white mr-3" onClick={() => setAuthMode("signup")}>
                          Sign Up
                        </button>
                        <button type="button" className="theme-link-button text-white" onClick={() => setAuthMode("signin")}>
                          Sign In
                        </button>
                      </>
                    ) : (
                      <>
                        <Link className="mr-3" href="/register">
                          Sign Up
                        </Link>
                        <Link href="/login">Sign In</Link>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <nav className={navbarClassName} id="ftco-navbar">
        <div className="container">
          <Link className="navbar-brand" href="/" onClick={handleNavLinkClick}>
            {/* Stayhome */}
            <Image
              src="/images/home_expert_logo2.png"
              alt="Home Expert"
              width={180}
              height={60}
              className="dashboard-brand-logo-image"
              priority
            />
          </Link>

          <button
            className={`navbar-toggler js-fh5co-nav-toggle fh5co-nav-toggle ${navOpen ? "active" : ""}`}
            type="button"
            aria-controls="ftco-nav"
            aria-expanded={navOpen}
            aria-label="Toggle navigation"
            onClick={() => setNavOpen((current) => !current)}
          >
            <span className="oi oi-menu"></span> Menu
          </button>

          <div className={`collapse navbar-collapse ${navOpen ? "show" : ""}`} id="ftco-nav">
            <ul className="navbar-nav nav ml-auto">
              {navItems.map((item, index) => {
                const isActive = isHomeRoute && index === 0;

                return (
                  <li key={item.label} className={`nav-item ${isActive ? "active" : ""}`}>
                    <Link href={item.href} className="nav-link" onClick={handleNavLinkClick}>
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
