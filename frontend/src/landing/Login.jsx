import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Auth.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import CaptchaBox from "./CaptchaBox";

export default function Login() {
  const location = useLocation();
  const navigate = useNavigate();

  const queryParams = new URLSearchParams(location.search);
  const defaultRole = queryParams.get("role") || "student";

  const [role, setRole] = useState(defaultRole);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [captchaText, setCaptchaText] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");

const handleLogin = async () => {
  setError("");

  // ✅ FRONTEND CAPTCHA CHECK (Required Captcha)
  if (!captchaText.trim()) {
    setError("Required Captcha.");
    return;
  }

  try {
    const res = await fetch("http://localhost:5050/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        password,
        role,
        captchaText,
        captchaToken,
      }),
    });

    const data = await res.json();
    console.log("LOGIN RESPONSE:", data);

    // ❌ BACKEND CAPTCHA ERROR
    if (!res.ok) {
      setError(data.msg || "Login failed");
      return;
    }

    // ✅ SUCCESS
    localStorage.setItem("token", data.token);
    localStorage.setItem("role", data.role);
    localStorage.setItem("user", JSON.stringify(data.user));

    if (role === "student") navigate("/student/dashboard");
    else if (role === "donor") navigate("/donor/dashboard");
    else navigate("/admin/dashboard");
  } catch (err) {
    setError("Server error");
  }
};

  return (
    <div className="auth-page">
      <div className="auth-card auth-split">
  <div className="auth-left">
        <h2 className="auth-title">Login</h2>

        {/* SELECT ROLE */}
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
          <button
            className={role === "admin" ? "active" : ""}
            onClick={() => setRole("admin")}
          >
            Admin
          </button>
        </div>

        {/* INPUTS */}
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

{/* CAPTCHA */}
<CaptchaBox
  captchaText={captchaText}
  setCaptchaText={setCaptchaText}
  setCaptchaToken={setCaptchaToken}
/>

        {/* ERROR */}
        {error && <p style={{ color: "red" }}>{error}</p>}

        {/* BUTTON */}
        <button className="auth-btn" onClick={handleLogin}>
          Login
        </button>

        <p className="auth-footer">
          Don’t have an account?{" "}
          <Link to={`/signup?role=${role}`}>Create Account</Link>
        </p>
            </div>

      <div className="auth-right">
        <div className="auth-illustration"></div>
      </div>
    </div>
  </div>
  );
}
