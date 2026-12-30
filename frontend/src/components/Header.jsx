
import { Search, Bell, ChevronDown } from "lucide-react";

function Header() {
  return (
    <header className="header">

      <div className="header-search">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search documents, conversations..."
        />
        <span className="search-shortcut">Ctrl K</span>
      </div>

      <div className="header-right">

        <button className="notification-btn" aria-label="Notifications">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <div className="header-profile">
          <div className="profile-avatar">U</div>
          <div className="profile-details">
            <strong>Workspace User</strong>
            <span>Admin</span>
          </div>
          <ChevronDown size={16} />
        </div>

      </div>

    </header>
  );
}

export default Header;
