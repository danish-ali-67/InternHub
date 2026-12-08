import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchInternshipById, applyToInternship, getMyApplications } from "../services/api";

function InternshipDetails() {
  const { id } = useParams();

   // Internship data states
  const [internship, setInternship] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  // Application states
  const [applying, setApplying] = useState(false);
  const [applicationMessage, setApplicationMessage] = useState("");
  const [applicationError, setApplicationError] = useState("");
  const [hasApplied, setHasApplied] = useState(false);

  useEffect(() => {
    const loadInternship = async () => {
      try {
        const data = await fetchInternshipById(id);
        setInternship(data.internship);
        // Check if the user has already applied to this internship
        const applicationData = await getMyApplications();

        const alreadyApplied = applicationData.applications.some(
          (app) => app.internship?._id === id
        );

        setHasApplied(alreadyApplied);
        setHasApplied(true);
      } catch {
        setHasApplied(false);
      } finally {
        setLoading(false);
      }
    };

    loadInternship();
  }, [id]);

  const handleApply = async () => {
  setApplying(true);
  setApplicationMessage("");
  setApplicationError("");

  try {
    const data = await applyToInternship(internship._id);

    setApplicationMessage(
      data.message || "Application submitted successfully!"
    );
  } catch (error) {
    setApplicationError(
      error.message || "Failed to submit application."
    );
  } finally {
    setApplying(false);
   }
  };

  if (loading) {
    return <div className="page"><h2>Loading internship...</h2></div>;
  }

  if (error || !internship) {
    return (
      <div className="page">
        <h1>{error || "Internship Not Found"}</h1>
        <Link to="/internships">Back to Internships</Link>
      </div>
    );
  }
  return (
    <div className="details-page">

      <Link to="/internships" className="back-link">
        ← Back to Internships
      </Link>

      <div className="details-card">

        <div className="details-header">

          <div className="company-logo">
            {internship.company.charAt(0)}
          </div>

          <div>
            <h1>{internship.title}</h1>

            <p className="company-name">
              {internship.company}
            </p>
          </div>

        </div>

        <div className="details-meta">
           <span>📍 {internship.location}</span>
           <span>⏱️ {internship.duration}</span>
            <span>
            💰 {internship.stipend > 0
              ? `₹${internship.stipend}/month`
              : "Unpaid"}
            </span>
           <span>
               📅 Deadline: {new Date(internship.deadline).toLocaleDateString("en-IN")}
           </span>
        </div>

        <hr />

        <section className="details-section">
          <h2>About this Internship</h2>

          <p>{internship.description}</p>
        </section>

        <section className="details-section">
          <h2>Required Skills</h2>

          <div className="skills">

            {internship.skills.map((skill) => (
              <span key={skill} className="skill">
                {skill}
              </span>
            ))}

          </div>
        </section>

        <button
          className="apply-btn"
          onClick={handleApply}
          disabled={applying || hasApplied}
        >
          {applying ? "Applying..." : hasApplied ? "Already Applied" : "Apply Now"}
        </button>

        {applicationMessage && (
          <p className="success-message">{applicationMessage}</p>
        )}

        {applicationError && (
          <p className="error-message">{applicationError}</p>
        )}

      </div>

    </div>
  );
}

export default InternshipDetails;