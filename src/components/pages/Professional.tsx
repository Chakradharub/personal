import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import CVTimeline from "../CVTimeline";
import Skills from "../Skills";
import Certifications from "../Certifications";
import Contact from "../Contact";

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
            I am your host, <strong>U.B.Chakradhar</strong>. This is my professional page. Welcome to The Matrix.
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
                Hey everyone, I am Chakradhar a Cloud-focused Full Stack Developer with almost 5 years of experience building scalable web applications.
                I specialize in Java Spring Boot, Python, AWS, NodeJS, PostgreSQL and Microservices with a background in ServiceNow and DevOps. 
                I have worked in co-orporate environment for almost 5 years now, building scalable applications.
              </p>
              <p>
                I love solving problems...because it sometimes just drives me mad if I can't. I sit at the screen and I stare, until I find the bug, even if it is as stupid as a missing semi-colon.
                I love playing around with code and come up with differnt solutions for each problem.
              </p>
              <p>
                This is my professional section, a brief description of my professional achievements. If you want to know me personally, click on the button on the top right corner.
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
                <strong>5 Years</strong>
              </div>
            </div>
          </div>
        </section>

        <Skills />

        <CVTimeline />

        <Certifications />

        <Contact page="professional"/>

      </section>
    </main>
  );
}

export default Professional;
