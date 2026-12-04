import { Menu, Bell, ChevronRight } from "lucide-react";

function Header({ onMenuClick, activePage }) {
  const pageNames = {
    overview: "Overview",
    targets: "Network Targets",
    incidents: "Incidents",
    anomalies: "AI Anomalies",
    "log-detection": "Log Detection",
    "add-target": "Add Network Target",
    "add-incident": "Create Incident",
  };

  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-button" onClick={onMenuClick} aria-label="Open navigation menu" type="button">
          <Menu size={23} />
        </button>

        <div className="breadcrumb">
          <span>Workspace</span>
          <ChevronRight size={15} />
          <strong>{pageNames[activePage]}</strong>
        </div>
      </div>

      <div className="header-right">
        <div className="live-indicator">
          <span></span>
          SYSTEM LIVE
        </div>

        <button className="notification-button">
          <Bell size={20} />
          <span></span>
        </button>

        <div className="header-profile">
          <div className="profile-avatar">AV</div>

          <div>
            <h4>Alex Vance</h4>
            <p>Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
