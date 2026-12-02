import { useState, type ChangeEvent } from "react";

type Experience = {
  year: string;
  title: string;
  company: string;
  description: string;
};

const experiences: Experience[] = [
  {
    year: "2016 - 2020",
    title: "Undergrad",
    company: "NMIMS University (India)",
    description: "Completed my Bachelor in Technolgy (Btech) in Electronics and Telecommunication.",
  },
  {
    year: "2019",
    title: "Internship",
    company: "TATA Power (India)",
    description: "Interned under TATA Power, learning about SCADA Systems and their Industrial use. Also learnt about the actual implementation of OSI model, splicing of optic fiber cables, functioning of SOC in a power plant along with the combined use in the industry and how to manage the systems",
  },
  {
    year: "FEB 2020",
    title: "Internship",
    company: "DIAT (India)",
    description: "Completed a Cyber security course with Defense Institute of Advanced Technology (DIAT) which covered the basics and intermediate topics of cybersecurity such as network security, security of windows and Linux OS, Android and iOS security, web attacks and much more. Learnt how to recognize those attacks, along with methods to mitigate them.",
  },
  {
    year: "2020 - 2022",
    title: "System Engineer",
    company: "Infosys Ltd (India)",
    description:
      "Describe what you were doing and what you learned during this period.",
  },
  {
    year: "2023 - 2024",
    title: "Postgrad",
    company: "University of Hertforshire (England)",
    description:
      "Completed my Masters in Science (M.S.) in Computer Science.",
  },
  {
    year: "2025 - 2026",
    title: "Digital Technology",
    company: "Baker Hughes (England)",
    description:
      "Describe the experience and skills you gained during this year.",
  },
];

function CVTimeline() {
  // Start at the newest year
  const [selectedIndex, setSelectedIndex] = useState(
    experiences.length - 1
  );

  const selectedExperience = experiences[selectedIndex];

  const handleSliderChange = (event: ChangeEvent<HTMLInputElement>) => {
    const index = Number(event.target.value);
    setSelectedIndex(index);
  };

  return (
    <section className="cv-timeline">

      {/* Timeline */}
      <div className="timeline-container">

        <div className="timeline-line" />

        {/* Slider */}
        <input type="range" min="0" max={experiences.length - 1} step="1" value={selectedIndex} onChange={handleSliderChange} className="timeline-slider" aria-label="CV timeline"/>

        {/* Years */}
        <div className="timeline-years">

          {experiences.map((experience, index) => (
            <button key={experience.year} className={`timeline-year ${selectedIndex === index ? "active" : ""}`} onClick={() => setSelectedIndex(index)}>
              {experience.year}
            </button>
          ))}

        </div>

      </div>

      {/* Experience */}
      <div className="timeline-content" key={selectedExperience.year}>
        <div className="timeline-year-display">
          {selectedExperience.year}
        </div>

        <h3>
          {selectedExperience.title}
        </h3>

        <p className="timeline-company">
          {selectedExperience.company}
        </p>

        <p className="timeline-description">
          {selectedExperience.description}
        </p>
      </div>

    </section>
  );
}

export default CVTimeline;
