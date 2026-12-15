import { useState, type ChangeEvent, type MouseEvent } from "react";
import nmimage from "../images/nmims.jpg";
import tpimage from "../images/tataPower.jpg";
import uhimage from "../images/UH.jpg";
import diatimage from "../images/diat.jpg";
import infyimage from "../images/infy.jpg";
import bhimage from "../images/bh.jpg";

type Experience = {
  id: string;
  year: string;
  title: string;
  company: string;
  logo?: string;
  description: string; // short summary, shown under the slider
  details?: string[]; // full write-up, shown in the details section below
};

const experiences: Experience[] = [
  {
    id: "undergrad",
    year: "2016 - 2020",
    title: "Undergrad",
    company: "NMIMS University (India)",
    logo: nmimage,
    description:
      "Completed my Bachelor in Technology (BTech) in Electronics and Telecommunication.",
    details: [
      "Completed my Bachelor in Technology (BTech) in Electronics and Telecommunication.",
      "Project completed during this time: Speaker Diarizationusing Machine Learning - This project takes in an audio sample as input and separates it into different number of audio output, each audio containing the speech of every unique speaker in the input ",
      "You separate the speakers based on the amplitude and frequency, then identify different speakers and clsuter them using Hidden Markov Models (HMMs). Also identify the noise so that they can be removed using additional noise filters",
    ],
  },
  {
    id: "tata-power",
    year: "May 2019",
    title: "Internship",
    company: "TATA Power (India)",
    logo: tpimage,
    description:
      "Interned at TATA Power, learning about SCADA systems and their industrial use.",
    details: [
      "Interned under TATA Power, learning about SCADA Systems and their industrial use.",
      "Also learnt about the actual implementation of the OSI model, splicing of optic fiber cables, and the functioning of a SOC in a power plant, along with the combined use in the industry and how to manage the systems.",
    ],
  },
  {
    id: "diat",
    year: "FEB 2020",
    title: "Internship",
    company: "DIAT (India)",
    logo: diatimage,
    description:
      "Completed a cybersecurity course with the Defence Institute of Advanced Technology.",
    details: [
      "Completed a Cyber security course with Defense Institute of Advanced Technology (DIAT) which covered the basics and intermediate topics of cybersecurity such as network security, security of Windows and Linux OS, Android and iOS security, web attacks and much more.",
      "Learnt how to recognize those attacks, along with methods to mitigate them.",
      "This internship was completed online",
    ],
  },
  {
    id: "infosys",
    year: "2020 - 2022",
    title: "System Engineer",
    company: "Infosys Ltd (India)",
    logo: infyimage,
    description:
      "Worked as a ServiceNow System admin, then moved to Python-React based Full stack project",
    details: [
      "Developed cloud-based solutions using ReactJS and Python Flask, managing complex data architectures in PostgreSQL for an internal web-application maintaining 99.9% uptime",
      "Built custom ServiceNow portal pages and implemented automated incident management workflows, reducing developer dependency for end-users",
      "Engineered DevOps processes within ServiceNow (Quebec, Rome, San Diego versions), improving system security and breach protection protocols",
      "Resolved high-priority server issues using Linux to maintain stable production environments.",
    ],
  },
  {
    id: "hertfordshire",
    year: "2023 - 2024",
    title: "Postgrad",
    company: "University of Hertfordshire (England)",
    logo: uhimage,
    description: "Completed my Masters in Science (M.S.) in Computer Science.",
    details: [
      "Completed my Masters in Science (M.S.) in Computer Science.",
      "Project completed during this time: Optimization of cold start in FaaS in cloud development - This project aims to optimize the cold start process in serverless cloud technology (FaaS) so that latency time in the processing of the initial request can be reduced.",
      "Created an environment using EC2s which had lambda functions running in them. Then made use of asynchronized functions, schedule jobs and various caching mechanisms on AWS to reduce the cold starts of the functions",
    ],
  },
  {
    id: "baker-hughes",
    year: "2025 - 2026",
    title: "Digital Technology",
    company: "Baker Hughes (England)",
    logo: bhimage,
    description:
      "Worked as a Full stack developer and maintained a Java-Angular based internal application",
    details: [
      "Developed and maintained internal web applications using a technical stack of Java Spring Boot, AngularJS, and PostgreSQL on AWS, on MVC architecture, incorporating microservices into it.",
      "Implemented automated CI/CD pipelines using AWS CodePipeline, CodeBuild, and CodeDeploy, reducing deployment times and ensuring consistent code quality, maintaining 99.9% SLA.",
      "Developed DTOs and DAOs for data optimization, created RESTful APIs and passed data as JSON seamlessly between systems, improved cross-platform communication. Used Postman for API testing",
      "Maintained and configured applications inside containers (EC2), generated and configured infrastructure using IaC (CloudFormation template) ",
      "Built lookup tables on databases, refactored APIs for faster performance. Configured email services including servers, debugging using telnet and SMTP protocols.",
    ],
  },
];

// Smooth-scroll to an element without changing the URL
const scrollToId = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
  event.preventDefault();
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
};

function CVTimeline() {
  // Start at the newest year
  const [selectedIndex, setSelectedIndex] = useState(experiences.length - 1);

  const selectedExperience = experiences[selectedIndex];

  const handleSliderChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSelectedIndex(Number(event.target.value));
  };

  return (
    <section className="cv-section">
      <div className="section-heading">
        <h1>Education and Experience</h1>
      </div>

      <section className="cv-timeline" id="cv-timeline-top">
        {/* Timeline */}
        <div className="timeline-container">
          <div className="timeline-line" />

          {/* Slider */}
          <input
            type="range"
            min="0"
            max={experiences.length - 1}
            step="1"
            value={selectedIndex}
            onChange={handleSliderChange}
            className="timeline-slider"
            aria-label="CV timeline"
          />

          {/* Years */}
          <div className="timeline-years">
            {experiences.map((experience, index) => (
              <button
                key={experience.id}
                className={`timeline-year ${selectedIndex === index ? "active" : ""
                  }`}
                onClick={() => setSelectedIndex(index)}
              >
                {experience.year}
              </button>
            ))}
          </div>
        </div>

        {/* Short description */}
        <div className="timeline-content" key={selectedExperience.id}>
          <div className="timeline-year-display">{selectedExperience.year}</div>

          <h3>{selectedExperience.title}</h3>

          <p className="timeline-company">{selectedExperience.company}</p>

          <div className="timeline-heading">
            {selectedExperience.logo && (
              <img
                className="institution-logo"
                src={selectedExperience.logo}
                alt={`${selectedExperience.company} logo`}
                draggable={false}
              />
            )}
          </div>

          <p className="timeline-description">
            {selectedExperience.description}
          </p>

          {selectedExperience.details && (
            <a
              href={`#details-${selectedExperience.id}`}
              className="timeline-read-more"
              onClick={(event) =>
                scrollToId(event, `details-${selectedExperience.id}`)
              }
            >
              Read full details ↓
            </a>
          )}
        </div>
      </section>

      {/* Full details */}
      <section className="experience-details">
        <div className="section-heading">
          <h1>Experience Details</h1>
        </div>

        {experiences.map((experience) => {
          if (!experience.details) return null;

          return (
            <article
              key={experience.id}
              id={`details-${experience.id}`}
              className="experience-detail"
            >
              <div className="experience-detail-header">
                <h3>
                  {experience.title} · {experience.company}
                </h3>
              </div>

              {experience.details.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </article>
          );
        })}
      </section>
    </section>
  );
}

export default CVTimeline;