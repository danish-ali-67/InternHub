import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getMyApplications } from "../services/api";
// import { getMyProfile } from "../services/api";

function Dashboard() {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const data = await getMyApplications();
        setApplications(data.applications);
      } catch (error) {
        setError(error.message || "Failed to load applications.");
      } finally {
        // You can set a loading state to false here if you have one
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

//   useEffect(() => {
//   const testProfile = async () => {
//     try {
//       const data = await getMyProfile();
//       console.log("Profile API:", data);
//     } catch (error) {
//       console.log("Profile API error:", error);
//     }
//   };

//   testProfile();
// }, []);
// add status counts here
const pendingCount = applications.filter(
    (app) => app.status === "pending"
).length;

const shortlistedCount = applications.filter(
    (app) => app.status === "shortlisted"
).length;

const rejectedCount = applications.filter(
    (app) => app.status === "rejected"
).length;

const acceptedCount = applications.filter(
    (app) => app.status === "accepted"
).length;

  return (
    <div className="dashboard">
      <div className="dashboard-hero">
        <span className="dashboard-tag">STUDENT DASHBOARD</span>
        <span className="dashboard-hero-icon">🎓</span>
      

        <h1>
          Welcome back, {user?.name || "Student"}! 👋
        </h1>

        <h2>Your next opportunity starts here.</h2>
        <p>
         Discover exciting internships, track your applications,
         and take another step toward your dream career.
        </p>

        <Link to="/internships" className="hero-explore-btn">
           Explore Internships →
        </Link>
      </div>

      <div className="dashboard-stats">
        <div className="dashboard-card">
          <h3>{loading ? "Loading..." : applications.length}</h3>
          <p>Applications</p>
        </div>

        <div className="dashboard-card">
          <h3>{loading ? "..." : pendingCount}</h3>
          <p>Pending Applications</p>
        </div>

        <div className="dashboard-card">
          <h3>{loading ? "..." : shortlistedCount}</h3>
          <p>Shortlisted</p>
        </div>

        <div className="dashboard-card">
          <h3>{loading ? "..." : rejectedCount}</h3>
          <p>Rejected</p>
        </div>

        <div className="dashboard-card">
          <h3>{loading ? "..." : acceptedCount}</h3>
          <p>Accepted</p>
        </div>

        <div className="dashboard-card">
          <h3>{user?.role || "student"}</h3>
          <p>Account Type</p>
        </div>
      </div>

      <div className="application-history">
        <h2>My Applications</h2>

        {loading ? (
           <p>Loading applications...</p>
        ) : error ? (
           <p>{error}</p>
        ) : applications.length === 0 ? (
            <div className="empty-applications">
              <h3>No applications yet!</h3>

              <p>
                  You haven't applied to any internships.
                  Start exploring opportunities and take your first step.
              </p>

              <Link to="/internships" className="dashboard-btn">
                  Explore Internships
              </Link>
            </div>
        ) : (
           applications.map((app) => (
               <div className="application-card" key={app._id}>

       <div className="application-card-header">
       <h3>{app.internship?.title}</h3>

       <span className={`status-badge ${app.status}`}>
        {app.status}
      </span>
     </div>

     <p className="application-company">
        🏢 {app.internship?.company}
    </p>

     <div className="application-details">
        <p>📍 {app.internship?.location}</p>
        <p>
  💰     {app.internship?.stipend > 0
          ? `₹${app.internship.stipend}/month`
           : "Unpaid"}
        </p>
        <p>
          📅 Applied: {new Date(app.createdAt).toLocaleDateString("en-IN")}
        </p>
    </div>

    <Link
      to={`/internships/${app.internship?._id}`}
      className="dashboard-btn"
    >
      View Internship →
    </Link>

   </div>
            ))
         )}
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
