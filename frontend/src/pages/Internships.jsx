import { useEffect, useState } from "react";
import InternshipCard from "../components/InternshipCard";
import { fetchInternships } from "../services/api";

function Internships() {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
   const loadInternships = async () => {
    try {
      const data = await fetchInternships();

      setInternships(data.internships);
    } catch (error) {
      setError(error.message || "Failed to load internships.");
    } finally {
      setLoading(false);
    }
   };

  loadInternships();
 }, []);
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

       {loading ? (
        <p>Loading internships...</p>
       ) : error ? (
        <p>{error}</p>
       ) : internships.length === 0 ? (
        <p>No internships available right now.</p>
       ) : (
         internships.map((internship) => (
          <InternshipCard
           key={internship._id}
           internship={internship}
          />
        ))
       )}

      </section>

    </div>
  );
}

export default Internships;