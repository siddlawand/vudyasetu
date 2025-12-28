import { useState, useEffect, useRef } from "react";
import axios from "axios";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiMapPin,
  FiCalendar,
  FiEdit2,
  FiX,
} from "react-icons/fi";
import "./Profile.css";

function ModalInput({ label, name, value, onChange, type = "text" }) {
  return (
    <div className="modal-field">
      <label>{label}</label>
      <input type={type} name={name} value={value ?? ""} onChange={onChange} />
    </div>
  );
}

export default function Profile() {
  const fetchedOnce = useRef(false);

  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    city: "",
    state: "",
    country: "",
    occupation: "",
    organization: "",
    helped: 0,
    aadhaar: "",
    pan: "",
    documents: [],
  });

  // ====================== FETCH PROFILE ======================
  useEffect(() => {
    if (fetchedOnce.current) return;
    fetchedOnce.current = true;

    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const res = await axios.get("http://localhost:5050/api/donor/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.data) {
          setProfile((prev) => ({
            ...prev,
            ...res.data,
            dob: res.data.dob ? res.data.dob.split("T")[0] : "",
          }));
        }
      } catch (err) {
        console.error("Profile fetch failed", err);
      }
    };

    fetchProfile();
  }, []);

  // ====================== LOCAL STATE HANDLERS ======================
  const [profilePic, setProfilePic] = useState(null);

  const handleProfilePicUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setProfilePic(URL.createObjectURL(file));
  };

  const [media, setMedia] = useState([]);

  const handleMediaUpload = (e) => {
    const files = [...e.target.files];
    const items = files.map((f) => ({
      url: URL.createObjectURL(f),
      type: f.type.includes("video") ? "video" : "image",
    }));
    setMedia((prev) => [...prev, ...items]);
  };

  const handleInlineChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  // ====================== SAVE PROFILE ======================
  const handleInlineSave = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Not logged in");
        return;
      }

      const res = await axios.post(
        "http://localhost:5050/api/donor/profile",
        {
          fullName: profile.fullName,
          phone: profile.phone,
          dob: profile.dob,
          gender: profile.gender,
          occupation: profile.occupation,
          city: profile.city,
          state: profile.state,
          country: profile.country,
          organization: profile.organization,
          location: `${profile.city}, ${profile.state}, ${profile.country}`,
          aadhaar: profile.aadhaar,
          pan: profile.pan,
          documents: profile.documents,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (res.data) {
        setProfile((prev) => ({
          ...prev,
          ...res.data,
          dob: res.data.dob ? res.data.dob.split("T")[0] : "",
        }));
      }

      alert("✅ Profile saved successfully");
    } catch (err) {
      console.error("Profile save failed", err);
      alert("Failed to save profile");
    }
  };

  // ====================== MODALS ======================
  const [editSection, setEditSection] = useState(null);
  const [modalForm, setModalForm] = useState(null);

  const openModal = (sec) => {
    setModalForm({ ...profile });
    setEditSection(sec);
  };

  const closeModal = () => setEditSection(null);

  const handleModalChange = (e) => {
    const { name, value } = e.target;
    setModalForm((prev) => ({ ...prev, [name]: value }));
  };

  const addDocument = () => {
    setModalForm((prev) => ({
      ...prev,
      documents: [...prev.documents, { name: "", number: "", owner: "" }],
    }));
  };

  const removeDocument = (i) => {
    setModalForm((prev) => ({
      ...prev,
      documents: prev.documents.filter((_, idx) => idx !== i),
    }));
  };

  const updateDocField = (i, field, value) => {
    const docs = [...modalForm.documents];
    docs[i][field] = value;
    setModalForm((prev) => ({ ...prev, documents: docs }));
  };

  // inside Profile component

  const handleModalSave = async () => {
    if (!modalForm.organization.trim())
      modalForm.organization = "Self / Independent";

    // 1) push modal data into main profile state
    setProfile(modalForm);
    closeModal();

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Not logged in");
        return;
      }

      // 2) save to backend using the same payload as handleInlineSave
      const res = await axios.post(
        "http://localhost:5050/api/donor/profile",
        {
          fullName: modalForm.fullName,
          phone: modalForm.phone,
          dob: modalForm.dob,
          gender: modalForm.gender,
          occupation: modalForm.occupation,
          city: modalForm.city,
          state: modalForm.state,
          country: modalForm.country,
          organization: modalForm.organization,
          location: `${modalForm.city}, ${modalForm.state}, ${modalForm.country}`,
          aadhaar: modalForm.aadhaar,
          pan: modalForm.pan,
          documents: modalForm.documents,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (res.data) {
        setProfile((prev) => ({
          ...prev,
          ...res.data,
          dob: res.data.dob ? res.data.dob.split("T")[0] : "",
        }));
      }

      alert("Section saved successfully!");
    } catch (err) {
      console.error("Modal save failed", err);
      alert("Failed to save section");
    }
  };

  // ====================== JSX ======================
  return (
    <div className="profile-page">
      <h2 className="scheme-title">My Profile</h2>

      <div className="profile-container">
        <div className="profile-top-grid">
          {/* LEFT PROFILE CARD */}
          <div className="profile-summary-card profile-card">
            <div className="profile-avatar">
              {profilePic ? (
                <img src={profilePic} alt="Profile" />
              ) : (
                <span style={{ fontSize: 40, fontWeight: 700 }}>
                  {profile.fullName?.charAt(0) || "?"}
                </span>
              )}
            </div>

            <label className="upload-btn">
              Change Photo
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={handleProfilePicUpload}
              />
            </label>

            <h3 className="profile-name">{profile.fullName}</h3>
            <p className="profile-tagline">
              Donor • {profile.organization || "Self / Independent"}
            </p>

            <div className="profile-summary-row">
              <FiMail /> {profile.email}
            </div>
            <div className="profile-summary-row">
              <FiPhone /> {profile.phone}
            </div>
            <div className="profile-summary-row">
              <FiMapPin /> {profile.city}, {profile.state}, {profile.country}
            </div>

            <div className="help-box">🎉 Helped {profile.helped} Students</div>
          </div>

          {/* QUICK EDIT */}
          <form
            className="profile-quick-edit profile-card"
            onSubmit={handleInlineSave}
          >
            <div className="profile-section-header">
              <h2>Quick Edit</h2>
            </div>

            <div className="profile-grid-2">
              <div>
                <label>Full Name</label>
                <div className="input-with-icon">
                  <FiUser />
                  <input
                    name="fullName"
                    value={profile.fullName}
                    onChange={handleInlineChange}
                  />
                </div>
              </div>
              <div>
                <label>Email</label>
                <div className="input-with-icon">
                  <FiMail />
                  <input type="email" value={profile.email} disabled />
                </div>
              </div>
              <div>
                <label>Phone</label>
                <div className="input-with-icon">
                  <FiPhone />
                  <input
                    name="phone"
                    value={profile.phone}
                    onChange={handleInlineChange}
                  />
                </div>
              </div>
              <div>
                <label>Date of Birth</label>
                <div className="input-with-icon">
                  <FiCalendar />
                  <input
                    type="date"
                    name="dob"
                    value={profile.dob}
                    max={new Date().toISOString().split("T")[0]}
                    onChange={handleInlineChange}
                  />
                </div>
              </div>
            </div>

            <div className="quick-edit-footer">
              <button type="submit" className="profile-save-btn">
                Save Changes
              </button>
            </div>
          </form>
        </div>

        {/* BOTTOM SECTIONS */}
        <div className="profile-bottom-grid">
          {/* PERSONAL */}
          <section className="profile-card">
            <div className="profile-card-header">
              <h3>Personal Details</h3>
              <button
                onClick={() => openModal("personal")}
                className="profile-icon-btn"
              >
                <FiEdit2 /> Edit
              </button>
            </div>
            <div className="profile-details-grid">
              <p>
                <b>Full Name:</b> {profile.fullName}
              </p>
              <p>
                <b>Gender:</b> {profile.gender}
              </p>
              <p>
                <b>DOB:</b> {profile.dob}
              </p>
              <p>
                <b>Occupation:</b> {profile.occupation}
              </p>
            </div>
          </section>

          {/* CONTACT */}
          <section className="profile-card">
            <div className="profile-card-header">
              <h3>Contact Details</h3>
              <button
                onClick={() => openModal("contact")}
                className="profile-icon-btn"
              >
                <FiEdit2 /> Edit
              </button>
            </div>
            <div className="profile-details-grid">
              <p>
                <b>Email:</b> {profile.email}
              </p>
              <p>
                <b>Phone:</b> {profile.phone}
              </p>
              <p>
                <b>City:</b> {profile.city}
              </p>
              <p>
                <b>State/ Country:</b> {profile.state}, {profile.country}
              </p>
            </div>
          </section>

          {/* DOCUMENTS */}
          <section className="profile-card">
            <div className="profile-card-header">
              <h3>Identity Documents</h3>
              <button
                onClick={() => openModal("documents")}
                className="profile-icon-btn"
              >
                <FiEdit2 /> Edit
              </button>
            </div>

            <table
              className="doc-table"
              style={{ width: "100%", marginTop: 10 }}
            >
              <thead>
                <tr>
                  <th>Document</th>
                  <th>Number / ID</th>
                  <th>Owner / Holder</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Aadhaar</td>
                  <td>{profile.aadhaar}</td>
                  <td>{profile.fullName}</td>
                </tr>
                <tr>
                  <td>PAN</td>
                  <td>{profile.pan}</td>
                  <td>{profile.fullName}</td>
                </tr>
                {profile.documents.map((d, i) => (
                  <tr key={i}>
                    <td>{d.name}</td>
                    <td>{d.number}</td>
                    <td>{d.owner || "SELF"}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <p style={{ marginTop: 12 }}>
              <b>Organization:</b>{" "}
              {profile.organization || "Self / Independent"}
            </p>
          </section>
        </div>
      </div>

      {/* DOCUMENT MODAL */}
      {editSection === "documents" && modalForm && (
        <div className="modal-backdrop">
          <div className="modal-box">
            <div className="modal-header">
              <h3>Edit Documents</h3>
              <button onClick={closeModal}>
                <FiX />
              </button>
            </div>

            <div className="modal-body">
              <ModalInput
                label="Aadhaar"
                name="aadhaar"
                value={modalForm.aadhaar}
                onChange={handleModalChange}
              />
              <ModalInput
                label="PAN"
                name="pan"
                value={modalForm.pan}
                onChange={handleModalChange}
              />
              <ModalInput
                label="Organization"
                name="organization"
                value={modalForm.organization}
                onChange={handleModalChange}
              />

              <h4 style={{ marginTop: 10 }}>Additional Documents</h4>
              {modalForm.documents.map((doc, i) => (
                <div className="document-row" key={i}>
                  <input
                    placeholder="Document Name"
                    value={doc.name}
                    onChange={(e) => updateDocField(i, "name", e.target.value)}
                  />
                  <input
                    placeholder="Number / ID"
                    value={doc.number}
                    onChange={(e) =>
                      updateDocField(i, "number", e.target.value)
                    }
                  />
                  <input
                    placeholder="Owner / Name on Doc"
                    value={doc.owner}
                    onChange={(e) => updateDocField(i, "owner", e.target.value)}
                  />
                  <span
                    className="document-remove-btn"
                    onClick={() => removeDocument(i)}
                  >
                    Remove
                  </span>
                </div>
              ))}

              <button className="add-doc-btn" onClick={addDocument}>
                + Add Document
              </button>
            </div>

            <button className="save-modal-btn" onClick={handleModalSave}>
              Save
            </button>
          </div>
        </div>
      )}

      {/* PERSONAL MODAL */}
      {editSection === "personal" && modalForm && (
        <div className="modal-backdrop">
          <div className="modal-box">
            <div className="modal-header">
              <h3>Edit Personal Details</h3>
              <button onClick={closeModal}>
                <FiX />
              </button>
            </div>

            <div className="modal-body modal-grid-2">
              <ModalInput
                label="Full Name"
                name="fullName"
                value={modalForm.fullName}
                onChange={handleModalChange}
              />
              <ModalInput
                label="Gender"
                name="gender"
                value={modalForm.gender}
                onChange={handleModalChange}
              />
              <ModalInput
                label="DOB"
                name="dob"
                value={modalForm.dob}
                onChange={handleModalChange}
              />
              <ModalInput
                label="Occupation"
                name="occupation"
                value={modalForm.occupation}
                onChange={handleModalChange}
              />
            </div>

            <button className="save-modal-btn" onClick={handleModalSave}>
              Save
            </button>
          </div>
        </div>
      )}

      {/* CONTACT MODAL */}
      {editSection === "contact" && modalForm && (
        <div className="modal-backdrop">
          <div className="modal-box">
            <div className="modal-header">
              <h3>Edit Contact Details</h3>
              <button onClick={closeModal}>
                <FiX />
              </button>
            </div>

            <div className="modal-body modal-grid-2">
              <ModalInput
                label="Email"
                name="email"
                value={modalForm.email}
                onChange={handleModalChange}
              />
              <ModalInput
                label="Phone"
                name="phone"
                value={modalForm.phone}
                onChange={handleModalChange}
              />
              <ModalInput
                label="City"
                name="city"
                value={modalForm.city}
                onChange={handleModalChange}
              />
              <ModalInput
                label="State"
                name="state"
                value={modalForm.state}
                onChange={handleModalChange}
              />
              <ModalInput
                label="Country"
                name="country"
                value={modalForm.country}
                onChange={handleModalChange}
              />
            </div>

            <button className="save-modal-btn" onClick={handleModalSave}>
              Save
            </button>
          </div>
        </div>
      )}

      {/* MEDIA SECTION */}
      <div className="media-section">
        <div className="media-header">
          <h3>Helping Activity • Photos / Videos</h3>
          <label className="media-btn">
            + Upload Media
            <input
              type="file"
              hidden
              multiple
              accept="image/*,video/*"
              onChange={handleMediaUpload}
            />
          </label>
        </div>

        <div className="media-grid">
          {media.length === 0 && <p>No Content Uploaded</p>}
          {media.map((m, i) =>
            m.type === "image" ? (
              <img key={i} src={m.url} className="media-box" />
            ) : (
              <video key={i} src={m.url} className="media-box" controls />
            )
          )}
        </div>
      </div>
    </div>
  );
}
