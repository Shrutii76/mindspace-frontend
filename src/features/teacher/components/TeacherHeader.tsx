import { useState } from "react";
import {
  Search,
  Bell,
  Sun,
  Moon,
  ChevronDown,
  Menu,
  UserRound,
  LogOut,
} from "lucide-react";
import { useTheme } from "../../../contexts/ThemeContext";
import { Link } from "react-router-dom";

interface TeacherHeaderProps {
  onMenuClick: () => void;
}

export default function TeacherHeader({ onMenuClick }: TeacherHeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  return (
    <header className="teacher-header">
      <div className="header-left">
        <button
          className="header-icon-button mobile-menu-button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          type="button"
        >
          <Menu size={21} />
        </button>

        <div className="header-search">
          <Search size={19} />
          <input
            type="search"
            placeholder="Search mind maps, materials..."
            aria-label="Search"
          />
          <span className="search-shortcut">⌘ K</span>
        </div>
      </div>

      <div className="header-actions">
        <div className="header-popover-wrapper">
          <button
            className="header-icon-button"
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            aria-label="Notifications"
            type="button"
          >
            <Bell size={20} />
            <span className="notification-dot" />
          </button>

          {notificationsOpen && (
            <div className="header-dropdown notification-dropdown">
              <strong>Notifications</strong>
              <p>You are all caught up!</p>
            </div>
          )}
        </div>

        <button
          className="header-icon-button theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          type="button"
        >
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <div className="header-popover-wrapper">
          <button
            className="profile-trigger"
            onClick={() => setProfileOpen(!profileOpen)}
            type="button"
          >
            <div className="profile-avatar">
              <UserRound size={19} />
            </div>

            <span className="profile-name">Teacher</span>
            <ChevronDown size={16} />
          </button>

          {profileOpen && (
            <div className="header-dropdown profile-dropdown">
              <Link to="/teacher/profile">
                <UserRound size={17} />
                My Profile
              </Link>
              <button
                type="button"
                onClick={() => {
                  setProfileOpen(false);
                  // Connect your logout action here later.
                }}
              >
                <LogOut size={17} />
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
