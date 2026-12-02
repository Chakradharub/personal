import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import CVTimeline from "../CVTimeline";
import Skills from "../Skills";

function Professional() {
  const [searchParams] = useSearchParams();

  const name = searchParams.get("name") || "Guest";

  const [displayedName, setDisplayedName] = useState("");

  useEffect(() => {
    setDisplayedName("");

    let currentIndex = 0;

    const interval = setInterval(() => {
      if (currentIndex < name.length) {
        setDisplayedName(name.substring(0, currentIndex + 1));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 120);

    return () => clearInterval(interval);
  }, [name]);

  return (
    <main className="professional-page">

      <nav className="top-navigation">

  <Link to="/" className="home-icon" aria-label="Return to character selection" title="Character selection">
    ⌂
  </Link>

  <Link to={`/personal?name=${encodeURIComponent(name)}`} className="switch-link">
    Switch to Personal
  </Link>

</nav>
      <section className="professional-content">
        <div className="hello-section">
          <h1>
            Hello{" "}
            <span className="typed-name">
              {displayedName}
              <span className="cursor">█</span>
            </span>
          </h1>

          <p className="intro-text">
            Welcome to my professional space.
          </p>

        </div>

        {/* About Me */}
        <section className="about-section">

          <div className="section-heading">

            <h1>
              About Me
            </h1>
          </div>

          <div className="about-content">
            <div className="about-main">
              <p>
               Cloud-focused Full Stack Developer with almost 5 years of experience building scalable web applications. 
Specialist in Java Spring Boot, Python, AWS, NodeJS, PostgreSQL and Microservices with a background in 
ServiceNow and DevOps. Proven track record of delivering internal tools and optimizing cloud infrastructure for 
large-scale corporate environments.
              </p>
            </div>

            <div className="about-details">
              <div className="detail">
                <span>Currently based in </span>
                <strong>Mumbai, India</strong>
              </div>
              <div className="detail">
                <span>Specialisation </span>
                <strong>Full Stack Developer</strong>
              </div>
              <div className="detail">
                <span>Experience </span>
                <strong>Almost 5 Years</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <Skills />
        <section className="skill-section"> 
          <h1>
            Skills
          </h1>
          
        </section>

        {/* CV */}
        <section className="cv-section">

  <div className="section-heading">

    <h1>
      Education and Experience
    </h1>
  </div>

  <CVTimeline />

</section>

      </section>
    </main>
  );
}

export default Professional;
