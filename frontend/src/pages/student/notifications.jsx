import React, { useState } from "react";
import {
  FaCheckCircle,
  FaClock,
  FaBullhorn,
  FaFileUpload,
} from "react-icons/fa";
import "./notifications.css";

const SAMPLE_STUDENT = [
  {
    id: "s1",
    type: "approved",
    title: "Application Approved",
    body: "Your scholarship application has been approved successfully.",
    time: "5 min ago",
  },
  {
    id: "s2",
    type: "upload",
    title: "Upload Required",
    body: "Please upload your income certificate to proceed.",
    time: "30 min ago",
  },
  {
    id: "s3",
    type: "new",
    title: "New Scheme Available",
    body: "A new scholarship scheme is now open for applications.",
    time: "1 day ago",
  },
  {
    id: "s4",
    type: "approved",
    title: "Payment Processed",
    body: "Your scholarship amount has been processed.",
    time: "2 days ago",
  },
  {
    id: "s5",
    type: "upload",
    title: "Document Rejected",
    body: "Uploaded document is unclear. Please re-upload.",
    time: "3 days ago",
  },
];

const ICONS = {
  approved: <FaCheckCircle />,
  upload: <FaFileUpload />,
  new: <FaBullhorn />,
};

export default function Notifications() {
  const [filter, setFilter] = useState("all");

  const filtered =
    filter === "all"
      ? SAMPLE_STUDENT
      : SAMPLE_STUDENT.filter((n) => n.type === filter);

  return (
    <div className="notif-page-bg">
      {/* BIG CARD */}
      <div className="notif-panel">

        {/* HEADER */}
        <div className="notif-header">
          <h2>Student Notifications</h2>
        </div>

        {/* TABS */}
        <div className="notif-tabs">
          <button onClick={() => setFilter("all")} className={filter==="all" ? "active" : ""}>All</button>
          <button className="green" onClick={() => setFilter("approved")}>Approved</button>
          <button className="red" onClick={() => setFilter("upload")}>Upload Required</button>
          <button className="blue" onClick={() => setFilter("new")}>New Schemes</button>
        </div>

        {/* NOTIFICATIONS */}
        <div className="notif-list">
          {filtered.map((it) => (
            <div key={it.id} className={`notif-card ${it.type}`}>
              <div className={`notif-icon ${it.type}`}>
                {ICONS[it.type]}
              </div>

              <div className="notif-content">
                <div className="notif-top">
                  <strong>{it.title}</strong>
                  <span>{it.time}</span>
                </div>
                <p>{it.body}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
