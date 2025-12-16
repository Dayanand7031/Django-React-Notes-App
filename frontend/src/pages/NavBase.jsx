import { Outlet, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { ACCESS_TOKEN } from "../constants";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";

function NavBase() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
  
    useEffect(() => {
      const token = localStorage.getItem(ACCESS_TOKEN);
      if (token) {
        try {
          const decoded = jwtDecode(token);
          setUser(decoded.username || decoded.user || "User");
        } catch {
          setUser(null);
        }
      }
    }, []);
  
    const logout = () => {
      localStorage.clear();
      setUser(null);
      navigate("/login");
    };
  
    return (
      <div>
        {/* Navbar */}
        <nav style={styles.nav}>
          <h2 style={styles.logo}>NotesApp</h2>
  
          <div style={styles.links}>
            <Link to="/home" style={styles.link}>Home</Link>
  
            {!user ? (
              <>
                <Link to="/login" style={styles.link}>Login</Link>
                <Link to="/register" style={styles.link}>Register</Link>
              </>
            ) : (
              <>
                <span style={styles.username}>👤 {user}</span>
                <button onClick={logout} style={styles.logoutBtn}>
                  Logout
                </button>
              </>
            )}
          </div>
        </nav>
  
        {/* Page Content */}
        <div style={styles.content}>
          <Outlet />
        </div>
      </div>
    );
  }
  
  export default NavBase;

  const styles = {
    nav: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "15px 40px",
      backgroundColor: "#1f2937",
      color: "white"
    },
    logo: {
      margin: 0
    },
    links: {
      display: "flex",
      gap: "20px"
    },
    link: {
      color: "white",
      textDecoration: "none",
      fontSize: "16px"
    },
    content: {
      padding: "40px"
    }
  };