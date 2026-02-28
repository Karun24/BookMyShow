import React from "react";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  const menuItems = [
    { title: "Add Movie", path: "/admin/add-movie", icon: "🎬", color: "#e74c3c" },
    { title: "Add Theater", path: "/admin/add-theater", icon: "🏢", color: "#3498db" },
    { title: "Add Hall", path: "/admin/add-hall", icon: "🎭", color: "#9b59b6" },
    { title: "Add Show", path: "/admin/add-show", icon: "🕐", color: "#f39c12" },
    { title: "Manage Users", path: "/admin/users", icon: "👥", color: "#1abc9c" },
    { title: "View Movies", path: "/admin/movies", icon: "📽️", color: "#e67e22" },
  ];

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      <div className="admin-menu">
        {menuItems.map((item) => (
          <Link to={item.path} key={item.title} className="admin-card" style={{ backgroundColor: item.color }}>
            <span className="admin-icon">{item.icon}</span>
            <span className="admin-title">{item.title}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
