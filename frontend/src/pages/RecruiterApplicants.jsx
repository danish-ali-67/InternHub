import { useEffect, useState } from "react";
import {
  getRecruiterApplicants,
  updateApplicationStatus
} from "../services/api";

function RecruiterApplicants() {
  const [applications, setApplications] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [internshipFilter, setInternshipFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        const data = await getRecruiterApplicants();
        setApplications(data.applications);
      } catch (error) {
        setError(error.message || "Failed to load applicants.");
      } finally {
        setLoading(false);
      }
    };

    fetchApplicants();
  }, []);

  const handleStatusChange = async (applicationId, status) => {
    try {
      const response = await updateApplicationStatus(
        applicationId,
        status
      );

      setApplications((previousApplications) =>
        previousApplications.map((application) =>
          application._id === applicationId
            ? { ...application, status }
            : application
        )
      );

      alert(response.message || "Application status updated.");
    } catch (error) {
      alert(error.message || "Failed to update application status.");
    }
  };

  const pending = applications.filter(
    (app) => app.status === "pending"
  ).length;

  const shortlisted = applications.filter(
    (app) => app.status === "shortlisted"
  ).length;

  const accepted = applications.filter(
    (app) => app.status === "accepted"
  ).length;

  const rejected = applications.filter(
    (app) => app.status === "rejected"
  ).length;

  const uniqueInternships = [
  ...new Map(
    applications
      .filter((app) => app.internship?._id)
      .map((app) => [app.internship._id, app.internship])
  ).values()
];
  // ADD filteredApplications
  const filteredApplications = applications.filter((application) => {
   const name = application.student?.name || "";
   const email = application.student?.email || "";
   const internshipId = application.internship?._id;

    const matchesSearch =
      name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || application.status === statusFilter;

    const matchesInternship =
      internshipFilter === "all" || String(internshipId) === String(internshipFilter);

      
    return matchesSearch && matchesStatus && matchesInternship;
 });

  
  return (
    <div className="recruiter-applicants">

      <div className="applicants-header">
        <div>
          <span className="applicants-eyebrow">
            RECRUITER WORKSPACE
          </span>
          <h1>Manage Applicants</h1>
          <p>
            Review applications and find the right candidates
            for your internships.
          </p>
        </div>
      </div>

      <div className="applicant-stats">
        <div className="applicant-stat-card">
          <span>Total Applications</span>
          <h2>{applications.length}</h2>
        </div>

        <div className="applicant-stat-card">
          <span>Pending Review</span>
          <h2>{pending}</h2>
        </div>

        <div className="applicant-stat-card">
          <span>Shortlisted</span>
          <h2>{shortlisted}</h2>
        </div>

        <div className="applicant-stat-card">
          <span>Accepted</span>
          <h2>{accepted}</h2>
        </div>

        <div className="applicant-stat-card">
          <span>Rejected</span>
          <h2>{rejected}</h2>
        </div>
      </div>

      <div className="applicants-section-header">
        <div>
          <h2>All Applications</h2>
          <p>Review and manage student applications.</p>
        </div>

        <input
          type="text"
          placeholder="Search by student name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="applicant-search"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="applicant-filter"
        >
          <option value="all">All Applications</option>
          <option value="pending">Pending</option>
          <option value="shortlisted">Shortlisted</option>
          <option value="rejected">Rejected</option>
          <option value="accepted">Accepted</option>
        </select>

        <select
          value={internshipFilter}
          onChange={(e) => setInternshipFilter(e.target.value)}
          className="applicant-filter"
        >
          <option value="all">All Internships</option>

          {uniqueInternships.map((internship) => (
            <option key={internship._id} value={internship._id}>
              {internship.title}
            </option>
          ))}
        </select>

        <span className="applicant-count">
          {filteredApplications.length} Applications
        </span>
      </div>

      {loading && (
        <div className="applicants-message">
          Loading applications...
        </div>
      )}

      {error && (
        <div className="applicants-error">
          {error}
        </div>
      )}

      {!loading && !error && applications.length === 0 && (
        <div className="applicants-empty">
          <h3>No applications yet</h3>
          <p>
            Applications from students will appear here
            when they apply to your internships.
          </p>
        </div>
      )}

      {!loading && !error && applications.length > 0 && (
        <>
          <div className="applicants-list">

            {filteredApplications.map((application) => (
              <div className="applicant-card" key={application._id}>

                <div className="applicant-card-top">
                  <div className="applicant-avatar">
                    {application.student?.name?.charAt(0).toUpperCase() || "S"}
                  </div>

                  <div className="applicant-info">
                    <h3>{application.student?.name || "Student"}</h3>
                    <p>{application.student?.email}</p>
                  </div>

                  <span className={`applicant-status ${application.status}`}>
                    {application.status}
                  </span>
                </div>

                <div className="applicant-internship-info">
                  <span>APPLIED FOR</span>
                  <h4>
                    {application.internship?.title || "Internship"}
                  </h4>
                  <p>
                    {application.internship?.company || "Company"}
                  </p>
                </div>
                <p className="applicant-applied-date">
                  Applied on:{" "}
                       {new Date(application.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric"
                  })}
                </p>

                <div className="applicant-card-bottom">

                  <div className="applicant-actions">

                    <button
                      className="shortlist-btn"
                      disabled={application.status === "shortlisted"}
                      onClick={() =>
                        handleStatusChange(application._id, "shortlisted")
                      }
                    >
                      Shortlist
                    </button>

                    <button
                      className="reject-btn"
                      disabled={application.status === "rejected"}
                      onClick={() =>
                        handleStatusChange(application._id, "rejected")
                      }
                    >
                      Reject
                    </button>

                    <button
                      className="accept-btn"
                      disabled={application.status === "accepted"}
                      onClick={() =>
                        handleStatusChange(application._id, "accepted")
                      }
                    >
                      Accept
                    </button>

                  </div>
                </div>

              </div>
            ))}

          </div>

          {filteredApplications.length === 0 && (
            <div className="applicants-empty">
              <h3>No matching applicants found</h3>
              <p>Try changing your search or filters.</p>
            </div>
          )}
        </>
      )}

    </div>
  );
}


export default RecruiterApplicants;