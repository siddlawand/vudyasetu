import { useState } from "react";
import "./ApprovedApplications.css";

export default function ApprovedApplications() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("a-z");
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");

  const [donateBox, setDonateBox] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  // SAMPLE APPROVED LIST
  const approvedList = [
    {
      id: 1,
      name: "Aryan Patel",
      amount: 30000,
      course: "B.Tech Mechanical",
      img: "https://i.pravatar.cc/100?img=18",
      details: "Financial assistance for fee completion",
    },
    {
      id: 2,
      name: "Harshita Deshmukh",
      amount: 45000,
      course: "B.Sc Biotechnology",
      img: "https://i.pravatar.cc/100?img=21",
      details: "Fund support for final year lab projects",
    },
    {
      id: 3,
      name: "Aman Shaikh",
      amount: 38000,
      course: "B.Com Finance",
      img: "https://i.pravatar.cc/100?img=34",
      details: "Support required for yearly college fee",
    },
  ];

  /** FILTERED + SORTED DATA */
  let filtered = approvedList
    .filter((s) => s.name.toLowerCase().includes(search.toLowerCase()))
    .filter((s) => (min ? s.amount >= min : true))
    .filter((s) => (max ? s.amount <= max : true));

  if (sort === "a-z") filtered.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "z-a") filtered.sort((a, b) => b.name.localeCompare(a.name));
  if (sort === "low-high") filtered.sort((a, b) => a.amount - b.amount);
  if (sort === "high-low") filtered.sort((a, b) => b.amount - a.amount);

  return (
    <div className="approved-page">
      <h1 className="title">Approved Applications</h1>
      <div className="approved-title-underline"></div>

      {/* 🔎 Search + sort + min max */}
      <div className="filters">
        <input
          placeholder="Search student..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="a-z">Name A → Z</option>
          <option value="z-a">Name Z → A</option>
          <option value="low-high">Amount Low → High</option>
          <option value="high-low">Amount High → Low</option>
        </select>

        <input
          type="number"
          placeholder="Min ₹"
          value={min}
          onChange={(e) => setMin(e.target.value)}
        />
        <input
          type="number"
          placeholder="Max ₹"
          value={max}
          onChange={(e) => setMax(e.target.value)}
        />
      </div>

      {/* LIST VIEW */}
      {filtered.map((s) => (
        <div key={s.id} className="card-item">
          <img src={s.img} className="profile-img" />

          <div className="info">
            <h2>{s.name}</h2>
            <p>
              <b>Approved Amount:</b> ₹{s.amount}
            </p>
            <p className="muted">{s.course}</p>
          </div>

          <button
            className="donate-btn"
            onClick={() => {
              setSelectedStudent(s);
              setDonateBox(true);
            }}
          >
            Donate
          </button>
        </div>
      ))}

      {/* 🔥 DONATE MODAL */}
      {donateBox && selectedStudent && (
        <div className="donate-overlay">
          <div className="donate-modal">
            <h3>Donate to {selectedStudent.name}</h3>
            <p className="donate-text">Choose donation amount</p>

            <button
              className="donate-option"
              onClick={() => alert(`Donated ₹${selectedStudent.amount / 2}`)}
            >
              Donate 50% — ₹{selectedStudent.amount / 2}
            </button>

            <button
              className="donate-option"
              onClick={() => alert(`Donated ₹${selectedStudent.amount}`)}
            >
              Donate 100% — ₹{selectedStudent.amount}
            </button>

            <button
              className="donate-cancel"
              onClick={() => setDonateBox(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
