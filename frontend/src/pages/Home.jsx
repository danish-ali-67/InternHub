function Home() {
  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">

          <p className="hero-tag">
            🚀 Start your career journey
          </p>

          <h1>
            Find Your <span>Dream Internship</span>
          </h1>

          <p className="hero-description">
            Discover internships from top companies and gain
            real-world experience to build your career.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Explore Internships
            </button>

            <button className="secondary-btn">
              I'm a Recruiter
            </button>
          </div>

        </div>
      </section>


      {/* Stats Section */}
      <section className="stats">

        <div className="stat">
          <h2>10,000+</h2>
          <p>Internships</p>
        </div>

        <div className="stat">
          <h2>2,500+</h2>
          <p>Students</p>
        </div>

        <div className="stat">
          <h2>500+</h2>
          <p>Companies</p>
        </div>

        <div className="stat">
          <h2>95%</h2>
          <p>Satisfaction</p>
        </div>

      </section>

    </div>
  );
}

export default Home;