import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/adminLogin.css";
import API from "../config/api";
import { useAdminAuth } from "../context/AdminAuthContext";
import { usePageMeta } from "../utils/usePageMeta";
import { FiMail, FiLock, FiLogIn, FiEye, FiEyeOff } from "react-icons/fi";

export default function AdminLogin() {
  const { adminLogin } = useAdminAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  usePageMeta({
    title: "Admin Sign In | Editiv Agency",
    noIndex: true,
  });

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post(`${API}/admin/login`, {
        email,
        password,
      });

      adminLogin(res.data.token);
      navigate("/admin/dashboard", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="al-wrapper">
      <div className="al-orb al-orb-1" />
      <div className="al-orb al-orb-2" />

      <div className="al-card">
        <div className="al-brand">
          <img src="/Editiv.png" alt="Editiv Agency" className="al-logo" />
          <p className="al-brand-label">Admin Portal</p>
        </div>

        <h2 className="al-title">Welcome back</h2>
        <p className="al-subtitle">Sign in to manage your workspace</p>

        {error && (
          <div className="al-error">
            <span>⚠ {error}</span>
          </div>
        )}

        <form className="al-form" onSubmit={handleLogin}>
          <div className="al-field">
            <FiMail className="al-field-icon" />
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <div className="al-field">
            <FiLock className="al-field-icon" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
            <button
              type="button"
              className="al-eye-btn"
              onClick={() => setShowPassword((v) => !v)}
              tabIndex={-1}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>

          <button type="submit" className="al-btn" disabled={loading}>
            {loading ? (
              <span className="al-spinner" />
            ) : (
              <>
                <FiLogIn /> Sign In
              </>
            )}
          </button>
        </form>

        <p className="al-footer">Editiv Agency © {new Date().getFullYear()}</p>
      </div>
    </div>
  );
}
