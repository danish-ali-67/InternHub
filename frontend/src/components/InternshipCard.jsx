import { Link } from "react-router-dom";

function InternshipCard({ internship }) {
  return (
    <div className="internship-card">

      <div className="company-logo">
        {internship.company.charAt(0)}
      </div>

      <div className="internship-info">

        <h3>{internship.title}</h3>

        <p className="company-name">
          {internship.company}
        </p>

        <div className="internship-meta">
          <span>📍 {internship.location}</span>
          <span>⏱️ {internship.duration}</span>
          <span>🛠️ {internship.skills?.slice(0, 3).join(", ") || "Skills not specified"}</span>
        </div>

        <div className="card-bottom">

          <span className="stipend">
            {internship.stipend > 0
              ? `₹${internship.stipend}/month`
              : "Unpaid"}
          </span>

          <Link
            to={`/internships/${internship._id}`}
            className="view-btn"
          >
            View Details
          </Link>

        </div>

      </div>

    </div>
  );
}

export default InternshipCard;