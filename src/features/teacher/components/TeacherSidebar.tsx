import { NavLink } from "react-router-dom";
import {
  BrainCircuit,
  LayoutDashboard,
  Network,
  Upload,
  Sparkles,
  FolderOpen,
  UserRound,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

interface TeacherSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const navigation = [
  {
    label: "WORKSPACE",
    items: [
      { name: "Dashboard", path: "/teacher/dashboard", icon: LayoutDashboard },
      { name: "Create Mind Map", path: "/teacher/create", icon: Network },
      { name: "Upload Materials", path: "/teacher/upload", icon: Upload },
      { name: "AI Generation", path: "/teacher/ai-generation", icon: Sparkles },
      { name: "My Materials", path: "/teacher/materials", icon: FolderOpen },
    ],
  },
];

export default function TeacherSidebar({
  collapsed,
  onToggle,
}: TeacherSidebarProps) {
  return (
    <aside className={`teacher-sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-brand">
        <div className="brand-logo">
          <BrainCircuit size={27} strokeWidth={2.2} />
          {!collapsed && <span>mindspace.</span>}
        </div>

        <button
          className="sidebar-toggle"
          onClick={onToggle}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          type="button"
        >
          {collapsed ? (
            <PanelLeftOpen size={19} />
          ) : (
            <PanelLeftClose size={19} />
          )}
        </button>
      </div>

      <div className="sidebar-navigation">
        {navigation.map((group) => (
          <div className="sidebar-group" key={group.label}>
            {!collapsed && <p className="sidebar-group-label">{group.label}</p>}

            {group.items.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  title={collapsed ? item.name : undefined}
                  className={({ isActive }) =>
                    `sidebar-link ${isActive ? "active" : ""}`
                  }
                >
                  <Icon size={20} strokeWidth={1.9} />
                  {!collapsed && <span>{item.name}</span>}
                </NavLink>
              );
            })}
          </div>
        ))}
      </div>

      <div className="sidebar-bottom">
        <NavLink
          to="/teacher/profile"
          title={collapsed ? "Profile" : undefined}
          className={({ isActive }) =>
            `sidebar-link ${isActive ? "active" : ""}`
          }
        >
          <UserRound size={20} strokeWidth={1.9} />
          {!collapsed && <span>Profile</span>}
        </NavLink>

        {!collapsed && (
          <div className="sidebar-help">
            <div className="help-icon">
              <BrainCircuit size={21} />
            </div>
            <strong>Need some help?</strong>
            <p>Explore how to create better mind maps.</p>
          </div>
        )}
      </div>
    </aside>
  );
}
