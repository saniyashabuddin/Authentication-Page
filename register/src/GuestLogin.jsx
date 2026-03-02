import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Register.css";

function GuestLogin() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  /* ================= SEND OTP ================= */
  const handleSendOTP = async () => {
    setMessage("");

    if (!name || !email) {
      return setMessage("All fields are required");
    }

    try {
      setLoading(true);

      await axios.post(
        "http://localhost:5000/api/auth/send-guest-otp",
        { email }
      );

      setOtpSent(true);
      setMessage("OTP sent successfully to your email");

    } catch (err) {
      setMessage(
        err.response?.data?.message || "Failed to send OTP"
      );
    } finally {
      setLoading(false);
    }
  };

  /* ================= VERIFY OTP ================= */
  const handleVerifyOTP = async () => {
    setMessage("");

    if (!otp) {
      return setMessage("Please enter OTP");
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/auth/verify-guest-otp",
        { email, otp }
      );

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role", "guest");

      navigate("/dashboard");

    } catch (err) {
      setMessage(
        err.response?.data?.message || "Invalid OTP"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-wrapper">
      <div className="register-card">
        <h2>Guest Login</h2>

        {!otpSent ? (
          <>
            <label>Name *</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <label>Email *</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button
              className="register-btn"
              onClick={handleSendOTP}
              disabled={loading}
            >
              {loading ? "Sending OTP..." : "Send OTP"}
            </button>
          </>
        ) : (
          <>
            <label>Enter OTP *</label>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />

            <button
              className="register-btn"
              onClick={handleVerifyOTP}
              disabled={loading}
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
          </>
        )}

        {message && (
          <div className="error-message">{message}</div>
        )}
      </div>
    </div>
  );
}

export default GuestLogin;