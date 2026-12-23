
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
    tags: ["React", "Firebase", "UI Design"],
  },
  {
    number: "02",
    name: "DocuVault",
    type: "DOCUMENT MANAGEMENT",
    description:
      "A simple document management application for organizing and managing important documents.",
    tags: ["JavaScript", "Local Storage", "Web"],
  },
  {
    number: "03",
    name: "UniLMS",
    type: "UNIVERSITY LEARNING PLATFORM",
    description:
      "A university learning management system concept for students and administrators.",
    tags: ["HTML", "CSS", "Firebase"],
  },
];

export default function App() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap');

        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }

        body {
          background: #080a16;
          color: #f4f1ff;
          font-family: 'DM Sans', sans-serif;
        }

        a { color: inherit; text-decoration: none; }
        .app { overflow: hidden; }
        .container { width: min(1100px, 90%); margin: auto; }

        nav {
          position: sticky;
          top: 0;
          z-index: 10;
          background: rgba(8,10,22,.88);
          backdrop-filter: blur(18px);
          border-bottom: 1px solid rgba(190,165,255,.12);
        }

        .nav-inner {
          min-height: 76px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }

        .logo {
          font-size: 22px;
          font-weight: 700;
          letter-spacing: -1px;
        }

        .logo span { color: #b69aff; }

        .nav-links {
          display: flex;
          gap: 25px;
          font-size: 13px;
          color: #c1bdd2;
        }

        .nav-links a:hover { color: #c4a9ff; }

        .hero {
          min-height: 650px;
          display: flex;
          align-items: center;
          position: relative;
          background:
            radial-gradient(ellipse at 80% 40%, rgba(117,76,202,.23), transparent 42%),
            radial-gradient(ellipse at 10% 90%, rgba(76,91,184,.13), transparent 38%);
        }

        .hero-content {
          max-width: 780px;
          padding: 100px 0;
        }

        .profile-photo {
          width: 165px;
          height: 165px;
          object-fit: cover;
          object-position: center 25%;
          border-radius: 50%;
          border: 4px solid rgba(190,165,255,.65);
          box-shadow: 0 0 35px rgba(153,117,245,.3);
          margin-bottom: 30px;
        }

        .eyebrow {
          color: #b99dff;
          letter-spacing: 4px;
          font-size: 11px;
          font-weight: 700;
          margin-bottom: 25px;
        }

        h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(52px, 9vw, 92px);
          line-height: 1.05;
          letter-spacing: -2px;
          font-weight: 600;
        }

        h1 span {
          background: linear-gradient(100deg, #c8b3ff, #8b73df);
          -webkit-background-clip: text;
          color: transparent;
        }

        .hero-description {
          max-width: 560px;
          color: #aaa7ba;
          line-height: 1.9;
          font-size: 16px;
          margin: 27px 0 35px;
        }

        .buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
        }

        .btn {
          padding: 14px 23px;
          border-radius: 7px;
          font-size: 13px;
          font-weight: 700;
          transition: .25s;
          display: inline-block;
        }

        .btn-primary {
          background: linear-gradient(110deg, #a88bfa, #795bd0);
          color: white;
          box-shadow: 0 8px 30px rgba(133,99,222,.2);
        }

        .btn-secondary {
          border: 1px solid #51476e;
          color: #e5ddff;
        }

        .btn:hover { transform: translateY(-3px); }

        section { padding: 100px 0; }

        .section-label {
          color: #a98cf2;
          font-size: 11px;
          letter-spacing: 4px;
          font-weight: 700;
          margin-bottom: 15px;
        }

        .section-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(35px, 5vw, 48px);
          font-weight: 500;
          margin-bottom: 25px;
        }

        .muted {
          color: #aaa7ba;
          line-height: 1.9;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1.1fr .9fr;
          gap: 65px;
          align-items: center;
        }

        .about-card {
          padding: 35px;
          border-radius: 15px;
          background: linear-gradient(145deg, #17162b, #101321);
          border: 1px solid rgba(190,165,255,.15);
        }

        .about-card h3 {
          font-family: 'Playfair Display', serif;
          font-size: 27px;
          margin-bottom: 15px;
        }

        .about-card p {
          color: #aaa7ba;
          line-height: 1.8;
          font-size: 14px;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
          margin-top: 35px;
        }

        .skill {
          padding: 23px 15px;
          text-align: center;
          border: 1px solid rgba(190,165,255,.13);
          border-radius: 10px;
          background: #111322;
          color: #ddd5f5;
          font-size: 14px;
          transition: .25s;
        }

        .skill:hover {
          border-color: #a98cf2;
          transform: translateY(-4px);
          background: #19172d;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-top: 38px;
        }

        .project {
          padding: 27px;
          min-height: 290px;
          border-radius: 13px;
          background: #111322;
          border: 1px solid rgba(190,165,255,.14);
          transition: .3s;
        }

        .project:hover {
          transform: translateY(-7px);
          border-color: #9e81ed;
          box-shadow: 0 15px 40px rgba(0,0,0,.2);
        }

        .project-number {
          color: #9f85e8;
          font-size: 13px;
        }

        .project h3 {
          font-family: 'Playfair Display', serif;
          font-size: 25px;
          margin: 22px 0 8px;
        }

        .project-type {
          color: #a98cf2;
          font-size: 9px;
          letter-spacing: 2px;
          font-weight: 700;
        }

        .project p {
          color: #aaa7ba;
          font-size: 13px;
          line-height: 1.8;
          margin: 17px 0;
        }

        .tags {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
        }

        .tag {
          font-size: 10px;
          color: #c9b8f4;
          background: #211d37;
          padding: 6px 9px;
          border-radius: 4px;
        }

        .education-list {
          display: grid;
          gap: 15px;
          margin-top: 30px;
        }

        .education-item {
          padding: 24px 28px;
          border-left: 2px solid #a98cf2;
          background: #111322;
          border-radius: 0 10px 10px 0;
        }

        .education-item h3 {
          font-size: 17px;
          margin-bottom: 7px;
        }

        .education-item p {
          color: #aaa7ba;
          font-size: 13px;
          line-height: 1.7;
        }

        .contact-box {
          text-align: center;
          padding: 65px 25px;
          border-radius: 18px;
          background: radial-gradient(ellipse at top, #282044, #111322 70%);
          border: 1px solid rgba(190,165,255,.18);
        }

        .contact-box .section-title { margin-bottom: 15px; }

        .contact-box .muted {
          max-width: 520px;
          margin: 0 auto 28px;
        }

        footer {
          padding: 27px 0;
          text-align: center;
          border-top: 1px solid rgba(190,165,255,.12);
          color: #858197;
          font-size: 12px;
        }

        @media(max-width: 760px) {
          .nav-inner {
            flex-direction: column;
            padding: 17px 0;
            gap: 14px;
          }

          .nav-links {
            gap: 15px;
            flex-wrap: wrap;
            justify-content: center;
            font-size: 11px;
          }

          .hero { min-height: 570px; }
          .hero-content { padding: 85px 0; }
          .hero-description { font-size: 14px; }
          .profile-photo { width: 135px; height: 135px; }
          section { padding: 75px 0; }
          .about-grid { grid-template-columns: 1fr; gap: 30px; }
          .skills-grid { grid-template-columns: repeat(2, 1fr); }
          .projects-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="app">
        <nav>
          <div className="container nav-inner">
            <a className="logo" href="#home">
              MADUSHA<span>.</span>
            </a>

            <div className="nav-links">
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#skills">Skills</a>
              <a href="#projects">Projects</a>
              <a href="#education">Education</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
        </nav>

        <header className="hero" id="home">
          <div className="container">
            <div className="hero-content">
              <img
                src="https://raw.githubusercontent.com/madusha-dev-bit/madusha-portfolio/main/Madusha-Portfolio-Photo-1.png"
                alt="Madusha"
                className="profile-photo"
              />

              <p className="eyebrow">
                SOFTWARE ENGINEERING UNDERGRADUATE
              </p>

              <h1>
                Creating Digital<br />
                <span>Experiences.</span>
              </h1>

              <p className="hero-description">
                Hello, I'm Madusha. A software engineering undergraduate
                passionate about technology, creative design, and building
                meaningful digital experiences.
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
          </div>
        </header>

        <section id="about">
          <div className="container about-grid">
            <div>
              <p className="section-label">01 / ABOUT ME</p>
              <h2 className="section-title">
                A little about myself.
              </h2>

              <p className="muted">
                I am a Software Engineering undergraduate at the University
                of Colombo, interested in web development, programming,
                databases, and user interface design.
                <br /><br />
                I enjoy learning new technologies and turning ideas into
                practical digital solutions. I also have a creative interest
                in fashion design, which inspires my approach to design.
              </p>
            </div>

            <div className="about-card">
              <h3>Technology meets creativity.</h3>
              <p>
                My goal is to grow as a software developer while combining
                technical knowledge with creativity, curiosity, and
                continuous learning.
              </p>
            </div>
          </div>
        </section>

        <section id="skills">
          <div className="container">
            <p className="section-label">02 / WHAT I DO</p>
            <h2 className="section-title">Skills & Expertise.</h2>
            <p className="muted">
              Technologies and creative skills I am developing.
            </p>

            <div className="skills-grid">
              {skills.map((skill) => (
                <div className="skill" key={skill}>
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects">
          <div className="container">
            <p className="section-label">03 / SELECTED WORK</p>
            <h2 className="section-title">Featured Projects.</h2>
            <p className="muted">
              A selection of my learning and development projects.
            </p>

            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project" key={project.number}>
                  <span className="project-number">
                    {project.number} / PROJECT
                  </span>

                  <h3>{project.name}</h3>
                  <span className="project-type">{project.type}</span>
                  <p>{project.description}</p>

                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="education">
          <div className="container">
            <p className="section-label">04 / MY JOURNEY</p>
            <h2 className="section-title">Education.</h2>

            <div className="education-list">
              <div className="education-item">
                <h3>University of Colombo</h3>
                <p>Undergraduate – Software Engineering</p>
              </div>

              <div className="education-item">
                <h3>University of Moratuwa</h3>
                <p>Certificate Course – Python for Beginners</p>
              </div>

              <div className="education-item">
                <h3>Alison</h3>
                <p>Diploma in Fashion Design – Completed</p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact">
          <div className="container">
            <div className="contact-box">
              <p className="section-label">05 / LET'S CONNECT</p>
              <h2 className="section-title">
                Let's create something great.
              </h2>

              <p className="muted">
                Interested in connecting, collaborating, or discussing
                opportunities? Feel free to reach out.
              </p>

              <a
                className="btn btn-primary"
                href="https://github.com/madusha-dev-bit"
                target="_blank"
                rel="noreferrer"
              >
                Visit My GitHub ↗
              </a>
            </div>
          </div>
        </section>

        <footer>
          © {new Date().getFullYear()} Madusha. Designed with creativity.
        </footer>
      </div>
    </>
  );
}
