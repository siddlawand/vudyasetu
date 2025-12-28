import { useNavigate } from "react-router-dom";
import "./PendingApplications.css";

export default function PendingApplications() {
  const navigate = useNavigate();

  const blue = "rgb(0,95,153)";

  const applications = [
    { id: "APP2025-001", studentName: "Priya Patel", schemeName: "Girl Child Scholarship", status: "Pending" },
    { id: "APP2025-002", studentName: "Akash Kumar", schemeName: "Merit Scholarship", status: "Pending" },
    { id: "APP2025-003", studentName: "Riya Sharma", schemeName: "Post-Matric Scholarship", status: "Pending" },
    { id: "APP2025-004", studentName: "Mohit Verma", schemeName: "Social Assistance Fund", status: "Pending" },
    { id: "APP2025-005", studentName: "Anjali Singh", schemeName: "Higher Education Support Scheme", status: "Pending" },
    { id: "APP2025-006", studentName: "Rahul Desai", schemeName: "Minority Scholarship", status: "Pending" },
    { id: "APP2025-007", studentName: "Sneha Joshi", schemeName: "Special Assistance Scheme", status: "Pending" },
    { id: "APP2025-008", studentName: "Arjun Mehta", schemeName: "Economically Backward Class Scheme", status: "Pending" },
  ];

  return (
    <div className="pa-wrapper">
      <h2 className="pa-title">Pending Applications</h2>

      <div className="pa-title-underline" />

      <div className="pa-card">
        <div className="pa-scroll-area">
          <table className="pa-table">
            <thead>
              <tr>
                <th>Application ID</th>
                <th>Student Name</th>
                <th>Scheme Name</th>
                <th>Status</th>
                <th>View Form</th>
              </tr>
            </thead>

            <tbody>
              {applications.map((app, index) => (
                <tr
                  key={index}
                  className={index % 2 === 0 ? "pa-row-even" : "pa-row-odd"}
                >
                  <td>
                    <span className="pa-blue">{app.id}</span>
                  </td>

                  <td>{app.studentName}</td>
                  <td>{app.schemeName}</td>

                  <td className="pa-status">{app.status}</td>

                  <td>
                    <span
                      className="view-link"
                      onClick={() =>
                        navigate(`/donor/applications/view/${app.id}`, {
                          state: app,
                        })
                      }
                    >
                      View
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
