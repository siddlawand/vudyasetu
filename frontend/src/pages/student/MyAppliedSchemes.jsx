import { useEffect, useState } from "react";
import "./MyAppliedSchemes.css";
import { FiSearch, FiFilter, FiRefreshCcw } from "react-icons/fi";


export default function MyAppliedSchemes() {
  const [activeTab, setActiveTab] = useState("scrutiny");
  const [search, setSearch] = useState("");
  const [showFilter, setShowFilter] = useState(false);

  const [filters, setFilters] = useState({
    department: "",
    scheme: "",
  });

  const [modalContent, setModalContent] = useState(null);
  const openModal = (content) => setModalContent(content);
  const closeModal = () => setModalContent(null);

  /* ===============================
     🔥 IMPORTANT CHANGE START
  =============================== */

  const [scrutinyData, setScrutinyData] = useState([]);

  useEffect(() => {
    async function fetchAppliedSchemes() {
      try {
        const res = await fetch(
          "http://localhost:5050/api/applications/my",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        const data = await res.json();

        // Convert backend data to existing UI format
        const mapped = (data.applications || []).map((app) => ({
          id: app._id,
          department: app.schemeId?.department || "NA",
          scheme: app.schemeId?.schemeName || "NA",
        }));

        setScrutinyData(mapped);
      } catch (err) {
        console.error("Failed to fetch applied schemes", err);
      }
    }

    fetchAppliedSchemes();
  }, []);

  /* ===============================
     🔥 IMPORTANT CHANGE END
  =============================== */

  const approvedData = [
    {
      id: "2425SJS1004136744",
      department: "Social Justice and Special Assistance Department",
      scheme: "Government of India Post-Matric Scholarship",
      status: "Under DDO For Second Installment",
      lastUpdated: "12 Jan 2025",
      amount: "₹ 4,500",
    },
  ];

  const rejectedData = [
    {
      id: "2526RJ100492200",
      department: "SC Development Dept",
      scheme: "Post Matric Scholarship SC",
      reason: "Income certificate details did not match the eligibility criteria.",
    },
  ];

  const fundData = [
    {
      id: "2425FUN10023991",
      scheme: "Government of India Post-Matric Scholarship",
      installment: "1st Installment",
      amount: "₹ 13,880",
      date: "05 Jan 2025",
      status: "Transferred to Bank",
    },
  ];

  const applyCommonFilters = (list) =>
    list
      .filter((item) =>
        item.id.toLowerCase().includes(search.toLowerCase())
      )
      .filter((item) =>
        filters.department && item.department
          ? item.department === filters.department
          : true
      )
      .filter((item) =>
        filters.scheme && item.scheme
          ? item.scheme === filters.scheme
          : true
      );

  const handleRefresh = () => {
    setSearch("");
    setFilters({ department: "", scheme: "" });
    setShowFilter(false);
  };

  const cancelApplication = (id) => {
    const updated = scrutinyData.filter((item) => item.id !== id);
    setScrutinyData(updated);
  };

  /* ===============================
     🔻 UI BELOW IS UNCHANGED
  =============================== */

  return (
    <>
      <div className="page-header">
        <h2>My Applied Schemes</h2>
        <div className="page-header-underline"></div>
      </div>

      <div className="tabs-row">
        {["scrutiny", "approved", "rejected", "fund"].map((tab) => (
          <div
            key={tab}
            className={`tab-item ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab === "scrutiny" && "Under Scrutiny"}
            {tab === "approved" && "Approved"}
            {tab === "rejected" && "Rejected"}
            {tab === "fund" && "Fund Disbursed"}
          </div>
        ))}
      </div>

      <div className="content-box">
        {activeTab === "scrutiny" && (
          <div className="table-wrapper">
            <table className="scheme-table">
              <thead>
                <tr>
                  <th>Application ID</th>
                  <th>Department</th>
                  <th>Scheme</th>
                  <th>Cancel</th>
                </tr>
              </thead>
              <tbody>
                {scrutinyData.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="empty-msg">
                      No applications under scrutiny.
                    </td>
                  </tr>
                ) : (
                  scrutinyData.map((app) => (
                    <tr key={app.id}>
                      <td className="link">{app.id}</td>
                      <td>{app.department}</td>
                      <td>{app.scheme}</td>
                      <td>
                        <button
                          className="cancel-btn"
                          onClick={() => cancelApplication(app.id)}
                        >
                          Cancel
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
