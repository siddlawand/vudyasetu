import React, { useEffect, useMemo, useState } from "react";
import {
  FiList,
  FiCheckCircle,
  FiAlertCircle,
  FiStar,
} from "react-icons/fi";
import "./AvailableSchemes.css";
import ApplyProfilePreview from "./ProfilePreviewPage";

function normalizeDocName(name = "") {
  return name.toLowerCase().replace(/\s+/g, "").replace(/_/g, "");
}

/* -------------------------
   Eligibility helpers
------------------------- */
function checkNonDocEligibility(student, scheme) {
  const e = scheme.eligibility || {};
  const checks = [];

  if (e.min_percentile != null)
    checks.push(student.percentile >= e.min_percentile);

  if (e.max_income != null)
    checks.push(student.family_income <= e.max_income);

  if (e.departments?.length)
    checks.push(e.departments.includes(student.department));

  if (e.gender)
    checks.push(student.gender === e.gender);

  if (checks.length === 0) return { passRatio: 1 };
  return { passRatio: checks.filter(Boolean).length / checks.length };
}

function determineStatus(student, scheme) {
  const now = new Date();

  const open =
    (!scheme.startDate || now >= scheme.startDate) &&
    (!scheme.lastDate || now <= scheme.lastDate);

  if (!open) return "ineligible";

  const nonDoc = checkNonDocEligibility(student, scheme);

  const requiredDocs = scheme.requiredDocuments || [];
  const uploadedDocs = student.uploaded_documents || [];

  const missingDocs = requiredDocs.filter(
  (d) =>
    !uploadedDocs
      .map(normalizeDocName)
      .includes(normalizeDocName(d))
);


  // 🔥 KEY FIX: donor asked documents but none uploaded
  if (requiredDocs.length > 0 && missingDocs.length > 0) {
    return "partially";
  }

  if (nonDoc.passRatio === 1) {
    return "eligible";
  }

  if (nonDoc.passRatio >= 0.6) {
    return "partially";
  }

  return "ineligible";
}

