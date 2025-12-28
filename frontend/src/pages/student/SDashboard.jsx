import { useState } from "react";
import { FiTrash2 } from "react-icons/fi";
import AnnouncementBar from "../../components/student/AnnouncementBar.jsx";

export default function SDashboard() {
  const headingStyle = {
    fontSize: "22px",
    fontWeight: 800,
    color: "#024281ff",
    marginBottom: "12px",
  };

  const sections = [
    { key: "personal", label: "Personal Info", percent: 90, color: "#1A73E8" },
    { key: "caste", label: "Caste / Category", percent: 60, color: "#5f3ee2ff" },
    { key: "docs", label: "Documents", percent: 70, color: "#63db22ff" },
    { key: "bank", label: "Bank Details", percent: 80, color: "#F4A006" },
    { key: "address", label: "Address Info", percent: 100, color: "#D84343" },
  ];

  const totalCompletion = Math.round(
    sections.reduce((a, b) => a + b.percent, 0) / sections.length
  );

  const [hover, setHover] = useState(null);

  const radius = 65;
  const stroke = 12;
  const circumference = 2 * Math.PI * radius;

  const [saved, setSaved] = useState([
    { id: 1, name: "Post Matric OBC Scholarship" },
    { id: 2, name: "State Merit Scholarship" },
    { id: 3, name: "HDFC Crisis Scholarship" },
  ]);

  const removeSaved = (id) => setSaved((p) => p.filter((x) => x.id !== id));

  const alerts = [
    { id: 1, icon: "⚠️", text: "Income Certificate expiring soon", action: "Update" },
    { id: 2, icon: "💰", text: "₹12,600 disbursed yesterday", action: "View Receipt" },
    { id: 3, icon: "📢", text: "New scheme available: State Merit Scholarship", action: "View" },
    { id: 4, icon: "⏳", text: "Deadline extended for Minority Scholarship", action: "Check" },
  ];

  const btn = {
    padding: "7px 18px",
    borderRadius: "999px",
    border: "2px solid #0A64BC",
    background: "white",
    color: "#0A64BC",
    fontWeight: 600,
    cursor: "pointer",
    transition: "0.25s",
  };
  const btnHover = (e) => {
    e.currentTarget.style.background = "#0A64BC";
    e.currentTarget.style.color = "white";
  };
  const btnLeave = (e) => {
    e.currentTarget.style.background = "white";
    e.currentTarget.style.color = "#0A64BC";
  };

  const govtSchemes = [
    {
      name: "Post Matric Scholarship (SC/ST/OBC)",
      dept: "Ministry of Social Justice",
      link: "https://scholarships.gov.in",
    },
    {
      name: "Central Sector Scholarship (CSSS)",
      dept: "Ministry of Education",
      link: "https://scholarships.gov.in",
    },
    {
      name: "NMMS Scholarship",
      dept: "Education Ministry",
      link: "https://scholarships.gov.in",
    },
    {
      name: "Disability Scholarship",
      dept: "Dept of Disability Affairs",
      link: "https://scholarships.gov.in",
    },
  ];

  const privateSchemes = [
    {
      name: "Tata Scholarship",
      dept: "Tata Trusts",
      link: "https://www.tatatrusts.org",
    },
    {
      name: "Aditya Birla Scholarship",
      dept: "Aditya Birla Group",
      link: "https://www.adityabirlascholars.net",
    },
    {
      name: "HDFC Education Crisis Scholarship",
      dept: "HDFC Bank",
      link: "https://www.hdfcbank.com",
    },
    {
      name: "Sitaram Jindal Scholarship",
      dept: "Jindal Foundation",
      link: "https://www.sitaramjindalfoundation.org",
    },
  ];

  const cardHover = (e) => {
    e.currentTarget.style.transform = "translateY(-4px)";
    e.currentTarget.style.boxShadow = "0 8px 22px rgba(0,0,0,0.15)";
    e.currentTarget.style.background = "#EEF5FF";
  };

  const cardLeave = (e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "none";
    e.currentTarget.style.background = "white";
  };

  return (
    <div style={{ padding: "24px", overflow: "hidden" }}>
      <style>{`
        ::-webkit-scrollbar { display: none; }

        /* --------------------------------------------------------
           📱 MOBILE RESPONSIVE DASHBOARD
           ONLY Mobile styles — Desktop 100% untouched
        -------------------------------------------------------- */
        @media (max-width: 768px) {

          /* container padding */
          div[style*="padding: 24px"] {
            padding: 14px !important;
          }

          /* PROFILE COMPLETION container */
          div[style*="background: #F5F9FF"] {
            flex-direction: column !important;
            align-items: center !important;
            gap: 16px !important;
            padding: 16px !important;
          }

          /* Pie chart sizing */
          div[style*="position: relative"][style*="180px"] {
            width: 140px !important;
            height: 140px !important;
          }

          /* percentage text center */
          div[style*="font-size: 24px"] {
            font-size: 20px !important;
          }

          /* Profile section headings */
          h2[style] {
            font-size: 18px !important;
            margin-bottom: 8px !important;
          }

          /* section list inside profile */
          div[style*="border-left"][style*="cursor"] {
            padding: 10px !important;
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 8px !important;
          }

          div[style*="gap: 12"][style*="flex"] {
            gap: 6px !important;
          }

          /* Saved + Alerts -> 1 column */
          div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }

          /* Saved scholarship / Alert cards */
          div[style*="padding: 14px 18px"] {
            padding: 12px !important;
          }

          /* Payments + Renewal -> 1 column */
          div[style*="Payments"][style*="background"] {
            margin-bottom: 18px !important;
          }

          /* Government & Private scheme cards */
          div[style*="justify-content: space-between"][style*="cursor"] {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 10px !important;
          }

          /* Scheme title mobile font */
          strong[style] {
            font-size: 16px !important;
          }

          /* Buttons */
          button[style] {
            padding: 6px 14px !important;
            font-size: 13px !important;
          }
        }
      `}</style>

      <AnnouncementBar />
      <div style={{ height: "18px" }}></div>

      {/* ---------------------------- PROFILE COMPLETION ---------------------------- */}
      <div
        style={{
          background: "#F5F9FF",
          padding: "18px 20px",
          borderRadius: "18px",
          display: "flex",
          alignItems: "center",
          gap: "20px",
          marginBottom: "28px",
          boxShadow: "0 4px 14px rgba(0,0,0,0.05)",
        }}
      >
        <div style={{ width: "180px", height: "180px", position: "relative" }}>
          <svg width="180" height="180">
            <g transform="translate(90,90)">
              {(() => {
                let start = 0;
                return sections.map((s) => {
                  const dash = (s.percent / 100) * circumference;
                  const gap = circumference - dash;
                  const enlarge = hover === s.key ? 1.13 : 1;

                  const circle = (
                    <circle
                      key={s.key}
                      r={radius}
                      fill="none"
                      stroke={s.color}
                      strokeWidth={stroke}
                      strokeDasharray={`${dash} ${gap}`}
                      strokeLinecap="round"
                      strokeDashoffset={-start}
                      transform={`rotate(-90) scale(${enlarge})`}
                      style={{
                        transition: "0.35s",
                        filter:
                          hover === s.key
                            ? `drop-shadow(0 0 12px ${s.color}80)`
                            : "drop-shadow(0 0 3px rgba(0,0,0,0.1))",
                        cursor: "pointer",
                      }}
                      onMouseEnter={() => setHover(s.key)}
                      onMouseLeave={() => setHover(null)}
                    />
                  );

                  start += dash;
                  return circle;
                });
              })()}
            </g>
          </svg>

          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              fontSize: "24px",
              fontWeight: 800,
              color: "#062c53",
            }}
          >
            {totalCompletion}%
          </div>
        </div>

        <div style={{ flex: 1 }}>
          <h2 style={headingStyle}>Profile Completion</h2>

          {sections.map((s) => (
            <div
              key={s.key}
              style={{
                padding: "10px 16px",
                background: "white",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginTop: 10,
                borderLeft: `6px solid ${s.color}`,
                boxShadow:
                  hover === s.key ? "0 6px 18px rgba(0,0,0,0.08)" : "none",
                transform: hover === s.key ? "translateY(-3px)" : "none",
                transition: "0.25s",
                cursor: "pointer",
              }}
              onMouseEnter={() => setHover(s.key)}
              onMouseLeave={() => setHover(null)}
            >
              <span style={{ fontWeight: 600 }}>{s.label}</span>

              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontWeight: 700 }}>{s.percent}%</span>

                <button
                  style={btn}
                  onMouseEnter={btnHover}
                  onMouseLeave={btnLeave}
                >
                  Fill Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ---------------------------- SAVED + ALERTS ---------------------------- */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "25px",
          marginBottom: "32px",
        }}
      >
        <div
          style={{
            padding: "22px",
            background: "white",
            borderRadius: "16px",
            boxShadow: "0 4px 14px rgba(0,0,0,0.05)",
          }}
        >
          <h2 style={headingStyle}>Saved Scholarships</h2>

          {saved.map((s) => (
            <div
              key={s.id}
              style={{
                background: "#F6FAFF",
                padding: "14px 18px",
                borderRadius: "14px",
                marginTop: 12,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                transition: "0.25s",
              }}
              onMouseEnter={cardHover}
              onMouseLeave={cardLeave}
            >
              <span style={{ fontWeight: 600 }}>{s.name}</span>

              <div style={{ display: "flex", gap: 10 }}>
                <button
                  style={btn}
                  onMouseEnter={btnHover}
                  onMouseLeave={btnLeave}
                >
                  Apply
                </button>

                <div
                  onClick={() => removeSaved(s.id)}
                  style={{
                    background: "#ffe5e5",
                    padding: "8px",
                    borderRadius: "10px",
                    color: "#d30000",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <FiTrash2 size={18} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            padding: "22px",
            background: "white",
            borderRadius: "16px",
            boxShadow: "0 4px 14px rgba(0,0,0,0.05)",
          }}
        >
          <h2 style={headingStyle}>Alerts & Notifications</h2>

          {alerts.map((a) => (
            <div
              key={a.id}
              style={{
                background: "#F6FAFF",
                padding: "14px 18px",
                borderRadius: "14px",
                marginTop: 12,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                transition: "0.25s",
              }}
              onMouseEnter={cardHover}
              onMouseLeave={cardLeave}
            >
              <span style={{ fontWeight: 600 }}>
                {a.icon} {a.text}
              </span>

              <button
                style={btn}
                onMouseEnter={btnHover}
                onMouseLeave={btnLeave}
              >
                {a.action}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* ---------------------------- PAYMENTS + RENEWAL ---------------------------- */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "25px",
          marginBottom: "32px",
        }}
      >
        <div
          style={{
            padding: "22px",
            background: "white",
            borderRadius: "16px",
            boxShadow: "0 4px 14px rgba(0,0,0,0.05)",
          }}
        >
          <h2 style={headingStyle}>Payments & Disbursement</h2>

          <p><b>Scheme:</b> Post Matric OBC Scholarship</p>
          <p><b>Last Payment:</b> ₹12,600 on 15 Jan 2025</p>
          <p><b>Next Installment:</b> ₹6,000 expected on 20 Mar 2025</p>
          <p style={{ color: "green", marginTop: 6 }}>✔ Bank Verified (NPCI Mapped)</p>

          <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
            <button
              style={btn}
              onMouseEnter={btnHover}
              onMouseLeave={btnLeave}
            >
              View History
            </button>

            <button
              style={btn}
              onMouseEnter={btnHover}
              onMouseLeave={btnLeave}
            >
              Download Receipt
            </button>
          </div>
        </div>

        <div
          style={{
            padding: "22px",
            background: "white",
            borderRadius: "16px",
            boxShadow: "0 4px 14px rgba(0,0,0,0.05)",
          }}
        >
          <h2 style={headingStyle}>Renewal Status</h2>

          <p><b>Status:</b> Eligible for Renewal</p>
          <p><b>Scheme:</b> Post Matric OBC Scholarship</p>
          <p><b>Last Date:</b> 10 March 2025</p>

          <p style={{ fontWeight: 600, marginTop: 10 }}>Documents Required:</p>
          <ul style={{ marginTop: 6 }}>
            <li>Last Year Marksheet</li>
            <li>Income Certificate</li>
          </ul>

          <button
            style={{ ...btn, marginTop: 14 }}
            onMouseEnter={btnHover}
            onMouseLeave={btnLeave}
          >
            Renew Now
          </button>
        </div>
      </div>

      {/* ---------------------------- GOVERNMENT SCHEMES ---------------------------- */}
      <h2 style={headingStyle}>Government Scholarships</h2>

      {govtSchemes.map((s, i) => (
        <div
          key={i}
          style={{
            padding: "20px",
            background: "white",
            borderRadius: "14px",
            marginBottom: "14px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            transition: "0.3s",
            cursor: "pointer",
          }}
          onMouseEnter={cardHover}
          onMouseLeave={cardLeave}
        >
          <div>
            <strong style={{ fontSize: "18px", color: "#0A2D57" }}>
              {s.name}
            </strong>
            <p style={{ color: "#6B7C93", margin: 0 }}>{s.dept}</p>
          </div>

          <button
            style={btn}
            onMouseEnter={btnHover}
            onMouseLeave={btnLeave}
            onClick={() => window.open(s.link, "_blank")}
          >
            Apply Now
          </button>
        </div>
      ))}

      {/* ---------------------------- PRIVATE SCHEMES ---------------------------- */}
      <h2 style={{ ...headingStyle, marginTop: 28 }}>
        Suggested Eligible Schemes (Based on Caste, Religion & Income)
      </h2>

      {privateSchemes.map((s, i) => (
        <div
          key={i}
          style={{
            padding: "20px",
            background: "white",
            borderRadius: "14px",
            marginBottom: "14px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            transition: "0.3s",
            cursor: "pointer",
          }}
          onMouseEnter={cardHover}
          onMouseLeave={cardLeave}
        >
          <div>
            <strong style={{ fontSize: "18px", color: "#0A2D57" }}>
              {s.name}
            </strong>
            <p style={{ color: "#6B7C93", margin: 0 }}>{s.dept}</p>
          </div>

          <button
            style={btn}
            onMouseEnter={btnHover}
            onMouseLeave={btnLeave}
            onClick={() => window.open(s.link, "_blank")}
          >
            Apply
          </button>
        </div>
      ))}
    </div>
  );
}
