import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchInternshipById } from "../services/api";

function InternshipDetails() {
  const { id } = useParams();

  const [internship, setInternship] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadInternship = async () => {
      try {
        const data = await fetchInternshipById(id);
        setInternship(data.internship);
      } catch (error) {
        setError(error.message || "Failed to load internship.");
      } finally {
        setLoading(false);
      }
    };

    loadInternship();
  }, [id]);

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

        <button className="apply-btn">
          Apply Now
        </button>

      </div>

    </div>
  );
}

export default InternshipDetails;