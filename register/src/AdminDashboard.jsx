import { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {
  const [providers, setProviders] = useState([]);

  // Fetch pending providers
  const fetchPendingProviders = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/auth/pending-providers"
    );
    setProviders(res.data);
  };

  useEffect(() => {
    fetchPendingProviders();
  }, []);

  // Approve user
  const approveUser = async (id) => {
    await axios.put(
      `http://localhost:5000/api/auth/verify-user/${id}`
    );

    alert("User Verified Successfully!");
    fetchPendingProviders();
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Pending Service Providers</h2>

      {providers.length === 0 && <p>No Pending Users</p>}

      {providers.map((user) => (
        <div
          key={user._id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "10px"
          }}
        >
          <p><b>Company:</b> {user.companyName}</p>
          <p><b>Category:</b> {user.serviceCategory}</p>
          <p><b>Email:</b> {user.email}</p>

          <button
            onClick={() => approveUser(user._id)}
            style={{
              padding: "8px 15px",
              background: "green",
              color: "white",
              border: "none",
              cursor: "pointer"
            }}
          >
            Approve
          </button>
        </div>
      ))}
    </div>
  );
}

export default AdminDashboard;