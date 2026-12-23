
import React from "react";

const skills = [
  "HTML & CSS",
  "JavaScript",
  "React",
  "Python",
  "Database",
  "Git & GitHub",
  "UI Design",
  "Fashion Design"
];

const projects = [
  {
    name: "QueueSmart",
    category: "Web Application",
    description:
      "A smart queue management system designed to improve service efficiency and reduce waiting time."
  },
  {
    name: "DocuVault",
    category: "Document Management",
    description:
      "A digital document management application for organizing and managing important files."
  },
  {
    name: "UniLMS",
    category: "Education Technology",
    description:
      "A university learning management system concept for managing academic resources."
  }
];

const styles = `
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  scroll-behavior: smooth;
}

body {
  background: #080B24;
  color: #ffffff;
  font-family: Arial, sans-serif;
}

a {
  color: inherit;
  text-decoration: none;
}

nav {
  position: sticky;
  top: 0;
  z-index: 10;
  background: #111638;
  padding: 20px 8%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
}

.logo {
  font-size: 23px;
  font-weight: bold;
  color: #C084FC;
}

.nav-links {
  display: flex;
  gap: 22px;
  flex-wrap: wrap;
}

.nav-links a {
  color: #ddd;
  font-size: 14px;
}

.nav-links a:hover {
  color: #C084FC;
}

section {
  padding: 85px 10%;
}

.hero {
  min-height: 85vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  background: linear-gradient(135deg, #080B24, #17113D);
}

.hero h1 {
  font-size: clamp(38px, 7vw, 65px);
  margin: 18px 0;
  line-height: 1.15;
}

.hero h1 span {
  color: #C084FC;
}

.hero p {
  color: #c5c5d5;
  line-height: 1.8;
  max-width: 600px;
}

.tag {
  color: #C084FC;
  letter-spacing: 3px;
  font-size: 13px;
  text-transform: uppercase;
}

.btn {
  display: inline-block;
  background: #8B5CF6;
  color: white;
  padding: 13px 25px;
  border-radius: 8px;
  margin-top: 25px;
  font-weight: bold;
}

.btn:hover {
  background: #A78BFA;
}

.section-title {
  font-size: 32px;
  margin-bottom: 25px;
  color: #C084FC;
}

.section-text {
  color: #c5c5d5;
  line-height: 1.9;
  max-width: 800px;
}

.skills-grid,
.projects-grid,
.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 18px;
  margin-top: 30px;
}

.skill-card,
.project-card,
.info-card {
  background: #111638;
  border: 1px solid #29234e;
  padding: 25px;
  border-radius: 12px;
  transition: 0.3s;
}

.skill-card:hover,
.project-card:hover,
.info-card:hover {
  transform: translateY(-5px);
  border-color: #8B5CF6;
}

.skill-card {
  text-align: center;
  color: #e5d5ff;
}

.project-card h3,
.info-card h3 {
  color: #C084FC;
  margin-bottom: 12px;
}

.project-card p,
.info-card p {
  color: #c5c5d5;
  line-height: 1.7;
  font-size: 14px;
}

.project-category {
  color: #A78BFA;
  font-size: 12px;
  margin-bottom: 12px;
  display: block;
}

.contact-box {
  background: #111638;
  border: 1px solid #29234e;
  border-radius: 15px;
  padding: 30px;
  max-width: 650px;
}

.contact-box p {
  color: #c5c5d5;
  margin: 15px 0;
  line-height: 1.8;
}

footer {
  background: #111638;
  padding: 25px;
  text-align: center;
  color: #aaa;
  font-size: 13px;
}

footer span {
  color: #C084FC;
}

@media (max-width: 600px) {
  nav {
    padding: 18px 5%;
  }

  .nav-links {
    gap: 12px;
  }

  .nav-links a {
    font-size: 12px;
  }

  section {
    padding: 65px 7%;
  }

  .hero {
    min-height: 75vh;
  }
}
`;

function App() {
  return (
    <>
      <style>{styles}</style>

      <nav>
        <div className="logo">Madusha.</div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <span className="tag">Welcome to my portfolio</span>

        <h1>
          Hi, I'm <span>Madusha</span>
          <br />
          Software Engineering Undergraduate
        </h1>

        <p>
          I am passionate about technology, software development
          and creative design. I enjoy learning new technologies
          and building meaningful digital experiences.
        </p>

        <a href="#projects" className="btn">
          Explore My Work
        </a>
      </section>

      <section id="about">
        <h2 className="section-title">About Me</h2>

        <p className="section-text">
          I am a Software Engineering undergraduate at the
          University of Colombo. I am interested in web development,
          programming and modern technologies.

          <br /><br />

          Alongside my interest in technology, I also have a passion
          for fashion and creative design. My goal is to continuously
          improve my skills and create innovative solutions that
          combine creativity with technology.
        </p>
      </section>

      <section id="skills">
        <h2 className="section-title">My Skills</h2>

        <p className="section-text">
          Technologies and creative skills I am learning and developing.
        </p>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section id="projects">
        <h2 className="section-title">My Projects</h2>

        <p className="section-text">
          A selection of my software development projects and learning work.
        </p>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.name}>
              <span className="project-category">
                {project.category}
              </span>

              <h3>{project.name}</h3>

              <p>{project.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="education">
        <h2 className="section-title">Education & Certificates</h2>

        <div className="info-grid">
          <div className="info-card">
            <h3>University of Colombo</h3>
            <p>
              Undergraduate Studies in Information Technology
              and Software Engineering.
            </p>
          </div>

          <div className="info-card">
            <h3>Python for Beginners</h3>
            <p>
              Certificate Course – University of Moratuwa.
            </p>
          </div>

          <div className="info-card">
            <h3>Diploma in Fashion Design</h3>
            <p>
              Alison – Completed Diploma Programme.
            </p>
          </div>
        </div>
      </section>

      <section id="contact">
        <h2 className="section-title">Get In Touch</h2>

        <div className="contact-box">
          <h3>Let's Connect!</h3>

          <p>
            I am always interested in learning, collaborating
            and exploring new opportunities.
          </p>

          <a
            href="https://github.com/madusha-dev-bit"
            target="_blank"
            rel="noreferrer"
            className="btn"
          >
            Visit My GitHub
          </a>
        </div>
      </section>

      <footer>
        © 2026 <span>Madusha</span> | Designed with passion.
      </footer>
    </>
  );
}

export default App;
