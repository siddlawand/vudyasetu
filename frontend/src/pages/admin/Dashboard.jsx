import {
  FiUsers,
  FiUserCheck,
  FiFolder,
  FiPieChart,
  FiTrendingUp,
  FiTrendingDown,
  FiServer,
  FiDatabase,
  FiAlertTriangle,
  FiFileText,
  FiMessageCircle,
  FiClock,
  FiAward,
  FiBell,
} from "react-icons/fi";

export default function Dashboard() {
  
  /* PAGE STYLING */
  const page = {
    padding: "0",
    minHeight: "100vh",
    background: "transparent",
    overflowY: "scroll",
    scrollbarWidth: "none",
  };

  /* GRID ROW STYLE */
  const row = {
    display: "flex",
    gap: "22px",
    flexWrap: "wrap",
    marginBottom: "28px",
  };

  /* CARD BASE STYLE */
  const card = {
    flex: 1,
    minWidth: "260px",
    padding: "22px",
    background: "#fff",
    borderRadius: "16px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.10)",
    transition: "0.25s",
    cursor: "pointer",
  };

  /* HOVER EFFECT */
  const hover = {
    transform: "translateY(-6px)",
    boxShadow: "0 10px 20px rgba(0,0,0,0.20)",
  };

  return (
    <div style={page} className="no-scrollbar">
      {/* hide scrollbar */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>

      {/* ⭐ HERO BANNER */}
      <div
        style={{
          width: "100%",
          padding: "40px",
          background: "linear-gradient(135deg, #0057a3, #0084df)",
          borderRadius: "0 0 28px 28px",
          color: "white",
          marginBottom: "35px",
        }}
      >
        <h1 style={{ fontSize: "34px", fontWeight: 800 }}>
          Welcome Back, Admin 👋
        </h1>
        <p style={{ fontSize: "18px", opacity: 0.9 }}>
          Real-time overview of VidyaSetu’s performance & daily activities
        </p>
      </div>

      {/* ⭐ MAIN METRICS */}
      <div style={{ ...row, padding: "0 40px" }}>
        {[
          {
            icon: <FiUsers size={32} color="#0A64BC" />,
            title: "Total Students Registered",
            value: "12,450",
          },
          {
            icon: <FiUserCheck size={32} color="#0A64BC" />,
            title: "Students Helped Through VidyaSetu",
            value: "9,820",
          },
          {
            icon: <FiTrendingUp size={32} color="#0A64BC" />,
            title: "Total Donations Received",
            value: "₹ 1.24 Cr",
          },
          {
            icon: <FiAward size={32} color="#0A64BC" />,
            title: "Scholarships Distributed",
            value: "7,430",
          },
          {
            icon: <FiPieChart size={32} color="#0A64BC" />,
            title: "Average Funding / Student",
            value: "₹ 14,200",
          },
          {
            icon: <FiFolder size={32} color="#0A64BC" />,
            title: "Partner NGOs",
            value: "128",
          },
        ].map((item, i) => (
          <div
            key={i}
            style={card}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, hover)}
            onMouseLeave={(e) => Object.assign(e.currentTarget.style, card)}
          >
            {item.icon}
            <h3 style={{ marginTop: 12, color: "#003d67" }}>{item.title}</h3>
            <h2 style={{ fontSize: 28, marginTop: 6 }}>{item.value}</h2>
          </div>
        ))}
      </div>

      {/* ⭐ TODAY'S SNAPSHOT */}
      <div style={{ ...row, padding: "0 40px" }}>
        {[
          {
            bg: "#27ae60",
            label: "New Students Today",
            value: "112",
            icon: <FiUsers size={24} />,
          },
          {
            bg: "#f39c12",
            label: "Applications Submitted Today",
            value: "420",
            icon: <FiFileText size={24} />,
          },
          {
            bg: "#2980b9",
            label: "Donations Received Today",
            value: "₹ 3.4L",
            icon: <FiTrendingUp size={24} />,
          },
          {
            bg: "#c0392b",
            label: "New Support Tickets",
            value: "28",
            icon: <FiMessageCircle size={24} />,
          },
        ].map((item, i) => {
          const style = {
            flex: 1,
            minWidth: "240px",
            padding: "22px",
            background: item.bg,
            borderRadius: "14px",
            color: "white",
            cursor: "pointer",
            transition: "0.25s",
          };
          return (
            <div
              key={i}
              style={style}
              onMouseEnter={(e) => Object.assign(e.currentTarget.style, hover)}
              onMouseLeave={(e) => Object.assign(e.currentTarget.style, style)}
            >
              {item.icon}
              <p style={{ marginTop: 10 }}>{item.label}</p>
              <h3 style={{ marginTop: 6, fontSize: 26 }}>{item.value}</h3>
            </div>
          );
        })}
      </div>

      {/* ⭐ HIGH-RISK APPLICATIONS */}
      <div style={{ ...row, padding: "0 40px" }}>
        {[
          {
            icon: <FiAlertTriangle size={26} color="#c0392b" />,
            title: "Fraud-Suspected Applications",
            value: "132",
          },
          {
            icon: <FiFileText size={26} color="#f39c12" />,
            title: "Missing Document Cases",
            value: "540",
          },
          {
            icon: <FiClock size={26} color="#2980b9" />,
            title: "Stuck > 10 Days",
            value: "74",
          },
        ].map((item, i) => (
          <div
            key={i}
            style={card}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, hover)}
            onMouseLeave={(e) => Object.assign(e.currentTarget.style, card)}
          >
            {item.icon}
            <h3 style={{ marginTop: 12 }}>{item.title}</h3>
            <h2 style={{ marginTop: 6 }}>{item.value}</h2>
          </div>
        ))}
      </div>

      {/* ⭐ SYSTEM OVERVIEW */}
      <div style={{ ...row, padding: "0 40px", marginBottom: 60 }}>
        <div
          style={{ ...card, flex: 1, minWidth: "360px" }}
          onMouseEnter={(e) => Object.assign(e.currentTarget.style, hover)}
          onMouseLeave={(e) => Object.assign(e.currentTarget.style, card)}
        >
          <h3 style={{ marginBottom: 15 }}>System Health Overview</h3>

          {[
            {
              icon: <FiServer size={20} color="#0A64BC" />,
              label: "Server Status",
              value: "Operational",
            },
            {
              icon: <FiDatabase size={20} color="#0A64BC" />,
              label: "Database Usage",
              value: "68%",
            },
            {
              icon: <FiClock size={20} color="#0A64BC" />,
              label: "Last Backup",
              value: "Today 3:42 PM",
            },
            {
              icon: <FiBell size={20} color="#0A64BC" />,
              label: "Unread System Notifications",
              value: "12",
            },
          ].map((sys, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "12px 0",
                borderBottom: "1px solid #eee",
              }}
            >
              <div style={{ display: "flex", gap: 10 }}>
                {sys.icon}
                <p>{sys.label}</p>
              </div>
              <b>{sys.value}</b>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
