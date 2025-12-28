import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Auth.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function Signup() {
  const location = useLocation();
  const navigate = useNavigate();

  const queryParams = new URLSearchParams(location.search);
  const defaultRole = queryParams.get("role") || "student";

  const [role, setRole] = useState(defaultRole);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = async () => {
    setError("");

    try {
      const res = await fetch("http://localhost:5050/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.msg || "Signup failed");
        return;
      }

      // ✅ store JWT so protected routes work
      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      // optional user info
      localStorage.setItem(
        "user",
        JSON.stringify({
          name: data.user?.name || name,
          email: data.user?.email || email,
          role: data.role || role,
        })
      );

      alert("Signup successful!");

      if (role === "student") navigate("/student/dashboard");
      else if (role === "donor") navigate("/donor/dashboard");
    } catch (err) {
      setError("Server error");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">Create Account</h2>

        {/* ROLE TOGGLE */}
        <div className="role-toggle">
          <button
            className={role === "student" ? "active" : ""}
            onClick={() => setRole("student")}
          >
            Student
          </button>

          <button
            className={role === "donor" ? "active" : ""}
            onClick={() => setRole("donor")}
          >
            Donor
          </button>
        </div>

        <input
          type="text"
          placeholder="Full Name"
          className="auth-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="auth-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div style={{ position: "relative", width: "100%" }}>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="auth-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ paddingRight: "48px" }}
          />

          <span
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: "absolute",
              right: "16px",
              top: 0,
              bottom: 0,
              display: "flex",
              alignItems: "center",
              marginTop: "-15px",
              cursor: "pointer",
              color: "#2563eb",
              fontSize: "18px",
            }}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button className="auth-btn" onClick={handleSignup}>
          Sign Up
        </button>

        <p className="auth-footer">
          Already have an account? <Link to={`/login?role=${role}`}>Login</Link>
        </p>
      </div>
    </div>
  );
}
