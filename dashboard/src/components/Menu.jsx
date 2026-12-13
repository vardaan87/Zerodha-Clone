import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { Link, NavLink } from "react-router-dom";
import {
  AccountBalanceOutlined,
  ExploreOutlined,
  HelpOutlined,
  KeyboardOutlined,
  LogoutOutlined,
  MonetizationOnOutlined,
  PersonAddAltOutlined,
  PersonOutlined,
  SupportAgentOutlined,
} from "@mui/icons-material";

const navigationItems = [
  { label: "Dashboard", to: "/" },
  { label: "Orders", to: "/orders" },
  { label: "Holdings", to: "/holdings" },
  { label: "Positions", to: "/positions" },
  { label: "Funds", to: "/funds" },
  { label: "Apps", to: "/apps" },
];

const Menu = () => {
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isNavMenuOpen, setIsNavMenuOpen] = useState(false);
  const profileMenuRef = useRef(null);
  const profileButtonRef = useRef(null);
  const [dropdownPosition, setDropdownPosition] = useState({});

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!profileMenuRef.current?.contains(event.target)) {
        setIsProfileDropdownOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsProfileDropdownOpen(false);
        setIsNavMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleProfileClick = () => {
    const shouldOpen = !isProfileDropdownOpen;

    if (shouldOpen && profileButtonRef.current) {
      const bounds = profileButtonRef.current.getBoundingClientRect();
      const margin = 12;

      setDropdownPosition({
        position: "fixed",
        top: `${bounds.bottom + 8}px`,
        right: `${Math.max(margin, window.innerWidth - bounds.right)}px`,
        minWidth: `${Math.min(250, window.innerWidth - margin * 2)}px`,
        maxHeight: `calc(100vh - ${bounds.bottom + 16}px)`,
      });
    }

    setIsProfileDropdownOpen(shouldOpen);
  };

  const handleLogout = async () => {
    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/logout`,
        {},
        { withCredentials: true },
      );
      window.location.assign("http://localhost:5173/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <nav className="navbar navbar-expand-xl flex-fill px-3 py-2">
      <div className="container-fluid p-0">
        <Link className="navbar-brand me-3" to="/">
          <img src="logo.png" className="logo" alt="Zerodha" />
        </Link>

        <div className="d-flex align-items-center ms-auto order-xl-3">
          <div className="dropdown" ref={profileMenuRef}>
            <button
              type="button"
              className="btn btn-link d-flex align-items-center p-0 text-decoration-none text-secondary"
              id="profileDropdown"
              ref={profileButtonRef}
              aria-expanded={isProfileDropdownOpen}
              aria-haspopup="menu"
              onClick={handleProfileClick}
            >
              <span
                className="avatar rounded-circle d-flex align-items-center justify-content-center me-2 bg-primary-subtle text-primary"
                style={{ width: "30px", height: "30px" }}
              >
                DU
              </span>
              <span className="small">USERID</span>
            </button>
            {isProfileDropdownOpen && (
              <div
                className="dropdown-menu p-0 border rounded-0 shadow show text-secondary overflow-auto"
                aria-labelledby="profileDropdown"
                role="menu"
                style={dropdownPosition}
              >
                <div className="d-flex flex-column gap-1 px-3 py-3 border-bottom">
                  <strong className="fs-5 fw-normal">Demo User</strong>
                  <span className="text-muted">demo@zerodha.com</span>
                </div>
                <div className="py-1 border-bottom">
                  <div className="dropdown-item d-flex align-items-center gap-2 py-2" role="menuitem">
                    <PersonOutlined fontSize="small" />
                    <span>
                      My profile <span className="text-muted">/ Settings</span>
                    </span>
                  </div>
                  <div className="dropdown-item d-flex align-items-center gap-2 py-2" role="menuitem">
                    <AccountBalanceOutlined fontSize="small" />
                    <span>Console</span>
                  </div>
                  <div className="dropdown-item d-flex align-items-center gap-2 py-2" role="menuitem">
                    <MonetizationOnOutlined fontSize="small" />
                    <span>Coin</span>
                  </div>
                  <div className="dropdown-item d-flex align-items-center gap-2 py-2" role="menuitem">
                    <SupportAgentOutlined fontSize="small" />
                    <span>Support</span>
                  </div>
                  <div className="dropdown-item d-flex align-items-center gap-2 py-2" role="menuitem">
                    <PersonAddAltOutlined fontSize="small" />
                    <span>Invite friends</span>
                  </div>
                </div>
                <div className="py-1">
                  <div className="dropdown-item d-flex align-items-center gap-2 py-2" role="menuitem">
                    <ExploreOutlined fontSize="small" />
                    <span>Tour Kite</span>
                  </div>
                  <div className="dropdown-item d-flex align-items-center gap-2 py-2" role="menuitem">
                    <KeyboardOutlined fontSize="small" />
                    <span>Keyboard shortcuts</span>
                  </div>
                  <div className="dropdown-item d-flex align-items-center gap-2 py-2" role="menuitem">
                    <HelpOutlined fontSize="small" />
                    <span>User manual</span>
                  </div>
                  <button
                    type="button"
                    className="dropdown-item d-flex align-items-center gap-2 py-2"
                    role="menuitem"
                    onClick={handleLogout}
                  >
                    <LogoutOutlined fontSize="small" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            className="navbar-toggler ms-3 d-xl-none"
            type="button"
            aria-controls="dashboardNavbar"
            aria-expanded={isNavMenuOpen}
            aria-label="Toggle navigation"
            onClick={() => setIsNavMenuOpen((isOpen) => !isOpen)}
          >
            <span className="navbar-toggler-icon" />
          </button>
        </div>

        <div
          className={`collapse navbar-collapse order-xl-2${isNavMenuOpen ? " show" : ""}`}
          id="dashboardNavbar"
        >
          <ul className="navbar-nav ms-xl-auto align-items-xl-center">
            {navigationItems.map(({ label, to }) => (
              <li className="nav-item" key={to}>
                <NavLink
                  className={({ isActive }) =>
                    `nav-link px-xl-3 ${isActive ? "active text-primary fw-semibold" : "text-secondary"}`
                  }
                  to={to}
                  end={to === "/"}
                  onClick={() => setIsNavMenuOpen(false)}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Menu;
