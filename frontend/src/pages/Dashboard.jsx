
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <p className="dashboard-tag">STUDENT DASHBOARD</p>

        <h1>
          Welcome back, {user?.name || "Student"}!
        </h1>

        <p>
          Your career journey starts here. Discover internships
          and take the next step toward your goals.
        </p>
      </div>

      <div className="dashboard-stats">
        <div className="dashboard-card">
          <h3>0</h3>
          <p>Applications</p>
        </div>

        <div className="dashboard-card">
          <h3>0</h3>
          <p>Saved Internships</p>
        </div>

        <div className="dashboard-card">
          <h3>{user?.role || "student"}</h3>
          <p>Account Type</p>
        </div>
      </div>

      <div className="dashboard-actions">
        <h2>Explore InternHub</h2>

        <p>
          Find opportunities that match your skills and interests.
        </p>

        <Link to="/internships" className="dashboard-btn">
          Explore Internships
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;
