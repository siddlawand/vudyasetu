// TrackExpenses.jsx
import React, { useEffect, useState } from "react";
import "./TrackExpenses.css";
import {
  FiCheckCircle,
  FiXCircle,
  FiUser,
  FiInfo,
  FiTrendingUp,
} from "react-icons/fi";

function fmt(n) {
  return "₹" + Number(n).toLocaleString();
}

export default function TrackExpenses() {
  // ----------------------- DATA -----------------------
  const goal = 10000;
  const donated = 5000;

  const donorName = "Donor A";
  const schemeName = "XYZ Scholarship";

  const inst1Amount = donated;
  const inst2Amount = goal - donated;

  const percent = Math.round((donated / goal) * 100);

  // ---------------- TIMELINE COLORS -------------------
  const timeline = [
    { value: 15, color: "#3B82F6" },
    { value: 25, color: "#10B981" },
    { value: 40, color: "#F59E0B" },
    { value: 60, color: "#6366F1" },
    { value: 100, color: "#EF4444" },
    { value: 70, color: "#0EA5E9" },
    { value: 45, color: "#8B5CF6" },
  ];

  const [hover, setHover] = useState(null);
  const [showInfo, setShowInfo] = useState(false);

  // Progress Animation
  const [animPercent, setAnimPercent] = useState(0);
  useEffect(() => {
    setTimeout(() => setAnimPercent(percent), 200);
  }, []);

  return (
    <div className="fx-root">

      {/* ------------------ TIMELINE FIRST ------------------ */}
      <h1 className="fx-main-title">Track your Expenses</h1>

      <div className="fx-chart-container">
        {timeline.map((bar, i) => (
          <div
            key={i}
            className="fx-chart-bar"
            style={{ height: `${bar.value}%`, background: bar.color }}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            onClick={() => alert(`Day ${i + 1}: ${bar.value}% progress`)}
          >
            {hover === i && (
              <div className="fx-tooltip">
                <strong>{bar.value}%</strong> <br /> Day {i + 1}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* ------------------ SUMMARY CARDS ------------------ */}
      <div className="fx-summary-grid">
        <div className="fx-sum-card">
          <h4>Total Goal</h4>
          <p className="fx-sum-value">{fmt(goal)}</p>
        </div>

        <div className="fx-sum-card">
          <h4>Total Funded</h4>
          <p className="fx-sum-value green">{fmt(donated)}</p>
        </div>

        <div className="fx-sum-card">
          <h4>Remaining</h4>
          <p className="fx-sum-value amber">{fmt(goal - donated)}</p>
        </div>

        <div className="fx-sum-card">
          <h4>Progress</h4>
          <div className="fx-progress-mini">
            <div style={{ width: `${percent}%` }}></div>
          </div>
          <p className="fx-sum-value">{percent}%</p>
        </div>
      </div>

      {/* ------------------ INSTALLMENTS CARD ------------------ */}
      <h1 className="fx-main-title">📦 Funding Installments</h1>

      <div className="fx-donor-card">

        <div className="fx-donor-header">
          <div className="fx-donor-id">
            <FiUser className="fx-user-icon" />
            <h3>{donorName}</h3>
          </div>
          <span className="fx-scheme">Applied Scheme: {schemeName}</span>
        </div>

        <p className="fx-summary-text">
          Donated: <strong>{fmt(donated)}</strong> — {percent}% Completed
        </p>

        <div className="fx-progress-wrapper">
          <div
            className="fx-progress-bar"
            style={{ width: `${animPercent}%` }}
          ></div>
        </div>

        <h4 className="fx-break-title">Installment Breakdown</h4>

        <div className="fx-break-item hover-effect">
          <span className="fx-dot paid"></span>
          <div>
            <strong>Installment 1</strong>
            <p>{fmt(inst1Amount)} — Paid ✔</p>
          </div>
        </div>

        <div className="fx-break-item hover-effect">
          <span className="fx-dot pending"></span>
          <div>
            <strong>Installment 2</strong>
            <p>{fmt(inst2Amount)} — Pending ✖</p>
          </div>
        </div>
      </div>

      {/* ------------------ RECENT TRANSACTIONS ------------------ */}
      <h2 className="fx-subtitle">🧾 Recent Transactions</h2>

      <div className="fx-extra-card">
        <div className="fx-transaction">
          <span>Donor A contributed {fmt(5000)}</span>
          <span className="t-success">Success</span>
        </div>

        <div className="fx-transaction info-click" onClick={() => setShowInfo(true)}>
          <span>Goal updated recently</span>
          <span className="t-info"><FiInfo /></span>
        </div>
      </div>

      {/* INFO POPUP FIXED */}
      {showInfo && (
        <div className="fx-popup" onClick={() => setShowInfo(false)}>
          <div className="fx-popup-card" onClick={(e) => e.stopPropagation()}>
            <h3>ℹ Update Details</h3>
            <p>Your scholarship goal was updated due to admin review.</p>
            <button onClick={() => setShowInfo(false)}>Close</button>
          </div>
        </div>
      )}

    </div>
  );
}
