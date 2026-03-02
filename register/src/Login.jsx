import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Register.css";

function Login() {
  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  /* ================= REMEMBER USER ONLY ================= */
  useEffect(() => {
    const rememberedUser = localStorage.getItem("rememberedUser");
    if (rememberedUser) {
      setIdentifier(rememberedUser);
      setRememberMe(true);
    }
  }, []);

  /* ================= HANDLE LOGIN ================= */
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!identifier || !password) {
      return setError("All fields are required");
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        { identifier, password }
      );

      const { token, role, isVerified } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("role", role);
      localStorage.setItem("isVerified", String(isVerified));

      if (rememberMe) {
        localStorage.setItem("rememberedUser", identifier);
      } else {
        localStorage.removeItem("rememberedUser");
      }

      /* ================= REDIRECTION LOGIC ================= */

      if (role === "admin") {
        navigate("/admin-dashboard");
      } 
      else if (role === "service_provider") {
        if (isVerified) {
          navigate("/verified-dashboard");
        } else {
          navigate("/pending-dashboard");
        }
      } 
      else {
        navigate("/dashboard");
      }

    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-wrapper">
      <div className="register-card">
        <h2>LOGIN</h2>

        <form onSubmit={handleLogin} autoComplete="off">

          <label>Email or Username *</label>
          <input
            type="text"
            placeholder="Enter Email or Username"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            required
          />

          <label>Password *</label>

          <div className="password-wrapper">
            <input
              type={showPass ? "text" : "password"}
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span
              className="eye-icon"
              onClick={() => setShowPass(!showPass)}
            >
              👁
            </span>
          </div>

          <div className="remember-container">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={() => setRememberMe(!rememberMe)}
            />
            <label>Remember Me</label>
          </div>

          <button
            type="submit"
            className="register-btn"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        {error && <div className="error-message">{error}</div>}

        <p style={{ textAlign: "center", marginTop: "12px" }}>
          <Link to="/forgot-password">Forgot Password?</Link>
        </p>

        <p className="login-link">
          Don’t have an account? <Link to="/register">Register here</Link>
        </p>

        <hr style={{ margin: "20px 0" }} />

        <button
          type="button"
          className="register-btn"
          onClick={() => navigate("/guest-login")}
        >
          Login as Guest
        </button>

      </div>
    </div>
  );
}

export default Login;