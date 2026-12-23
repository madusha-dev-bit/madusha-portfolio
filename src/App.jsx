
import React from "react";

const skills = [
  "HTML & CSS",
  "JavaScript",
  "React",
  "Python",
  "Database",
  "Git & GitHub",
  "UI Design",
  "Fashion Design",
];

const projects = [
  {
    number: "01",
    name: "QueueSmart",
    type: "SMART QUEUE MANAGEMENT",
    description:
      "A digital queue management system designed to improve customer flow and reduce waiting time.",
    tech: "React • JavaScript • Firebase",
  },
  {
    number: "02",
    name: "UniLMS",
    type: "UNIVERSITY LEARNING MANAGEMENT",
    description:
      "A university learning management system for managing students, subjects, marks and academic resources.",
    tech: "HTML • CSS • JavaScript • Firebase",
  },
  {
    number: "03",
    name: "DocuVault",
    type: "DOCUMENT MANAGEMENT",
    description:
      "A simple document management application designed to organize and manage personal documents.",
    tech: "HTML • CSS • JavaScript",
  },
  {
    number: "04",
    name: "Forever Us",
    type: "PERSONAL DIARY APPLICATION",
    description:
      "A private digital diary application with memories, letters and a personal space for two people.",
    tech: "HTML • CSS • JavaScript • Firebase",
  },
];

function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <a href="#home" className="logo">
          MADUSHA<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hi, I'm <span>Madusha</span>
            <br />
            Software Developer
          </h1>

          <p className="hero-description">
            Software Engineering Undergraduate at the University of Colombo.
            Passionate about technology, creativity and building meaningful
            digital experiences.
          </p>

          <div className="buttons">
            <a className="btn btn-primary" href="#projects">
              Explore My Work ↗
            </a>

            <a className="btn btn-secondary" href="#contact">
              Get In Touch
            </a>

            <a
              className="btn btn-secondary"
              href="/cv.pdf"
              download
            >
              Download CV ↓
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://raw.githubusercontent.com/madusha-dev-bit/madusha-portfolio/main/Madusha-Portfolio-Photo-1.png"
            alt="Madusha"
          />
        </div>
      </section>

      <section className="section about" id="about">
        <p className="eyebrow">GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>

        <p>
          I am a Software Engineering undergraduate at the University of
          Colombo with an interest in web development, programming and
          creative design. I enjoy learning new technologies and developing
          practical projects that solve real-world problems.
        </p>

        <p>
          Alongside technology, I also have an interest in fashion design,
          combining creativity with technical skills.
        </p>
      </section>

      <section className="section" id="skills">
        <p className="eyebrow">WHAT I WORK WITH</p>
        <h2>My <span>Skills</span></h2>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="projects">
        <p className="eyebrow">MY RECENT WORK</p>
        <h2>Featured <span>Projects</span></h2>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.number}>
              <span className="project-number">{project.number}</span>
              <p className="project-type">{project.type}</p>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <span className="tech">{project.tech}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section education">
        <p className="eyebrow">MY BACKGROUND</p>
        <h2>Education & <span>Certificates</span></h2>

        <div className="education-card">
          <h3>University of Colombo</h3>
          <p>Software Engineering Undergraduate</p>
        </div>

        <div className="education-card">
          <h3>Python for Beginners</h3>
          <p>Certificate Course – University of Moratuwa</p>
        </div>

        <div className="education-card">
          <h3>Diploma in Fashion Design</h3>
          <p>Alison</p>
        </div>
      </section>

      <section className="section contact" id="contact">
        <p className="eyebrow">LET'S CONNECT</p>
        <h2>Get In <span>Touch</span></h2>

        <p>
          Interested in working together or discussing an opportunity?
          Feel free to connect with me.
        </p>

        <div className="contact-links">
          <a href="https://github.com/madusha-dev-bit" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>

          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </div>
      </section>

      <footer>
        <p>© 2026 Madusha. Designed & Built with passion.</p>
      </footer>
    </div>
  );
}

export default App;
