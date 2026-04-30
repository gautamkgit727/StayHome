"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  FiArrowLeft,
  FiChevronLeft,
  FiChevronRight,
  FiGrid,
  FiHome,
  FiLogOut,
  FiMessageSquare,
  FiPlusCircle,
  FiUser,
  FiUsers,
} from "react-icons/fi";

const navIcons = {
  overview: FiGrid,
  properties: FiHome,
  "add-property": FiPlusCircle,
  inquiries: FiMessageSquare,
  vendors: FiUsers,
  users: FiUser,
};

function getInitials(name) {
  const tokens = String(name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2);

  if (!tokens.length) {
    return "U";
  }

  return tokens.map((token) => token[0]?.toUpperCase() || "").join("");
}

export default function DashboardChrome({ role, section, user, links, children }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileMenuRef = useRef(null);
  const sidebarPreferenceLoaded = useRef(false);

  useEffect(() => {
    const savedPreference = window.localStorage.getItem("stayhome.dashboard.sidebarCollapsed");
    const frameId = window.requestAnimationFrame(() => {
      if (savedPreference === "true") {
        setSidebarCollapsed(true);
      }

      sidebarPreferenceLoaded.current = true;
    });

    return () => window.cancelAnimationFrame(frameId);
  }, []);

  useEffect(() => {
    if (!sidebarPreferenceLoaded.current) {
      return;
    }

    window.localStorage.setItem("stayhome.dashboard.sidebarCollapsed", String(sidebarCollapsed));
  }, [sidebarCollapsed]);

  useEffect(() => {
    function handlePointerDown(event) {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, []);

  const profileName = user?.name || "Guest";
  const dashboardHref = role === "admin" ? "/admin" : "/dashboard";

  return (
    <div className={`dashboard-shell dashboard-shell-${role} ${sidebarCollapsed ? "dashboard-shell-collapsed" : ""}`}>
      <header className="dashboard-topbar">
        <div className="container-fluid px-3 px-xl-4">
          <div className="dashboard-topbar-inner dashboard-topbar-compact">
            <div className="dashboard-topbar-main">
              <button
                type="button"
                className="dashboard-sidebar-toggle"
                onClick={() => setSidebarCollapsed((currentValue) => !currentValue)}
                aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              >
                {sidebarCollapsed ? <FiChevronRight size={18} aria-hidden="true" /> : <FiChevronLeft size={18} aria-hidden="true" />}
              </button>

              <Link href={dashboardHref} className="dashboard-brand" aria-label="Home Expert dashboard">
                <span className="dashboard-brand-logo">
                  <Image
                    src="/images/home_expert_logo2.png"
                    alt="Home Expert"
                    fill
                    sizes="280px"
                    className="dashboard-brand-logo-image"
                    priority
                  />
                </span>
              </Link>
            </div>

            <div className="dashboard-profile" ref={profileMenuRef}>
              <button
                type="button"
                className="dashboard-profile-trigger"
                aria-expanded={profileOpen}
                aria-haspopup="menu"
                title="Open profile menu"
                onClick={() => setProfileOpen((currentValue) => !currentValue)}
              >
                <span>{getInitials(profileName)}</span>
              </button>

              {profileOpen ? (
                <div className="dashboard-profile-popover" role="menu">
                  <div className="dashboard-profile-popover-head">
                    <span className="dashboard-user-role">{role === "admin" ? "Admin" : "Vendor"}</span>
                    <strong>{profileName}</strong>
                    {user?.email ? <small>{user.email}</small> : null}
                  </div>

                  <div className="dashboard-profile-popover-actions">
                    <Link href="/" className="dashboard-profile-menu-link" onClick={() => setProfileOpen(false)}>
                      <FiArrowLeft size={16} aria-hidden="true" />
                      <span>Back to website</span>
                    </Link>

                    <form action="/api/auth/logout" method="POST">
                      <button type="submit" className="dashboard-profile-menu-link dashboard-profile-menu-button">
                        <FiLogOut size={16} aria-hidden="true" />
                        <span>Logout</span>
                      </button>
                    </form>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </header>

      <section className="ftco-section bg-light dashboard-shell-section">
        <div className="container-fluid px-3 px-xl-4">
          <div className="dashboard-layout">
            <aside className="dashboard-sidebar">
              <div className="dashboard-panel dashboard-sidebar-card">
                <div className="dashboard-sidebar-heading">
                  <h5 className="mb-0">{role === "admin" ? "Admin Tools" : "Vendor Tools"}</h5>
                </div>

                <ul className="list-unstyled mb-0">
                  {links.map((link) => {
                    const LinkIcon = navIcons[link.key] || FiGrid;

                    return (
                      <li key={link.key} className="mb-2">
                        <Link
                          href={link.href}
                          title={link.label}
                          className={`dashboard-nav-link ${section === link.key ? "dashboard-nav-link-active" : ""}`}
                        >
                          <LinkIcon size={18} aria-hidden="true" className="dashboard-nav-icon" />
                          <span className="dashboard-nav-label">{link.label}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>

            <main className="dashboard-main-content">{children}</main>
          </div>
        </div>
      </section>
    </div>
  );
}