/* -------------------------
   Tabs
------------------------- */
function SchemeTabs({ activeTab, onChange }) {
  const tabs = [
    { id: "all", label: "All Schemes", icon: <FiList /> },
    { id: "eligible", label: "Eligible", icon: <FiCheckCircle /> },
    { id: "partially", label: "Partially Eligible", icon: <FiAlertCircle /> },
    { id: "recommended", label: "Recommended", icon: <FiStar /> },
  ];

  return (
    <aside className="vs-left">
      <div className="vs-left-head">
        <h3>Scheme Tabs</h3>
      </div>

      <div className="vs-tabs">
        {tabs.map((t) => (
          <button
            key={t.id}
            className={`vs-tab ${activeTab === t.id ? "active" : ""}`}
            onClick={() => onChange(t.id)}
          >
            <span className="tab-icon">{t.icon}</span>
            <span>{t.label}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}

/* -------------------------
   MAIN COMPONENT
------------------------- */
export default function AvailableSchemes() {
  const [schemes, setSchemes] = useState([]);
  const [student, setStudent] = useState(null);

  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [appliedSchemeIds, setAppliedSchemeIds] = useState([]);

  // Apply flow
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [fullProfile, setFullProfile] = useState(null);
  const [applying, setApplying] = useState(false);

  /* -------------------------
     FETCH PROFILE SUMMARY
  ------------------------- */
  useEffect(() => {
    async function fetchProfileSummary() {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(
          "http://localhost:5050/api/student/profile-summary",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        const data = await res.json();
        setStudent(data.student);
      } catch (err) {
        console.error(err);
      }
    }
    fetchProfileSummary();
  }, []);

  useEffect(() => {
  console.log("Uploaded docs updated:", student?.uploaded_documents);
}, [student]);


  /* -------------------------
     FETCH SCHEMES
  ------------------------- */
  useEffect(() => {
    async function fetchSchemes() {
      try {
        const res = await fetch("http://localhost:5050/api/schemes/available");
        const data = await res.json();
        setSchemes(data.schemes || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchSchemes();
  }, []);

  

  /* -------------------------
     FETCH APPLIED SCHEMES
  ------------------------- */
  useEffect(() => {
    async function fetchApplied() {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(
          "http://localhost:5050/api/applications/my",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        if (!res.ok) return;
        const data = await res.json();
        setAppliedSchemeIds(
          data.applications.map(
            (a) => a.schemeId?._id || a.schemeId
          )
        );
      } catch (err) {
        console.error(err);
      }
    }
    fetchApplied();
  }, []);

  function safeDate(value) {
    if (!value) return null;
    const d = new Date(value);
    return isNaN(d.getTime()) ? null : d;
  }

  function normalizeScheme(s) {
    return {
      ...s,
      amount: s.amount ?? s.scholarshipAmount ?? 0,
      startDate: safeDate(s.startDate || s.createdAt),
      lastDate: safeDate(s.lastDate || s.deadline),
      requiredDocuments: s.documents || [],
    };
  }

  const enriched = useMemo(() => {
    if (!student) return [];
    return schemes.map((raw) => {
      const s = normalizeScheme(raw);
      const missingDocs = (s.requiredDocuments || []).filter(
  (d) =>
    !student.uploaded_documents
      ?.map(normalizeDocName)
      .includes(normalizeDocName(d))
);

      return {
        ...s,
        status: determineStatus(student, s),
        missingDocs,
      };
    });
  }, [schemes, student]);

  const filtered = useMemo(() => {
    let list = enriched.filter((s) =>
      s.schemeName.toLowerCase().includes(search.toLowerCase())
    );

    if (activeTab === "eligible")
      return list.filter((s) => s.status === "eligible");

    if (activeTab === "partially")
      return list.filter((s) => s.status === "partially");

    if (activeTab === "recommended")
      return list.filter((s) => s.status !== "ineligible");

    return list;
  }, [enriched, activeTab, search]);

  if (loading || !student) {
    return <div className="vs-loading">Please fill in your profile details to view and apply for available
        schemes. Eligibility is calculated based on your profile information.</div>;
  }

  return (
    <div className="vs-schemes-root tidy">
      <SchemeTabs activeTab={activeTab} onChange={setActiveTab} />

      <main className="vs-main">
        <header className="vs-header">
          <h1 className="vs-title">Available Schemes</h1>
          <input
            className="vs-input"
            placeholder="Search schemes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </header>

        <section className="vs-card">
          <table className="vs-table">
            <thead>
              <tr>
                <th>Scheme</th>
                <th>Amount</th>
                <th>Last Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((s) => (
                <tr key={s._id}>
                  <td>{s.schemeName}</td>
                  <td>₹{s.amount}</td>
                  <td>
                    {s.lastDate
                      ? new Date(s.lastDate).toLocaleDateString()
                      : "No deadline"}
                  </td>

                  {/* ✅ STATUS + MISSING DOCS DISPLAY */}
                  <td className={`status ${s.status}`}>
                    {s.status}
                    
                  </td>

                  <td>
                    {appliedSchemeIds.includes(s._id) ? (
                      <span className="status-pill applied">Applied</span>
                    ) : s.status === "eligible" ? (
                      <button
                        className="vs-btn primary"
                        onClick={async () => {
                          const token = localStorage.getItem("token");
                          const res = await fetch(
                            "http://localhost:5050/api/student/profile",
                            {
                              headers: {
                                Authorization: `Bearer ${token}`,
                              },
                            }
                          );
                          const data = await res.json();
                          setFullProfile(data.profile);
                          setSelectedScheme(s);
                          setShowConfirm(true);
                        }}
                      >
                        Apply
                      </button>
                    ) : s.status === "partially" ? (
                      <button
                        className="vs-btn outline"
                        onClick={() =>
                          alert(
                            `Please upload:\n${s.missingDocs.join(", ")}`
                          )
                        }
                      >
                        partially
                      </button>
                    ) : (
                      "-"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* ================= APPLY CONFIRM MODAL ================= */}
        {showConfirm && fullProfile && (
          <div className="vs-modal-backdrop">
            <div className="vs-modal vs-modal-xl">
              <h2>Confirm Application</h2>

              <ApplyProfilePreview profile={fullProfile} />

              <div className="vs-modal-actions">
                <button
                  className="vs-btn outline"
                  onClick={() => setShowConfirm(false)}
                >
                  Cancel
                </button>

                <button
                  className="vs-btn primary"
                  disabled={applying}
                  onClick={async () => {
                    try {
                      setApplying(true);
                      const token = localStorage.getItem("token");
                      const res = await fetch(
                        "http://localhost:5050/api/applications/apply",
                        {
                          method: "POST",
                          headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`,
                          },
                          body: JSON.stringify({
                            schemeId: selectedScheme._id,
                          }),
                        }
                      );

                      const data = await res.json();
                      if (!res.ok) {
                        alert(data.message || "Already applied");
                        return;
                      }

                      setAppliedSchemeIds((prev) =>
                        prev.includes(selectedScheme._id)
                          ? prev
                          : [...prev, selectedScheme._id]
                      );

                      alert("Application submitted successfully");
                      setShowConfirm(false);
                    } catch {
                      alert("Apply failed");
                    } finally {
                      setApplying(false);
                    }
                  }}
                >
                  Confirm & Apply
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
