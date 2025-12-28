import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiBell, FiHelpCircle, FiLogOut } from "react-icons/fi";

export default function Header({ openSidebar }) {
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(false);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // Simple initials from name
  const initials = (user.name || "S")
    .split(" ")
    .filter(Boolean)
    .map((p) => p[0].toUpperCase())
    .slice(0, 2)
    .join("");

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div
      className="donor-header"
      style={{
        width: "100%",
        background: "#084963ea",
        padding: "12px 28px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid #0077C2",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      {/* ⭐ MOBILE HAMBURGER */}
      <div
        className="mobile-hamburger"
        onClick={openSidebar}
        style={{
          display: "none",
          cursor: "pointer",
          padding: "4px 6px",
          marginRight: "10px",
        }}
      >
        <div
          style={{
            width: "26px",
            height: "3px",
            background: "white",
            borderRadius: "4px",
            marginBottom: "6px",
          }}
        ></div>
        <div
          style={{
            width: "20px",
            height: "3px",
            background: "white",
            borderRadius: "4px",
          }}
        ></div>
      </div>

      {/* TITLE */}
      <div
        className="header-left"
        style={{
          display: "flex",
          flexDirection: "column",
          marginLeft: 60,
          color: "white",
        }}
      >
        <span style={{ fontSize: "20px", fontWeight: 700, lineHeight: 1.2 }}>
          Student Portal
        </span>
        <span style={{ fontSize: "12px", opacity: 0.9 }}>
          Scholarship Dashboard · Student View
        </span>
      </div>

      {/* RIGHT SIDE */}
      <div
        className="header-right"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "18px",
          color: "white",
          whiteSpace: "nowrap",
        }}
      >
        <div
          style={{
            width: 30,
            height: 30,
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <FiBell style={{ fontSize: "18px" }} />
        </div>

        <div
          style={{
            width: 30,
            height: 30,
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <FiHelpCircle style={{ fontSize: "18px" }} />
        </div>

        <div
          style={{
            width: 1,
            height: 26,
            background: "rgba(255,255,255,0.35)",
          }}
        />

        {/* USER AREA (same pattern as donor) */}
        <div
          className="user-area"
          onClick={() => setOpenMenu((o) => !o)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            cursor: "pointer",
            color: "white",
            fontWeight: 600,
            position: "relative",
          }}
        >
          <div className="avatar">{initials}</div>

          <div
            className="user-info"
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "13px",
              lineHeight: 1.1,
            }}
          >
            <span className="name">{user.name || "Student User"}</span>
            <span className="email" style={{ fontSize: "11px", opacity: 0.85 }}>
              {user.email || "Student Account"}
            </span>
          </div>

          <span
            className={`caret ${openMenu ? "open" : ""}`}
            style={{ fontSize: "14px" }}
          >
            ▼
          </span>

          {/* DROPDOWN */}
          <div className={`user-dropdown ${openMenu ? "open" : ""}`}>
            <div
              className="dropdown-item"
              onClick={() => navigate("/student/profile")}
            >
              Profile
            </div>

            <div className="dropdown-item logout" onClick={logout}>
              <FiLogOut /> Logout
            </div>
          </div>
        </div>
      </div>

      {/* ⭐ CLEAN MOBILE CSS FIX — NO ERRORS */}
      <style>{`
        @media (max-width: 768px) {
          .donor-header {
            padding: 8px 12px !important;
            height: 58px !important;
            display: flex !important;
            align-items: center !important;
            justify-content: space-between !important;
            position: relative !important;
          }

          .mobile-hamburger {
            display: block !important;
          }

          .header-left span:first-child {
            position: absolute !important;
            left: 50% !important;
            transform: translateX(-50%) !important;
            top: 12px !important;
            font-size: 17px !important;
            font-weight: 700 !important;
            white-space: nowrap !important;
          }

          .header-left span:last-child {
            position: absolute !important;
            left: 50% !important;
            transform: translateX(-50%) !important;
            top: 32px !important;
            font-size: 11px !important;
            opacity: 0.9 !important;
            white-space: nowrap !important;
          }

          .header-left {
            margin-left: 0 !important;
          }

          .header-right {
            margin-left: auto !important;
            display: flex !important;
            align-items: center !important;
            gap: 10px !important;
          }

          .header-user {
            display: none !important;
          }

          .header-search {
            order: 3;
            width: 100% !important;
            max-width: none !important;
            margin-top: 60px !important;
            padding: 8px 14px !important;
          }
        }
      `}</style>
    </div>
  );
}
