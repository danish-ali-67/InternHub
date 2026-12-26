

import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const getLinkClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

  const handleLogout = () => {
    setMenuOpen(false);
    logout();
    navigate("/login");
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const userInitial = user?.name?.trim()?.charAt(0).toUpperCase() || "U";

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Brand Logo */}
        <Link to="/" className="logo">
          Intern<span>Hub</span>
        </Link>

        {/* Navigation Links */}
        <div className="nav-links">
          <NavLink to="/" className={getLinkClass}>
            Home
          </NavLink>

          <NavLink to="/internships" className={getLinkClass}>
            Internships
          </NavLink>

          {user ? (
            <>
              {user.role === "student" && (
                <NavLink to="/dashboard" className={getLinkClass}>
                  Dashboard
                </NavLink>
              )}

              {user.role === "recruiter" && (
                <>
                  <NavLink
                    to="/recruiter/dashboard"
                    className={getLinkClass}
                  >
                    Dashboard
                  </NavLink>

                  <NavLink
                    to="/recruiter/applicants"
                    className={getLinkClass}
                  >
                    Applicants
                  </NavLink>
                </>
              )}

              {/* Profile Dropdown */}
              <div className="navbar-profile" ref={menuRef}>
                <button
                  type="button"
                  className="profile-avatar"
                  onClick={() => setMenuOpen(!menuOpen)}
                  aria-label="Open profile menu"
                  aria-expanded={menuOpen}
                >
                  {userInitial}
                </button>

                {menuOpen && (
                  <div className="profile-dropdown">
                    <div className="profile-dropdown-header">
                      <strong>{user.name}</strong>
                      <span>{user.role}</span>
                    </div>

                    {user.role === "student" && (
                      <Link
                        to="/profile"
                        className="dropdown-item"
                        onClick={() => setMenuOpen(false)}
                      >
                        My Profile
                      </Link>
                    )}

                    <button
                      type="button"
                      className="dropdown-item logout-item"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <NavLink to="/login" className={getLinkClass}>
                Login
              </NavLink>

              <Link to="/register" className="register-btn">
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
