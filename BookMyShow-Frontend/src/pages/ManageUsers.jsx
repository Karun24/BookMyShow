import React, { useState, useEffect } from "react";
import axiosInstance from "../utils/axiosConfig";
import { Link } from "react-router-dom";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axiosInstance.get("/user/all")
      .then((res) => setUsers(res.data))
      .catch(console.error);
  }, []);

  return (
    <div className="admin-page">
      <h2>Manage Users</h2>
      <Link to="/admin/dashboard" className="back-link">← Back to Dashboard</Link>
      <div className="data-grid">
        {users.length === 0 ? <p>No users found</p> : users.map((user) => (
          <div key={user.id} className="data-card">
            <h3>{user.userName}</h3>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.phoneNumber}</p>
            <p><strong>City:</strong> {user.city}</p>
            <p><strong>User Type:</strong> {user.userType}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageUsers;
