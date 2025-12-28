import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiBell, FiHelpCircle, FiLogOut } from "react-icons/fi";
import "./Header.css";

/* Initials helper */
const getInitials = (name = "") => {
  const parts = name.trim().split(" ");
  if (!parts[0]) return "U";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
};

export default function Header() {
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(false);

  const user = JSON.parse(localStorage.getItem("user")) || {};
  const initials = getInitials(user.name);

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <header className="app-header">
      {/* LEFT */}
      <div className="header-left">
        <div className="title">Donor Portal</div>
        <div className="subtitle">Scholarship Dashboard · Donor View</div>
      </div>

      {/* RIGHT */}
      <div className="header-right">
        <div className="icon-btn">
          <FiBell />
        </div>

        <div className="icon-btn">
          <FiHelpCircle />
        </div>

        <div className="divider" />

        {/* USER */}
        <div className="user-area" onClick={() => setOpenMenu(!openMenu)}>
          <div className="avatar">{initials}</div>

          <div className="user-info">
            <span className="name">{user.name || "User"}</span>
            <span className="email">{user.email}</span>
          </div>

          <span className={`caret ${openMenu ? "open" : ""}`}>▼</span>

          <div className={`user-dropdown ${openMenu ? "open" : ""}`}>
            <div
              className="dropdown-item"
              onClick={() => navigate("/donor/profile")}
            >
              Profile
            </div>

            <div className="dropdown-item logout" onClick={logout}>
              <FiLogOut /> Logout
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
