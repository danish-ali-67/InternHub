import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  getMyInternships,
  closeInternship,
  updateInternship
} from "../services/api";

function RecruiterDashboard() {
  const navigate = useNavigate();
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [editingInternship, setEditingInternship] = useState(null);

  const [editForm, setEditForm] = useState({
    title: "",
    company: "",
    description: "",
    location: "",
    stipend: "",
    duration: "",
    skills: "",
    deadline: ""
  });

  // Close internship
  const handleClose = async (internshipId) => {
    try {
      const response = await closeInternship(internshipId);

      setInternships((previousInternships) =>
        previousInternships.map((internship) =>
          internship._id === internshipId
            ? { ...internship, status: "closed" }
            : internship
        )
      );

      alert(response.message);
    } catch (error) {
      alert(error.message || "Failed to close internship.");
    }
  };

  // Load selected internship into edit form
  const handleEditClick = (internship) => {
    setEditingInternship(internship);

    setEditForm({
      title: internship.title || "",
      company: internship.company || "",
      description: internship.description || "",
      location: internship.location || "",
      stipend: internship.stipend ?? "",
      duration: internship.duration || "",
      skills: internship.skills?.join(", ") || "",
      deadline: internship.deadline
        ? internship.deadline.split("T")[0]
        : ""
    });
  };

  // Handle changes in edit form
  const handleEditChange = (e) => {
    const { name, value } = e.target;

    setEditForm((previousForm) => ({
      ...previousForm,
      [name]: value
    }));
  };

  // Save updated internship
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const updatedData = {
        ...editForm,
        stipend: Number(editForm.stipend),
        skills: editForm.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean)
      };

      const response = await updateInternship(
        editingInternship._id,
        updatedData
      );

      setInternships((previousInternships) =>
        previousInternships.map((internship) =>
          internship._id === editingInternship._id
            ? response.internship
            : internship
        )
      );

      setEditingInternship(null);
      alert(response.message);
    } catch (error) {
      alert(error.message || "Failed to update internship.");
    }
  };

  // Fetch recruiter internships
  useEffect(() => {
    const fetchInternships = async () => {
      try {
        const data = await getMyInternships();
        setInternships(data.internships);
      } catch (error) {
        setError(error.message || "Failed to load internships.");
      } finally {
        setLoading(false);
      }
    };

    fetchInternships();
  }, []);

  const openInternships = internships.filter(
    (internship) => internship.status === "open"
  ).length;

  const closedInternships = internships.filter(
    (internship) => internship.status === "closed"
  ).length;

  return (
    <div className="recruiter-dashboard">

      {/* Welcome Section */}
      <section className="recruiter-hero">
        <div>
          <span className="recruiter-eyebrow">
            RECRUITER WORKSPACE
          </span>

          <h1>Manage your opportunities.</h1>

          <p>
            Create opportunities, manage your listings and find
            the right talent for your team.
          </p>
        </div>

        <div className="recruiter-hero-icon">💼</div>
      </section>
      <button
        onClick={() => navigate("/recruiter/applicants")}
      >
         Manage Applicants
      </button>

      {/* Statistics */}
      <section className="recruiter-stats">
        <div className="recruiter-stat-card">
          <span className="stat-icon">📋</span>
          <p>Total Internships</p>
          <h2>{internships.length}</h2>
        </div>

        <div className="recruiter-stat-card">
          <span className="stat-icon">🟢</span>
          <p>Active Listings</p>
          <h2>{openInternships}</h2>
        </div>

        <div className="recruiter-stat-card">
          <span className="stat-icon">📁</span>
          <p>Closed Listings</p>
          <h2>{closedInternships}</h2>
        </div>
      </section>

      {/* Edit Internship Form */}
      {editingInternship && (
        <section className="edit-internship-form">
          <h2>Edit Internship</h2>

          <form onSubmit={handleUpdate}>

            <div className="edit-form-group">
              <label>Internship Title</label>
              <input
                type="text"
                name="title"
                value={editForm.title}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="edit-form-group">
              <label>Company</label>
              <input
                type="text"
                name="company"
                value={editForm.company}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="edit-form-group">
              <label>Description</label>
              <textarea
                name="description"
                value={editForm.description}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="edit-form-group">
              <label>Location</label>
              <input
                type="text"
                name="location"
                value={editForm.location}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="edit-form-group">
              <label>Monthly Stipend (₹)</label>
              <input
                type="number"
                name="stipend"
                value={editForm.stipend}
                onChange={handleEditChange}
                min="0"
                required
              />
            </div>

            <div className="edit-form-group">
              <label>Duration</label>
              <input
                type="text"
                name="duration"
                value={editForm.duration}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="edit-form-group">
              <label>Skills (comma separated)</label>
              <input
                type="text"
                name="skills"
                value={editForm.skills}
                onChange={handleEditChange}
                placeholder="React, Node.js, MongoDB"
              />
            </div>

            <div className="edit-form-group">
              <label>Application Deadline</label>
              <input
                type="date"
                name="deadline"
                value={editForm.deadline}
                onChange={handleEditChange}
                required
              />
            </div>

            <button type="submit">
              Save Changes
            </button>

            <button
              type="button"
              onClick={() => setEditingInternship(null)}
            >
              Cancel
            </button>

          </form>
        </section>
      )}

      {/* Internship Listings */}
      <section className="recruiter-listings">

        <div className="recruiter-section-header">
          <div>
            <h2>Your Internships</h2>
            <p>
              Keep track of the opportunities you've posted.
            </p>
          </div>

          <span className="listing-count">
            {internships.length} Listings
          </span>
        </div>

        {loading ? (
          <p className="recruiter-message">
            Loading your internships...
          </p>
        ) : error ? (
          <p className="recruiter-error">{error}</p>
        ) : internships.length === 0 ? (
          <div className="recruiter-empty">
            <span>📭</span>
            <h3>No internships posted yet</h3>
            <p>Your posted opportunities will appear here.</p>
          </div>
        ) : (
          <div className="recruiter-internship-grid">

            {internships.map((internship) => (
              <article
                key={internship._id}
                className="recruiter-internship-card"
              >

                <div className="internship-card-top">
                  <div className="company-avatar">
                    {internship.company?.charAt(0).toUpperCase()}
                  </div>

                  <span
                    className={`internship-status ${internship.status}`}
                  >
                    {internship.status}
                  </span>
                </div>

                <h3>{internship.title}</h3>

                <p className="internship-company">
                  {internship.company}
                </p>

                <div className="internship-details">
                  <span>📍 {internship.location}</span>
                  <span>🕒 {internship.duration}</span>

                  <span>
                    💰{" "}
                    {internship.stipend > 0
                      ? `₹${internship.stipend}/month`
                      : "Unpaid"}
                  </span>
                </div>

                <div className="internship-card-footer">
                  <span>Internship Opportunity</span>

                  <div className="internship-card-actions">

                    <button
                      className="edit-internship-btn"
                      onClick={() => handleEditClick(internship)}
                    >
                      Edit Internship
                    </button>

                    {internship.status === "open" ? (
                      <button
                        className="close-internship-btn"
                        onClick={() => handleClose(internship._id)}
                      >
                        Close Internship
                      </button>
                    ) : (
                      <span className="closed-label">
                        Closed
                      </span>
                    )}

                  </div>
                </div>

              </article>
            ))}

          </div>
        )}

      </section>
    </div>
  );
}

export default RecruiterDashboard;
