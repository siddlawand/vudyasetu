import { FiSearch, FiUser, FiBell, FiHelpCircle } from "react-icons/fi";

export default function Header({ openSidebar }) {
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
          Admin Portal
        </span>
        <span style={{ fontSize: "12px", opacity: 0.9 }}>
          Scholarship Dashboard · Admin View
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

        <div
          className="header-user"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            cursor: "pointer",
            color: "white",
            fontWeight: 600,
          }}
        >
          <FiUser style={{ fontSize: "22px" }} />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "13px",
              lineHeight: 1.1,
            }}
          >
            <span>student.user</span>
            <span style={{ fontSize: "11px", opacity: 0.85 }}>
              Admin Account
            </span>
          </div>
          <span style={{ fontSize: "14px" }}>▼</span>
        </div>
      </div>

      {/* ⭐ CLEAN MOBILE CSS FIX — NO ERRORS */}
      <style>{`
        @media (max-width: 768px) {

  /* Small top bar */
  .donor-header {
    padding: 8px 12px !important;
    height: 58px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    position: relative !important;
  }

  /* Show hamburger */
  .mobile-hamburger {
    display: block !important;
  }

  /* ⭐ MAIN TITLE CENTERED */
  .header-left span:first-child {
    position: absolute !important;
    left: 50% !important;
    transform: translateX(-50%) !important;
    top: 12px !important;
    font-size: 17px !important;
    font-weight: 700 !important;
    white-space: nowrap !important;
  }

  /* ⭐ SUBTITLE ON NEW ROW (full width) */
  .header-left span:last-child {
    position: absolute !important;
    left: 50% !important;
    transform: translateX(-50%) !important;
    top: 32px !important;
    font-size: 11px !important;
    opacity: 0.9 !important;
    white-space: nowrap !important;
  }

  /* Remove default margin so mobile layout looks clean */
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

  /* Search bar below the header */
  .header-search {
    order: 3;
    width: 100% !important;
    max-width: none !important;
    margin-top: 60px !important; /* gives space to subtitle */
    padding: 8px 14px !important;
  }
}
      `}</style>
    </div>
  );
}
