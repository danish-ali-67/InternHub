import { Link, useParams } from "react-router-dom";

const internships = [
  {
    id: 1,
    title: "Frontend Developer Intern",
    company: "TechNova",
    location: "Remote",
    type: "Full Time",
    duration: "3 Months",
    stipend: "₹15,000/month",
    description:
      "Work with our development team to build modern and responsive web applications.",
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    id: 2,
    title: "Backend Developer Intern",
    company: "CodeCraft",
    location: "Bangalore",
    type: "Full Time",
    duration: "6 Months",
    stipend: "₹25,000/month",
    description:
      "Build APIs and work with databases to create scalable backend applications.",
    skills: ["Node.js", "Express", "MongoDB", "JavaScript"],
  },
  {
    id: 3,
    title: "React Developer Intern",
    company: "InnovateLabs",
    location: "Hyderabad",
    type: "Part Time",
    duration: "3 Months",
    stipend: "₹12,000/month",
    description:
      "Create interactive user interfaces using React and modern frontend tools.",
    skills: ["React", "JavaScript", "CSS"],
  },
  {
    id: 4,
    title: "UI/UX Design Intern",
    company: "DesignHub",
    location: "Remote",
    type: "Part Time",
    duration: "2 Months",
    stipend: "₹10,000/month",
    description:
      "Design beautiful and user-friendly experiences for modern web applications.",
    skills: ["Figma", "UI Design", "UX Research"],
  },
];

function InternshipDetails() {
  const { id } = useParams();

  const internship = internships.find(
    (item) => item.id === Number(id)
  );

  if (!internship) {
    return (
      <div className="page">
        <h1>Internship Not Found</h1>

        <Link to="/internships">
          Back to Internships
        </Link>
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
          <span>💼 {internship.type}</span>
          <span>⏱️ {internship.duration}</span>
          <span>💰 {internship.stipend}</span>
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