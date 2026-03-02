import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    id: "",
    username: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    role: "user",
    companyName: "",
    serviceCategory: "",
    verificationType: "",
    experience: "",
    expertise: ""
  });

  const [verificationDocument, setVerificationDocument] = useState(null);
  const [error, setError] = useState("");
  const [passwordFocus, setPasswordFocus] = useState(false);

  /* ================= PASSWORD VALIDATION ================= */

  const passwordRules = {
    length: form.password.length >= 8,
    uppercase: /[A-Z]/.test(form.password),
    lowercase: /[a-z]/.test(form.password),
    number: /[0-9]/.test(form.password),
    special: /[!@#$%^&*]/.test(form.password)
  };

  const isPasswordValid = Object.values(passwordRules).every(Boolean);

  /* ================= MOBILE VALIDATION ================= */

  const mobileRegex = /^[1-9][0-9]{9}$/; 
  // Explanation:
  // [1-9] → first digit cannot be 0
  // [0-9]{9} → next 9 digits must be numbers
  // total = 10 digits

  const isMobileValid = mobileRegex.test(form.mobile);

  /* ================= HANDLE CHANGE ================= */

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Restrict mobile to numbers only while typing
    if (name === "mobile") {
      if (!/^\d*$/.test(value)) return; // allow only digits
      if (value.length > 10) return; // limit to 10 digits
    }

    setForm({ ...form, [name]: value });
  };

  /* ================= FILE VALIDATION ================= */

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (file.type !== "application/pdf") {
      setError("Only PDF files are allowed");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("File size must be less than 2MB");
      return;
    }

    setError("");
    setVerificationDocument(file);
  };

  /* ================= SUBMIT ================= */

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!isMobileValid) {
      return setError("Mobile number must be exactly 10 digits and cannot start with 0");
    }

    if (!isPasswordValid) {
      return setError("Password does not meet requirements");
    }

    if (form.password !== form.confirmPassword) {
      return setError("Passwords do not match");
    }

    try {
      const formData = new FormData();

      Object.keys(form).forEach((key) => {
        formData.append(key, form[key]);
      });

      if (form.role === "service_provider" && verificationDocument) {
        formData.append("verificationDocument", verificationDocument);
      }

      await axios.post(
        "http://localhost:5000/api/auth/register",
        formData
      );

      alert("Registered Successfully");
      navigate("/");

    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="register-wrapper">
      <div className="register-card">
        <h2>CREATE ACCOUNT</h2>

        <form onSubmit={handleSubmit}>

          <input
            name="id"
            placeholder="ID (Optional)"
            onChange={handleChange}
          />

          <input
            name="username"
            placeholder="Username"
            required
            onChange={handleChange}
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            required
            onChange={handleChange}
          />

          <input
            name="mobile"
            placeholder="Mobile Number"
            value={form.mobile}
            required
            onChange={handleChange}
          />

          <select name="role" required onChange={handleChange}>
            <option value="user">User</option>
            <option value="student">Student</option>
            <option value="admin">Admin</option>
            <option value="service_provider">Service Provider</option>
          </select>

          {form.role === "service_provider" && (
            <>
              <input
                name="companyName"
                placeholder="Company Name"
                required
                onChange={handleChange}
              />

              <select
                name="serviceCategory"
                required
                onChange={handleChange}
              >
                <option value="">Select Service Category</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Education">Education</option>
                <option value="IT Services">IT Services</option>
                <option value="Construction">Construction</option>
              </select>

              <select
                name="verificationType"
                onChange={handleChange}
              >
                <option value="">Select Verification Document</option>
                <option value="Aadhaar">Aadhaar Card</option>
                <option value="License">License Certificate</option>
                <option value="Other">Other Government Document</option>
              </select>

              <label>Upload Verification Document (PDF)</label>
              <input
                type="file"
                accept="application/pdf"
                onChange={handleFileChange}
              />

              <input
                name="experience"
                type="number"
                placeholder="Years of Experience (Optional)"
                onChange={handleChange}
              />

              <input
                name="expertise"
                placeholder="Area of Expertise (Optional)"
                onChange={handleChange}
              />
            </>
          )}

          {/* PASSWORD */}
          <input
            name="password"
            type="password"
            placeholder="Password"
            required
            onFocus={() => setPasswordFocus(true)}
            onChange={handleChange}
          />

          {passwordFocus && (
            <div style={{ fontSize: "12px", marginBottom: "10px" }}>
              <div style={{ color: passwordRules.length ? "green" : "red" }}>
                • Minimum 8 characters
              </div>
              <div style={{ color: passwordRules.uppercase ? "green" : "red" }}>
                • At least 1 uppercase letter
              </div>
              <div style={{ color: passwordRules.lowercase ? "green" : "red" }}>
                • At least 1 lowercase letter
              </div>
              <div style={{ color: passwordRules.number ? "green" : "red" }}>
                • At least 1 number
              </div>
              <div style={{ color: passwordRules.special ? "green" : "red" }}>
                • At least 1 special character (!@#$%^&*)
              </div>
            </div>
          )}

          <input
            name="confirmPassword"
            type="password"
            placeholder="Confirm Password"
            required
            onChange={handleChange}
          />

          <button className="register-btn" type="submit">
            SIGN UP
          </button>
        </form>

        {error && <div className="error-message">{error}</div>}

        <p className="login-link">
          Already registered? <Link to="/">Login here</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;