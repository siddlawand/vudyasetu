import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./ActiveSchemes.css";

export default function ActiveSchemes() {
  const navigate = useNavigate();
  const [activeSchemes, setActiveSchemes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch ACTIVE schemes from backend
  useEffect(() => {
    fetchActiveSchemes();
  }, []);

  const fetchActiveSchemes = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5050/api/schemes/my?status=active",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setActiveSchemes(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Error fetching active schemes:", error);
      setActiveSchemes([]);
    } finally {
      setLoading(false);
    }
  };

  // Navigate to edit scheme
  const goToCreate = (scheme) => {
    navigate("/donor/create-scheme", {
      state: {
        scheme,
        mode: "edit",
      },
    });
  };

  return (
    <div className="active-page">
      <h2 className="active-title">Active Schemes</h2>
      <div className="active-underline"></div>

      <div className="schemes-list">
        {!loading && activeSchemes.length === 0 && (
          <div style={{ textAlign: "center", marginTop: 40, opacity: 0.6 }}>
            No active schemes yet.
          </div>
        )}

        {activeSchemes.map((s) => (
          <div key={s._id} className="scheme-card">
            <div className="scheme-icon">
              {s.schemeName?.charAt(0)}
            </div>

            <div className="scheme-info">
              <h3>{s.schemeName}</h3>
              <p>{s.description}</p>

              <div className="scheme-stats">
                <span className="students">
                  {s.students ?? 0} Students
                </span>

                <span className="amount">
                  ₹{Number(s.scholarshipAmount ?? 0).toLocaleString()}
                </span>
              </div>
            </div>

            <div
              className="status-badge active-badge"
              onClick={() => goToCreate(s)}
            >
              ACTIVE
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
