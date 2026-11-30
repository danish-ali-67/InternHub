import InternshipCard from "../components/InternshipCard";

const internships = [
  {
    id: 1,
    title: "Frontend Developer Intern",
    company: "TechNova",
    location: "Remote",
    type: "Full Time",
    duration: "3 Months",
    stipend: "₹15,000/month",
  },
  {
    id: 2,
    title: "Backend Developer Intern",
    company: "CodeCraft",
    location: "Bangalore",
    type: "Full Time",
    duration: "6 Months",
    stipend: "₹25,000/month",
  },
  {
    id: 3,
    title: "React Developer Intern",
    company: "InnovateLabs",
    location: "Hyderabad",
    type: "Part Time",
    duration: "3 Months",
    stipend: "₹12,000/month",
  },
  {
    id: 4,
    title: "UI/UX Design Intern",
    company: "DesignHub",
    location: "Remote",
    type: "Part Time",
    duration: "2 Months",
    stipend: "₹10,000/month",
  },
];

function Internships() {
  return (
    <div className="internships-page">

      <section className="internships-header">
        <h1>Find Your Next Internship</h1>

        <p>
          Explore opportunities and kickstart your career.
        </p>
      </section>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search internships..."
        />

        <button>
          Search
        </button>
      </div>

      <section className="internship-list">

        {internships.map((internship) => (    // most imp
          <InternshipCard
            key={internship.id}
            internship={internship}
          />
        ))}

      </section>

    </div>
  );
}

export default Internships;