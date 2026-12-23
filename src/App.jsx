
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
    type: "Web Application",
    description: "A smart queue management system designed to improve service efficiency."
  },
  {
    name: "DocuVault",
    type: "Document Management",
    description: "A simple application for organizing and managing important documents."
  },
  {
    name: "UniLMS",
    type: "Learning Management",
    description: "A university learning management system concept."
  }
];

function App() {
  return (
    <div className="portfolio">
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          scroll-behavior: smooth;
        }

        body {
          font-family: Arial, sans-serif;
          background: #080B24;
          color: #f8fafc;
        }

        a {
          text-decoration: none;
          color: inherit;
        }

        .navbar {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(8,11,36,.95);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid #25264d;
          padding: 20px 8%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
        }

        .logo {
          font-size: 23px;
          font-weight: bold;
          color: #c084fc;
        }

        .navlinks {
          display: flex;
          gap: 25px;
          flex-wrap: wrap;
        }

        .navlinks a {
          font-size: 14px;
          color: #d1d5db;
          transition: .3s;
        }

        .navlinks a:hover {
          color: #c084fc;
        }

        .hero {
          min-height: 85vh;
          padding: 100px 10%;
          display: flex;
          align-items: center;
          background:
            radial-gradient(circle at 85% 40%, #30205c 0%, transparent 35%),
            #080B24;
        }

        .hero-content {
          max-width: 750px;
        }

        .tag {
          color: #c084fc;
          letter-spacing: 3px;
          font-size: 13px;
          margin-bottom: 22px;
        }

        .hero h1 {
          font-size: clamp(40px, 8vw, 76px);
          line-height: 1.15;
          margin-bottom: 20px;
        }

        .gradient {
          background: linear-gradient(90deg,#8b5cf6,#d8b4fe);
          -webkit-background-clip: text;
          color: transparent;
        }

        .hero p {
          color: #b8bfd5;
          font-size: 17px;
          line-height: 1.8;
          max-width: 600px;
        }

        .buttons {
          display: flex;
          gap: 15px;
          margin-top: 32px;
          flex-wrap: wrap;
        }

        .btn {
          padding: 14px 25px;
          border-radius: 8px;
          font-weight: bold;
          font-size: 14px;
          display: inline-block;
          transition: .3s;
        }

        .primary {
          background: #8b5cf6;
          color: white;
        }

        .primary:hover {
          background: #a78bfa;
          transform: translateY(-3px);
        }

        .secondary {
          border: 1px solid #8b5cf6;
          color: #d8b4fe;
        }

        .secondary:hover {
          background: #211640;
        }

        .section {
          padding: 85px 10%;
        }

        .section-title {
          font-size: 34px;
          margin-bottom: 15px;
        }

        .section-subtitle {
          color: #a5abc2;
          margin-bottom: 40px;
          line-height: 1.7;
        }

        .about-box {
          background: #111638;
          border: 1px solid #292c57;
          padding: 35px;
          border-radius: 16px;
          line-height: 1.9;
          color: #c5c9da;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(4,1fr);
          gap: 16px;
        }

        .skill {
          background: #111638;
          border: 1px solid #292c57;
          padding: 22px 15px;
          border-radius: 12px;
          text-align: center;
          color: #d8b4fe;
          transition: .3s;
        }

        .skill:hover {
          transform: translateY(-5px);
          border-color: #8b5cf6;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 22px;
        }

        .project-card {
          background: #111638;
          border: 1px solid #292c57;
          padding: 28px;
          border-radius: 15px;
          transition: .3s;
        }

        .project-card:hover {
          transform: translateY(-6px);
          border-color: #8b5cf6;
        }

        .project-icon {
          font-size: 30px;
          color: #c084fc;
          margin-bottom: 20px;
        }

        .project-type {
          color: #a78bfa;
          font-size: 12px;
          margin-bottom: 12px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .project-card h3 {
          margin-bottom: 12px;
          font-size: 21px;
        }

        .project-card p {
          color: #a5abc2;
          line-height: 1.7;
          font-size: 14px;
        }

        .education-box {
          background: #111638;
          border: 1px solid #292c57;
          padding: 25px;
          border-radius: 12px;
          margin-bottom: 16px;
        }

        .education-box h3 {
          color: #d8b4fe;
          margin-bottom: 10px;
        }

        .education-box p {
          color: #a5abc2;
          line-height: 1.6;
        }

        .contact-box {
          background: linear-gradient(135deg,#17183d,#24184a);
          border: 1px solid #393064;
          padding: 45px;
          border-radius: 18px;
          text-align: center;
        }

        .contact-box p {
          color: #c5c9da;
          line-height: 1.8;
          margin: 15px auto 25px;
          max-width: 550px;
        }

        footer {
          text-align: center;
          padding: 28px;
          border-top: 1px solid #25264d;
          color: #858ba5;
          font-size: 13px;
        }

        @media(max-width: 800px) {
          .skills-grid {
            grid-template-columns: repeat(2,1fr);
          }

          .projects-grid {
            grid-template-columns: 1fr;
          }

          .navbar {
            flex-direction: column;
          }

          .navlinks {
            justify-content: center;
            gap: 15px;
          }
        }

        @media(max-width: 480px) {
          .section {
            padding: 65px 6%;
          }

          .hero {
            padding: 80px 6%;
          }

          .section-title {
            font-size: 28px;
          }

          .about-box,
          .contact-box {
            padding: 25px;
          }
        }
      `}</style>

      <nav className="navbar">
        <div className="logo">Madusha.</div>
        <div className="navlinks">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <div className="tag">WELCOME TO MY PORTFOLIO</div>
          <h1>
            Hi, I'm <span className="gradient">Madusha</span>
          </h1>
          <h2>Software Engineering Undergraduate</h2>
          <p>
            I am passionate about technology, software development
            and creative design. I enjoy learning new skills and
            building meaningful digital experiences.
          </p>
          <div className="buttons">
            <a href="#projects" className="btn primary">
              Explore Projects
            </a>
            <a href="#contact" className="btn secondary">
              Contact Me
            </a>
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <h2 className="section-title">
          About <span className="gradient">Me</span>
        </h2>
        <p className="section-subtitle">
          A little introduction about myself
        </p>
        <div className="about-box">
          I am a Software Engineering undergraduate at the
          University of Colombo. I am interested in web development,
          programming, database systems and UI design.
          <br /><br />
          Alongside technology, I also have an interest in fashion
          design and creativity. My goal is to continuously improve
          my skills and create useful, user-friendly applications.
        </div>
      </section>

      <section className="section" id="skills">
        <h2 className="section-title">
          My <span className="gradient">Skills</span>
        </h2>
        <p className="section-subtitle">
          Technologies and skills I am learning
        </p>
        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill" key={skill}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="projects">
        <h2 className="section-title">
          My <span className="gradient">Projects</span>
        </h2>
        <p className="section-subtitle">
          Some of my development projects
        </p>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={project.name}>
              <div className="project-icon">
                {["⌘","▣","▤"][index]}
              </div>
              <div className="project-type">{project.type}</div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="education">
        <h2 className="section-title">
          Education & <span className="gradient">Certificates</span>
        </h2>
        <p className="section-subtitle">My learning journey</p>

        <div className="education-box">
          <h3>University of Colombo</h3>
          <p>Undergraduate – Software Engineering</p>
        </div>

        <div className="education-box">
          <h3>Python for Beginners</h3>
          <p>Certificate Course – University of Moratuwa</p>
        </div>

        <div className="education-box">
          <h3>Diploma in Fashion Design</h3>
          <p>Alison – Completed</p>
        </div>
      </section>

      <section className="section" id="contact">
        <div className="contact-box">
          <h2 className="section-title">
            Let's <span className="gradient">Connect</span>
          </h2>
          <p>
            Thank you for visiting my portfolio.
            Feel free to connect with me for opportunities,
            collaborations and discussions.
          </p>
          <a
            href="https://github.com/madusha-dev-bit"
            target="_blank"
            rel="noreferrer"
            className="btn primary"
          >
            Visit My GitHub
          </a>
        </div>
      </section>

      <footer>
        © {new Date().getFullYear()} Madusha. All Rights Reserved.
      </footer>
    </div>
  );
}

export default App;
