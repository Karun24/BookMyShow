import { useNavigate, Link } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    navigate("/login");
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.brand}>
        <Link to="/home" style={styles.brandLink}>🎬 BookMyShow</Link>
      </div>
      <div style={styles.links}>
        <Link to="/admin/dashboard" style={styles.adminLink}>Admin Dashboard</Link>
        <button onClick={handleLogout} style={styles.logoutBtn}>
          Logout
        </button>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    backgroundColor: "#1f2937",
    color: "#fff",
  },
  brand: {
    fontSize: "20px",
    fontWeight: "bold",
  },
  brandLink: {
    color: "#fff",
    textDecoration: "none",
  },
  links: {
    display: "flex",
    gap: "15px",
    alignItems: "center",
  },
  adminLink: {
    color: "#fbbf24",
    textDecoration: "none",
    fontWeight: "bold",
  },
  logoutBtn: {
    padding: "8px 16px",
    backgroundColor: "#ef4444",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Navbar;
