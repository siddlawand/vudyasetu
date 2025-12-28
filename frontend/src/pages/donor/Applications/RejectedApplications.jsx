import { useState } from "react";
import "./RejectedApplications.css";

export default function RejectedApplications() {
  const [selected, setSelected] = useState(null);

  // SEARCH + SORT STATE
  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("nameAsc"); // default sort
  const [minAmount, setMinAmount] = useState("");
  const [maxAmount, setMaxAmount] = useState("");

  const rejectedList = [
    {
      id: 1,
      name: "Riwuk Rash",
      img: "https://i.pravatar.cc/100?img=32",
      course: "B.Tech Computer Science",
      income: "₹1,60,000/year",
      marks: "85% (HSC)",
      reason: "Documents not valid / Income proof mismatch",
      requestedAmount: 40000,
    },
    {
      id: 2,
      name: "Domri Sanan",
      img: "https://i.pravatar.cc/100?img=12",
      course: "B.Sc Physics",
      income: "₹1,20,000/year",
      marks: "90% (HSC)",
      reason: "Insufficient documentation for need verification",
      requestedAmount: 36000,
    },
    {
      id: 3,
      name: "Minhuan Singh",
      img: "https://i.pravatar.cc/100?img=45",
      course: "B.A English",
      income: "₹80,000/year",
      marks: "78% (HSC)",
      reason: "Fake Aadhaar detected",
      requestedAmount: 25000,
    },
  ];

  // ---------------- FILTER + SORT LOGIC ----------------
  let filtered = rejectedList.filter((std) =>
    std.name.toLowerCase().includes(search.toLowerCase())
  );

  if (minAmount)
    filtered = filtered.filter((a) => a.requestedAmount >= minAmount);
  if (maxAmount)
    filtered = filtered.filter((a) => a.requestedAmount <= maxAmount);

  if (sortType === "nameAsc")
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  if (sortType === "nameDesc")
    filtered.sort((a, b) => b.name.localeCompare(a.name));
  if (sortType === "amountLow")
    filtered.sort((a, b) => a.requestedAmount - b.requestedAmount);
  if (sortType === "amountHigh")
    filtered.sort((a, b) => b.requestedAmount - a.requestedAmount);

  return (
    <div className="rej-wrapper">
      <h2 className="rej-title">Rejected Applications</h2>
      <div className="rej-title-underline"></div>

      {/* ---------------- SEARCH + FILTER BAR ---------------- */}
      <div className="filter-bar">
        <input
          type="text"
          placeholder="🔍 Search student..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={sortType} onChange={(e) => setSortType(e.target.value)}>
          <option value="nameAsc">Name A → Z</option>
          <option value="nameDesc">Name Z → A</option>
          <option value="amountLow">Amount Low → High</option>
          <option value="amountHigh">Amount High → Low</option>
        </select>

        <input
          type="number"
          placeholder="Min ₹"
          value={minAmount}
          onChange={(e) => setMinAmount(e.target.value)}
        />
        <input
          type="number"
          placeholder="Max ₹"
          value={maxAmount}
          onChange={(e) => setMaxAmount(e.target.value)}
        />
      </div>

      {/* ---------------- LIST ---------------- */}
      <div className="rej-list">
        {filtered.map((std) => (
          <div className="rej-card" key={std.id}>
            <img src={std.img} className="rej-img" />

            <div className="rej-info">
              <h3>{std.name}</h3>
              <p className="muted">{std.course}</p>
              <p>
                <b>Requested:</b> ₹{std.requestedAmount}
              </p>
              <p>
                <b>Reason:</b> <span className="reason-text">{std.reason}</span>
              </p>
            </div>

            <button className="view-btn" onClick={() => setSelected(std)}>
              View
            </button>
          </div>
        ))}

        {filtered.length === 0 && (
          <p className="empty">⚠ No matching applications found.</p>
        )}
      </div>

      {/* ---------------- MODAL ---------------- */}
      {selected && (
        <div className="rej-overlay" onClick={() => setSelected(null)}>
          <div className="rej-modal" onClick={(e) => e.stopPropagation()}>
            <img src={selected.img} className="modal-img" />

            <h2>{selected.name}</h2>
            <p className="muted">{selected.course}</p>
            <p>
              <b>Income:</b> {selected.income}
            </p>
            <p>
              <b>Marks:</b> {selected.marks}
            </p>
            <p>
              <b>Requested:</b> ₹{selected.requestedAmount}
            </p>

            <h3>Rejection Reason</h3>
            <p className="reject-shown">{selected.reason}</p>

            <button className="close-btn" onClick={() => setSelected(null)}>
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
