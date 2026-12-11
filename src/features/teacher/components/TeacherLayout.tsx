import { useState } from "react";
import { Outlet } from "react-router-dom";
import TeacherSidebar from "./TeacherSidebar";
import TeacherHeader from "./TeacherHeader";
import "../../../styles/teacher.css";

export default function TeacherLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="teacher-layout">
      <div
        className={`teacher-sidebar-wrapper ${collapsed ? "is-collapsed" : ""} ${mobileMenuOpen ? "mobile-open" : ""}`}
      >
        <TeacherSidebar
          collapsed={collapsed}
          onToggle={() => setCollapsed(!collapsed)}
        />
      </div>

      {mobileMenuOpen && (
        <button
          className="sidebar-overlay"
          aria-label="Close navigation"
          onClick={() => setMobileMenuOpen(false)}
          type="button"
        />
      )}

      <div className="teacher-main">
        <TeacherHeader onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)} />

        <main className="teacher-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
