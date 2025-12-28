import { useLocation, useNavigate } from "react-router-dom";

export default function ViewForm() {
  const location = useLocation();
  const navigate = useNavigate();

  const app = location.state;

  const blue = "rgb(0,95,153)";

  if (!app) {
    return (
      <div style={{ padding: "20px" }}>
        <h3>No Application Data Found</h3>
        <button onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  const labelStyle = {
    fontWeight: 700,
    color: "#2b4355",
    marginBottom: "6px",
    marginTop: "12px",
  };

  const valueStyle = {
    background: "#f7f9fc",
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #e7eaef",
    marginBottom: "6px",
    fontSize: "15px",
  };

  const sectionTitle = {
    color: blue,
    fontSize: "20px",
    fontWeight: 700,
    marginTop: "20px",
    marginBottom: "10px",
  };

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        overflowY: "auto",
        paddingRight: "6px",
      }}
    >
      <style>{`
        div::-webkit-scrollbar { width: 0; }
        div { scrollbar-width: none; }

        /* 🔵 VIEW DOCUMENT LINK */
        .view-doc {
          color: #4495e7ff; /* Light blue */
          font-weight: 500;
          cursor: pointer;
          text-decoration: none;
          transition: 0.2s ease;
        }

        .view-doc:hover {
          color: #0404b9ff; /* Dark blue */
          text-decoration: underline;
        }

        /* BUTTONS */
        .btn-container {
          margin-top: 30px;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          width: 100%;
        }

        .btn-approve,
        .btn-reject,
        .btn-back {
          padding: 10px 16px;
          font-size: 16px;
          font-weight: 600;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          width: 120px;
          transition: 0.25s ease;
        }

        /* Normal colors */
        .btn-approve { background: #28a745; color: white; }
        .btn-reject { background: #dc3545; color: white; }
        .btn-back   { background: ${blue}; color: white; }

        .btn-right-group {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 10px;
        }

        /* DESKTOP HOVER EFFECTS */
        @media (min-width: 769px) {
          .btn-approve:hover {
            background: #1e7e34; /* darker green */
            transform: translateY(-3px);
            box-shadow: 0 6px 14px rgba(0,0,0,0.18);
          }
          .btn-reject:hover {
            background: #b52a37; /* darker red */
            transform: translateY(-3px);
            box-shadow: 0 6px 14px rgba(0,0,0,0.18);
          }
          .btn-back:hover {
            background: #004280; /* darker blue */
            transform: translateY(-3px);
            box-shadow: 0 6px 14px rgba(0,0,0,0.18);
          }
        }

        /* MOBILE LAYOUT */
        @media (max-width: 768px) {
          .btn-approve,
          .btn-reject,
          .btn-back {
            font-size: 14px !important;
            width: 110px !important;
            padding: 10px 1px !important;
          }
        }
      `}</style>

      {/* TITLE */}
      <h2 style={{ fontSize: "30px", fontWeight: 700, color: "#003d67", marginLeft: "20px",marginBottom: "4px", }}>
        Application Details
      </h2>

      <div
        style={{
          width: "290px",
          height: "3px",
          background: "#0163a8",
          borderRadius: "6px",
          marginBottom: "20px",
          marginLeft: "20px",
        }}
      />

      {/* FORM CARD */}
      <div
        style={{
          background: "white",
          padding: "28px",
          borderRadius: "14px",
          boxShadow: "0 4px 14px rgba(0,0,0,0.1)",
          marginBottom: "30px",
        }}
      >
        <h3 style={{ color: blue, marginBottom: "10px", fontSize: "20px" }}>
          Application ID: {app.id}
        </h3>

        <div style={labelStyle}>Scheme Applied</div>
        <div style={valueStyle}>{app.schemeName}</div>

        {/* PERSONAL */}
        <h3 style={sectionTitle}>Personal Information</h3>

        <div style={labelStyle}>Full Name</div>
        <div style={valueStyle}>{app.studentName}</div>

        <div style={labelStyle}>Date of Birth</div>
        <div style={valueStyle}>14 July 2004</div>

        <div style={labelStyle}>Gender</div>
        <div style={valueStyle}>Female</div>

        <div style={labelStyle}>Mobile Number</div>
        <div style={valueStyle}>9876543210</div>

        <div style={labelStyle}>Email</div>
        <div style={valueStyle}>student@example.com</div>

        <div style={labelStyle}>Aadhaar Number</div>
        <div style={valueStyle}>XXXX-XXXX-2345</div>

        <div style={labelStyle}>Caste Category</div>
        <div style={valueStyle}>OBC</div>

        <div style={labelStyle}>Caste Certificate Number</div>
        <div style={valueStyle}>CC-2023-98432</div>

        {/* ADDRESS */}
        <h3 style={sectionTitle}>Address Details</h3>

        <div style={labelStyle}>Full Address</div>
        <div style={valueStyle}>Kurla West, Mumbai</div>

        <div style={labelStyle}>City</div>
        <div style={valueStyle}>Mumbai</div>

        <div style={labelStyle}>District</div>
        <div style={valueStyle}>Mumbai Suburban</div>

        <div style={labelStyle}>State</div>
        <div style={valueStyle}>Maharashtra</div>

        <div style={labelStyle}>PIN Code</div>
        <div style={valueStyle}>400070</div>

        {/* ACADEMIC */}
        <h3 style={sectionTitle}>Academic Information</h3>

        <div style={labelStyle}>Education Level</div>
        <div style={valueStyle}>Undergraduate</div>

        <div style={labelStyle}>Course Name</div>
        <div style={valueStyle}>B.Sc Computer Science</div>

        <div style={labelStyle}>Year of Study</div>
        <div style={valueStyle}>2nd Year</div>

        <div style={labelStyle}>Institute Name</div>
        <div style={valueStyle}>Vidya Bhavan College</div>

        <div style={labelStyle}>Previous Year Percentage</div>
        <div style={valueStyle}>82%</div>

        {/* FAMILY */}
        <h3 style={sectionTitle}>Family & Financial Information</h3>

        <div style={labelStyle}>Father’s Name</div>
        <div style={valueStyle}>Ramesh Patel</div>

        <div style={labelStyle}>Mother’s Name</div>
        <div style={valueStyle}>Kiran Patel</div>

        <div style={labelStyle}>Parent Occupation</div>
        <div style={valueStyle}>Daily Wage Worker</div>

        <div style={labelStyle}>Annual Income</div>
        <div style={valueStyle}>₹ 1,20,000</div>

        {/* BANK */}
        <h3 style={sectionTitle}>Bank Details</h3>

        <div style={labelStyle}>Account Holder Name</div>
        <div style={valueStyle}>{app.studentName}</div>

        <div style={labelStyle}>Bank Name</div>
        <div style={valueStyle}>State Bank of India</div>

        <div style={labelStyle}>Account Number</div>
        <div style={valueStyle}>XXXXXX4583</div>

        {/* DOCUMENTS */}
        <h3 style={sectionTitle}>Uploaded Documents</h3>

        <div
          style={{
            background: "#f7f9fc",
            padding: "18px",
            borderRadius: "10px",
            border: "1px solid #e7eaef",
          }}
        >
          {[
            "Aadhaar Card",
            "Income Certificate",
            "Caste Certificate",
            "Previous Year Marksheet",
            "Bonafide Certificate",
            "Bank Passbook",
          ].map((doc, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "10px",
                fontSize: "15px",
                color: "#333",
              }}
            >
              <span>• {doc}</span>
              <span className="view-doc">View</span>
            </div>
          ))}
        </div>

        {/* STATEMENT */}
        <h3 style={sectionTitle}>Student’s Statement</h3>
        <div style={valueStyle}>
          I need this scholarship because my family cannot afford my college fees.
        </div>

        {/* BUTTONS */}
        <div className="btn-container">
          <button className="btn-approve">Approve</button>

          <div className="btn-right-group">
            <button className="btn-reject">Reject</button>
            <button className="btn-back" onClick={() => navigate(-1)}>
              Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
