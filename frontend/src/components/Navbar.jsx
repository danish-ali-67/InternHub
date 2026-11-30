
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo">
          Intern<span>Hub</span>
        </div>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/internships">Internships</Link>

          {user ? (  // show when logged in
            <>   
              <span className="navbar-greeting">
                Hi, {user.name}
              </span>

              <button
                type="button"
                className="logout-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
            ) : (      // Show when logged out
            <>
              <Link to="/login">Login</Link>

              <Link to="/register" className="register-btn">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
