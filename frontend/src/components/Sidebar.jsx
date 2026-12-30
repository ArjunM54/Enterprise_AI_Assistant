
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Files,
  MessageSquare,
  Settings,
  BrainCircuit,
  PanelLeftClose,
  CircleHelp
} from "lucide-react";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "Documents", path: "/documents", icon: Files },
    { name: "AI Assistant", path: "/chat", icon: MessageSquare },
  ];

  return (
    <aside className="sidebar">

      <div className="sidebar-brand">
        <div className="brand-icon">
          <BrainCircuit size={25} />
        </div>
        <div>
          <h2>Enterprise AI</h2>
          <span>INTELLIGENCE PLATFORM</span>
        </div>
      </div>

      <div className="workspace-label">WORKSPACE</div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <NavLink to="/settings" className="nav-item">
          <Settings size={19} />
          <span>Settings</span>
        </NavLink>

        <div className="sidebar-help">
          <CircleHelp size={19} />
          <span>Help & Support</span>
        </div>

        <div className="sidebar-user">
          <div className="user-avatar">U</div>
          <div className="user-info">
            <strong>Workspace User</strong>
            <span>Administrator</span>
          </div>
          <PanelLeftClose size={18} />
        </div>
      </div>

    </aside>
  );
}

export default Sidebar;
