import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./Register";
import Login from "./Login";
import ForgotPassword from "./ForgotPassword";
import ResetPassword from "./ResetPassword";
import Dashboard from "./Dashboard";
import GuestLogin from "./GuestLogin";
import AdminDashboard from "./AdminDashboard";
import VerifiedDashboard from "./VerifiedDashboard";
import PendingDashboard from "./PendingDashboard";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/guest-login" element={<GuestLogin />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/verified-dashboard" element={<VerifiedDashboard />} />
        <Route path="/pending-dashboard" element={<PendingDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;