// src/components/navbar/NavBar.jsx
//
// Simple shop navbar:
// - Logged out: Log in + Sign up
// - Logged in: Log out
// Shop links (Shop, Add product) get added later, as those pages are built.

import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

function NavBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>Nijey</Link>

      <div style={styles.links}>
        {user ? (
          <button onClick={handleLogout} style={styles.logoutButton}>
            Log out
          </button>
        ) : (
          <>
            <Link to="/login" style={styles.link}>Log in</Link>
            <Link to="/signup" style={styles.signupLink}>Sign up</Link>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 1.25rem",
    borderBottom: "1px solid #ECECEC",
    fontFamily: "Inter, sans-serif",
  },
  logo: {
    fontWeight: 700,
    fontSize: "1.1rem",
    color: "#111111",
    textDecoration: "none",
  },
  links: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
  },
  link: {
    color: "#111111",
    textDecoration: "none",
    fontSize: "0.9rem",
  },
  signupLink: {
    color: "#FFFFFF",
    backgroundColor: "#000000",
    padding: "0.5rem 1rem",
    borderRadius: "6px",
    textDecoration: "none",
    fontSize: "0.9rem",
  },
  logoutButton: {
    background: "none",
    border: "1px solid #ECECEC",
    borderRadius: "6px",
    padding: "0.5rem 1rem",
    fontSize: "0.9rem",
    cursor: "pointer",
    color: "#111111",
  },
};

export default NavBar;