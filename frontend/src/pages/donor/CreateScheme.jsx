import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./CreateScheme.css";
import axios from "axios";

export default function CreateScheme() {
  const location = useLocation();
  const navigate = useNavigate();

  const incoming = location.state?.scheme ?? null;
  const incomingMode = location.state?.mode ?? null;

  // initial form state
  const [formData, setFormData] = useState({
    schemeName: "",
    incomeLimit: "",
    educationLevel: "",
    ageLimit: "",
    category: "",
    scholarshipAmount: "",
    gender: "",
    deadline: "",
    documents: [],
    documentsList: [
      "Aadhaar Card",
      "Income Certificate",
      "Caste Certificate",
      "Bank Passbook",
      "Ration Card",
    ],
    newDoc: "",
    description: "",
    extraConditions: "",
    categoryList: ["General", "OBC", "SC", "ST", "Minority"],
    newCategory: "",
  });

  const [editingId, setEditingId] = useState(null);

  /* =============================
     PREFILL WHEN EDITING
     ============================= */
  useEffect(() => {
    if (!incoming || incomingMode !== "edit") return;

    setEditingId(incoming._id);

    setFormData((prev) => ({
      ...prev,
      schemeName: incoming.schemeName ?? prev.schemeName,
      scholarshipAmount: incoming.scholarshipAmount ?? prev.scholarshipAmount,
      description: incoming.description ?? prev.description,
      incomeLimit: incoming.incomeLimit ?? prev.incomeLimit,
      educationLevel: incoming.educationLevel ?? prev.educationLevel,
      ageLimit: incoming.ageLimit ?? prev.ageLimit,
      category: incoming.category ?? prev.category,
      gender: incoming.gender ?? prev.gender,
      deadline: incoming.deadline
        ? incoming.deadline.split("T")[0]
        : prev.deadline,
      documents: incoming.documents ?? prev.documents,
      extraConditions: incoming.extraConditions ?? prev.extraConditions,
    }));
  }, [incoming, incomingMode]);

  /* =============================
     HANDLERS
     ============================= */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  const handleAddCategory = () => {
    const newCat = formData.newCategory.trim();
    if (!newCat) return alert("Enter a valid category!");
    if (formData.categoryList.some((c) => c.toLowerCase() === newCat.toLowerCase())) {
      return alert(`"${newCat}" already exists!`);
    }
    setFormData((p) => ({
      ...p,
      categoryList: [...p.categoryList, newCat],
      newCategory: "",
    }));
  };

  /* =============================
     CREATE / UPDATE
     ============================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      schemeName: formData.schemeName,
      description: formData.description,
      scholarshipAmount: Number(formData.scholarshipAmount) || 0,
      incomeLimit: formData.incomeLimit,
      educationLevel: formData.educationLevel,
      ageLimit: formData.ageLimit,
      category: formData.category,
      gender: formData.gender,
      deadline: formData.deadline,
      documents: formData.documents,
      extraConditions: formData.extraConditions,
    };

    try {
      const token = localStorage.getItem("token");

      if (editingId) {
        await axios.put(
          `http://localhost:5050/api/schemes/${editingId}`,
          payload,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        alert("Scheme updated successfully");
      } else {
        await axios.post(
          "http://localhost:5050/api/schemes",
          payload,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        alert("Scheme created successfully");
      }

      navigate("/donor/my-schemes/active");
    } catch {
      alert("Operation failed");
    }
  };

  /* =============================
     SAVE DRAFT
     ============================= */
  const handleSaveDraft = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5050/api/schemes/draft",
        {
          schemeName: formData.schemeName,
          description: formData.description,
          scholarshipAmount: Number(formData.scholarshipAmount) || 0,
          incomeLimit: formData.incomeLimit,
          educationLevel: formData.educationLevel,
          ageLimit: formData.ageLimit,
          category: formData.category,
          gender: formData.gender,
          deadline: formData.deadline,
          documents: formData.documents,
          extraConditions: formData.extraConditions,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Draft saved");
      navigate("/donor/my-schemes/draft");
    } catch {
      alert("Draft save failed");
    }
  };

  /* =============================
     JSX
     ============================= */
  return (
    <div className="scheme-form-page">
      <h2 className="scheme-title">
        {editingId ? "Edit Scheme" : "Create Scholarship Scheme"}
      </h2>

      <div className="scheme-form-container">
        <form onSubmit={handleSubmit}>
          <div>
            <label>Scheme Name</label>
            <input type="text" name="schemeName" value={formData.schemeName} onChange={handleChange} />
          </div>

          <div>
            <label>Income Eligibility (Max Annual Income)</label>
            <input type="number" name="incomeLimit" value={formData.incomeLimit} onChange={handleChange} />
          </div>

          <div>
            <label>Education Level</label>
            <select name="educationLevel" value={formData.educationLevel} onChange={handleChange}>
              <option value="">Select</option>
              <option>High School</option>
              <option>Undergraduate</option>
              <option>Postgraduate</option>
              <option>Any</option>
            </select>
          </div>

          <div>
            <label>Age Limit</label>
            <input type="number" name="ageLimit" value={formData.ageLimit} onChange={handleChange} />
          </div>

          <div>
            <label>Category</label>
            <div className="category-input-box">
              <select name="category" value={formData.category} onChange={handleChange}>
                <option value="">Select</option>
                {formData.categoryList.map((cat, i) => (
                  <option key={i} value={cat}>{cat}</option>
                ))}
              </select>

              <div className="add-preferred-row">
                <input
                  type="text"
                  placeholder="Add preferred category..."
                  value={formData.newCategory}
                  onChange={(e) => setFormData({ ...formData, newCategory: e.target.value })}
                />
                <button type="button" onClick={handleAddCategory}>+ Add</button>
              </div>
            </div>
          </div>

          <div>
            <label>Scholarship Amount (₹)</label>
            <input type="number" name="scholarshipAmount" value={formData.scholarshipAmount} onChange={handleChange} />
          </div>

          <div>
            <label>Gender Preference</label>
            <select name="gender" value={formData.gender} onChange={handleChange}>
              <option value="">No Preference</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label>Application Deadline</label>
            <input type="date" name="deadline" value={formData.deadline} onChange={handleChange} />
          </div>

          {/* ✅ REQUIRED DOCUMENTS (FIXED POSITION) */}
          <div className="full-row">
            <label>Required Documents</label>

            <div className="doc-box">
              {formData.documentsList.map((doc, i) => (
                <label key={i} className="doc-item">
                  <input
                    type="checkbox"
                    checked={formData.documents.includes(doc)}
                    onChange={(e) => {
                      const updatedDocs = e.target.checked
                        ? [...formData.documents, doc]
                        : formData.documents.filter((d) => d !== doc);

                      setFormData((p) => ({ ...p, documents: updatedDocs }));
                    }}
                  />
                  <span>{doc}</span>
                </label>
              ))}

              <div className="add-doc-row">
                <input
                  type="text"
                  placeholder="Add extra document..."
                  value={formData.newDoc}
                  onChange={(e) => setFormData((p) => ({ ...p, newDoc: e.target.value }))}
                />

                <button
                  type="button"
                  onClick={() => {
                    if (!formData.newDoc.trim()) return;
                    setFormData((p) => ({
                      ...p,
                      documentsList: [...p.documentsList, p.newDoc.trim()],
                      newDoc: "",
                    }));
                  }}
                >
                  + Add
                </button>
              </div>
            </div>
          </div>

          <div className="full-row">
            <label>Description</label>
            <textarea name="description" rows="3" value={formData.description} onChange={handleChange} />
          </div>

          <div className="full-row">
            <label>Additional Conditions</label>
            <textarea name="extraConditions" rows="3" value={formData.extraConditions} onChange={handleChange} />
          </div>

          <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
            <button type="button" className="submit-btn" onClick={handleSaveDraft}>
              Save Draft
            </button>

            <button type="submit" className="submit-btn" style={{ background: "#0a64bc", color: "#fff" }}>
              {editingId ? "Save & Back" : "Create Scheme"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
