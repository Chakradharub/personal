import awsImg from "../images/aws.jpg";
import servicenowImg from "../images/servicenow.jpg";

interface Skill {
  name: string;
  icon: string;
}

const DEVICON_BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/";

const skills: Skill[] = [
  { name: "Java", icon: "java/java-original.svg" },
  { name: "Spring Boot", icon: "spring/spring-original.svg" },
  { name: "Python", icon: "python/python-original.svg" },
  { name: "Flask", icon: "flask/flask-original.svg" },
  { name: "AWS", icon: awsImg },
  { name: "Node.js", icon: "nodejs/nodejs-original.svg" },
  { name: "Angular", icon: "angular/angular-original.svg" },
  { name: "React", icon: "react/react-original.svg" },
  { name: "PostgreSQL", icon: "postgresql/postgresql-original.svg" },
  { name: "Docker", icon: "docker/docker-original.svg" },
  { name: "Git", icon: "git/git-original.svg" },
  { name: "Linux", icon: "linux/linux-original.svg" },
  { name: "Maven", icon: "maven/maven-original.svg" },
  { name: "ServiceNow", icon: servicenowImg },
];


const getSkillIconUrl = (skill: Skill): string =>
  /^(https?:|\/|data:)/.test(skill.icon)
    ? skill.icon
    : `${DEVICON_BASE}${skill.icon}`;

function Skills() {
  return (
    <section className="skills-section">
      <div className="section-heading">
        <h1>Skills</h1>
      </div>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-box" key={skill.name} title={skill.name}>
            <img
              src={getSkillIconUrl(skill)}
              alt={skill.name}
              draggable={false}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;