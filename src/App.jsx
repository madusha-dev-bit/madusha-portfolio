
import React, { useEffect, useState } from "react";

const skills = [
  "HTML & CSS", "JavaScript", "React", "Python",
  "Database", "Git & GitHub", "UI Design", "Fashion Design",
];

const projects = [
  {
    number: "01",
    name: "QueueSmart",
    type: "SMART QUEUE MANAGEMENT",
    description:
      "A digital queue management system designed to improve customer flow and reduce waiting time through an efficient queue management experience.",
    overview:
      "QueueSmart is a software project concept focused on making queue handling more organized and convenient. It explores how digital technology can improve the experience of people waiting for services.",
    purpose:
      "To explore a digital solution for managing queues, reducing confusion and making service flow more organized.",
    features: [
      "Digital queue management concept",
      "Organized customer queue flow",
      "User-friendly interface design",
      "Firebase-based development exploration",
    ],
    status: "In Progress",
    technologies: ["React", "Firebase", "UI Design"],
    link: "https://github.com/madusha-dev-bit",
  },
  {
    number: "02",
    name: "DocuVault",
    type: "DOCUMENT MANAGEMENT SYSTEM",
    description:
      "A simple and organized document management application that helps users store and manage their important documents digitally.",
    overview:
      "DocuVault is a lightweight document management application developed as a practical web development project. It focuses on helping users keep digital document records organized in one place.",
    purpose:
      "To create a simple digital space where users can add and manage important document information more conveniently.",
    features: [
      "Add document records",
      "Organize document information",
      "Local browser storage using Local Storage",
      "Simple and accessible interface",
    ],
    status: "Prototype / In Progress",
    technologies: ["JavaScript", "Local Storage", "HTML", "CSS"],
    link: "https://github.com/madusha-dev-bit",
  },
  {
    number: "03",
    name: "UniLMS",
    type: "UNIVERSITY LEARNING PLATFORM",
    description:
      "A university learning management platform designed to organize academic resources, student information and learning activities.",
    overview:
      "UniLMS is an academic project concept for a university learning management system. It explores how students and administrators can access academic information and learning resources through a centralized platform.",
    purpose:
      "To explore a digital platform for organizing university learning activities and academic information.",
    features: [
      "Student and administrator access concept",
      "Academic resource management",
      "Past paper management concept",
      "Attendance and academic records planning",
      "Firebase authentication and database exploration",
    ],
    status: "In Progress",
    technologies: ["HTML", "CSS", "JavaScript", "Firebase", "Firestore"],
    link: "https://github.com/madusha-dev-bit",
  },
  {
    number: "04",
    name: "Forever Us",
    type: "PERSONAL DIGITAL DIARY",
    description:
      "A personal digital diary concept designed for couples to keep memories, write letters and preserve meaningful moments together.",
    overview:
      "Forever Us is a personal web application project focused on creating a private digital space for couples. The idea is to bring daily memories, personal letters and photos together in one place.",
    purpose:
      "To create a meaningful digital diary experience where two people can preserve special memories and personal moments.",
    features: [
      "Daily memories and diary entries",
      "Personal love letters",
      "Photo memory collection",
      "Login and private access concept",
      "Firebase integration exploration",
      "Personalized visual experience",
    ],
    status: "Personal Project / In Progress",
    technologies: ["HTML", "CSS", "JavaScript", "Firebase", "IndexedDB"],
    link: "https://github.com/madusha-dev-bit",
  },
];

const education = [
  {
    year: "CURRENT",
    institution: "University of Colombo",
    qualification: "Undergraduate – Software Engineering",
    description:
      "Developing knowledge and practical skills in software engineering, programming and modern technologies.",
  },
  {
    year: "COMPLETED",
    institution: "University of Moratuwa",
    qualification: "Certificate Course – Python for Beginners",
    description:
      "Learning programming fundamentals and problem-solving using Python.",
  },
  {
    year: "COMPLETED",
    institution: "Alison",
    qualification: "Diploma in Fashion Design",
    description:
      "Completed a diploma focused on fashion design and creative development.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((element) =>
      observer.observe(element)
    );

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") setSelectedProject(null);
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSending(true);
    setFormStatus("");

    try {
      const formData = new FormData(event.target);
      const response = await fetch(
        "https://formsubmit.app/f/a9fkpyuhes",
        {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" },
        }
      );

      if (!response.ok) throw new Error("Message could not be sent.");

      setFormStatus("Your message has been sent successfully!");
      event.target.reset();
    } catch {
      setFormStatus(
        "Unable to send your message. Please try again or email me directly."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <div className="portfolio">
        <header className="header">
          <a href="#home" className="logo" onClick={closeMenu}>
            M<span>.</span>
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <nav className={menuOpen ? "nav active" : "nav"}>
            {["Home", "About", "Skills", "Projects", "Education", "Contact"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={closeMenu}
                >
                  {item}
                </a>
              )
            )}
          </nav>

          <a
            href="https://github.com/madusha-dev-bit"
            target="_blank"
            rel="noreferrer"
            className="header-link"
          >
            GitHub ↗
          </a>
        </header>

        <main>
          <section className="hero" id="home">
            <div className="hero-content reveal">
              <p className="eyebrow">SOFTWARE ENGINEERING UNDERGRADUATE</p>

              <h1>
                Creating with
                <br />
                <span>purpose &amp; passion.</span>
              </h1>

              <p className="hero-description">
                Hi, I'm Madusha. I combine technology, creativity and
                problem-solving to build meaningful digital experiences.
              </p>

              <div className="hero-buttons">
                <a href="#projects" className="btn btn-primary">
                  Explore My Work ↗
                </a>
                <a href="/cv.pdf" download className="btn btn-outline">
                  Download CV ↓
                </a>
              </div>

              <div className="hero-socials">
                <a
                  href="https://github.com/madusha-dev-bit"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>
                <span>•</span>
                <a href="#contact">Get in touch ↗</a>
              </div>
            </div>

            <div className="hero-image-wrap reveal">
              <div className="image-frame">
                <img
                  src="https://raw.githubusercontent.com/madusha-dev-bit/madusha-portfolio/main/Madusha-Portfolio-Photo-1.png"
                  alt="Madusha"
                  className="profile-image"
                />
              </div>
              <div className="image-caption">
                <span>01 / CREATIVE MIND</span>
                <span>SOFTWARE × DESIGN</span>
              </div>
            </div>

            <div className="hero-bottom">
              <span>SCROLL TO EXPLORE</span>
              <span className="scroll-line"></span>
              <span>2026</span>
            </div>
          </section>

          <section className="about section" id="about">
            <div className="section-heading reveal">
              <span className="section-number">01 — ABOUT</span>
              <h2>
                A little about <span>me.</span>
              </h2>
            </div>

            <div className="about-grid">
              <div className="about-label reveal">
                <p>WHO I AM</p>
                <span>Curious mind. Creative soul.</span>
              </div>

              <div className="about-content reveal">
                <p className="about-main">
                  I'm a Software Engineering undergraduate at the University
                  of Colombo with an interest in building digital solutions
                  that are both useful and visually meaningful.
                </p>
                <p>
                  My journey combines software development with creativity. I
                  enjoy exploring new technologies, developing projects and
                  continuously improving my technical skills.
                </p>
                <p>
                  Alongside technology, I have a passion for fashion design
                  and creative ideas. I believe good design and good
                  technology can work together to create better experiences.
                </p>
              </div>
            </div>
          </section>

          <section className="skills section" id="skills">
            <div className="section-heading reveal">
              <span className="section-number">02 — EXPERTISE</span>
              <h2>
                Skills &amp; <span>interests.</span>
              </h2>
              <p>
                Technologies and creative skills I use while learning,
                building and exploring.
              </p>
            </div>

            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div className="skill-card reveal" key={skill}>
                  <span className="skill-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{skill}</h3>
                  <span className="skill-arrow">↗</span>
                </div>
              ))}
            </div>
          </section>

          <section className="projects section" id="projects">
            <div className="section-heading reveal">
              <span className="section-number">03 — SELECTED WORK</span>
              <h2>
                Projects I've <span>built.</span>
              </h2>
              <p>
                A collection of projects created while exploring software
                development and practical problem-solving. Select a project
                to explore its details.
              </p>
            </div>

            <div className="projects-list">
              {projects.map((project) => (
                <article
                  className="project-card reveal"
                  key={project.number}
                >
                  <div className="project-number">{project.number}</div>

                  <div className="project-info">
                    <span className="project-type">{project.type}</span>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>

                    <div className="tech-list">
                      {project.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>

                    <button
                      className="project-details-btn"
                      onClick={() => setSelectedProject(project)}
                    >
                      Explore Project Details <span>↗</span>
                    </button>
                  </div>

                  <button
                    className="project-link"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Explore ${project.name} details`}
                  >
                    ↗
                  </button>
                </article>
              ))}
            </div>

            <div className="github-more reveal">
              <a
                href="https://github.com/madusha-dev-bit"
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                Explore all projects on GitHub ↗
              </a>
            </div>
          </section>

          <section className="education section" id="education">
            <div className="section-heading reveal">
              <span className="section-number">04 — MY JOURNEY</span>
              <h2>
                Education &amp; <span>learning.</span>
              </h2>
            </div>

            <div className="education-list">
              {education.map((item, index) => (
                <div className="education-item reveal" key={item.institution}>
                  <div className="education-year">{item.year}</div>
                  <div className="education-details">
                    <span>0{index + 1} / EDUCATION</span>
                    <h3>{item.institution}</h3>
                    <h4>{item.qualification}</h4>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="contact section" id="contact">
            <div className="section-heading reveal">
              <span className="section-number">05 — CONTACT</span>
              <h2>
                Let's create something <span>meaningful.</span>
              </h2>
              <p>
                Have a project idea, opportunity or just want to connect? I'd
                love to hear from you.
              </p>
            </div>

            <div className="contact-grid">
              <div className="contact-info reveal">
                <span className="contact-label">GET IN TOUCH</span>
                <h3>
                  Let's start a
                  <br />
                  conversation.
                </h3>
                <a
                  href="mailto:madushakaviduni2002@gmail.com"
                  className="contact-email"
                >
                  madushakaviduni2002@gmail.com ↗
                </a>
                <a
                  href="https://github.com/madusha-dev-bit"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-social"
                >
                  GitHub ↗
                </a>
              </div>

              <form className="contact-form reveal" onSubmit={handleSubmit}>
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  required
                />

                <label htmlFor="contact-email">Your Email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  required
                />

                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="Message subject"
                  required
                />

                <label htmlFor="contact-message">Your Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Write your message here..."
                  rows="5"
                  required
                ></textarea>

                <input
                  type="hidden"
                  name="_subject"
                  value="New Portfolio Contact Message"
                />

                <button
                  type="submit"
                  className="btn btn-primary submit-btn"
                  disabled={sending}
                >
                  {sending ? "Sending..." : "Send Message ↗"}
                </button>

                {formStatus && (
                  <p className="form-status" role="status">
                    {formStatus}
                  </p>
                )}
              </form>
            </div>
          </section>
        </main>

        <footer className="footer">
          <a href="#home" className="footer-logo">
            M<span>.</span>
          </a>
          <p>Designed &amp; developed by Madusha.</p>
          <a href="#home" className="back-top">
            BACK TO TOP ↑
          </a>
        </footer>
      </div>

      {selectedProject && (
        <div
          className="project-modal-overlay"
          onClick={() => setSelectedProject(null)}
          role="presentation"
        >
          <div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              ×
            </button>

            <span className="modal-eyebrow">
              PROJECT {selectedProject.number} / PORTFOLIO
            </span>

            <span className="modal-category">{selectedProject.type}</span>

            <h2 id="project-modal-title">{selectedProject.name}</h2>

            <p className="modal-overview">{selectedProject.overview}</p>

            <div className="modal-divider"></div>

            <div className="modal-section">
              <h3>Purpose</h3>
              <p>{selectedProject.purpose}</p>
            </div>

            <div className="modal-section">
              <h3>Main Features</h3>
              <ul>
                {selectedProject.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>

            <div className="modal-section">
              <h3>Technologies</h3>
              <div className="tech-list modal-tech-list">
                {selectedProject.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>

            <div className="modal-status">
              <span>PROJECT STATUS</span>
              <strong>{selectedProject.status}</strong>
            </div>

            <div className="modal-actions">
              <a
                href={selectedProject.link}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                GitHub Profile ↗
              </a>

              <button
                className="btn btn-outline"
                onClick={() => setSelectedProject(null)}
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap');

        :root {
          --bg:#0b0a0c;
          --surface:#131115;
          --surface-light:#19151a;
          --pink:#d9a1b8;
          --pink-light:#efc4d4;
          --pink-muted:#aa788e;
          --white:#f5f0f2;
          --muted:#a59ba1;
          --border:rgba(217,161,184,.18);
        }

        * {
          margin:0;
          padding:0;
          box-sizing:border-box;
          scroll-behavior:smooth;
        }

        body {
          background:var(--bg);
          color:var(--white);
          font-family:'DM Sans',sans-serif;
        }

        a {
          color:inherit;
          text-decoration:none;
        }

        button,input,textarea {
          font:inherit;
        }

        button {
          cursor:pointer;
        }

        .portfolio {
          overflow:hidden;
          background:radial-gradient(ellipse at 85% 5%,rgba(150,85,115,.09),transparent 35%),var(--bg);
        }

        .header {
          height:82px;
          padding:0 8%;
          display:flex;
          align-items:center;
          justify-content:space-between;
          position:sticky;
          top:0;
          z-index:100;
          background:rgba(11,10,12,.92);
          backdrop-filter:blur(18px);
          border-bottom:1px solid var(--border);
        }

        .logo,.footer-logo {
          font-family:'Playfair Display',serif;
          font-size:34px;
          font-weight:700;
        }

        .logo span,.footer-logo span {
          color:var(--pink);
        }

        .nav {
          display:flex;
          align-items:center;
          gap:28px;
        }

        .nav a {
          color:var(--muted);
          font-size:12px;
          transition:.3s;
        }

        .nav a:hover {
          color:var(--pink-light);
        }

        .header-link {
          border:1px solid var(--border);
          padding:11px 19px;
          color:var(--pink-light);
          font-size:12px;
          transition:.3s;
        }

        .header-link:hover {
          background:var(--pink);
          color:var(--bg);
        }

        .menu-toggle {
          display:none;
          background:none;
          border:0;
          color:var(--pink);
          font-size:24px;
        }

        .hero {
          min-height:700px;
          padding:110px 12% 90px;
          display:grid;
          grid-template-columns:1.2fr .8fr;
          align-items:center;
          gap:70px;
          position:relative;
        }

        .eyebrow,.section-number,.contact-label {
          color:var(--pink);
          font-size:10px;
          letter-spacing:3px;
          font-weight:600;
        }

        .hero h1 {
          font-family:'Playfair Display',serif;
          font-size:clamp(45px,6vw,76px);
          line-height:1.12;
          font-weight:500;
          margin:25px 0;
        }

        .hero h1 span,.section-heading h2 span {
          color:var(--pink);
          font-style:italic;
        }

        .hero-description {
          max-width:470px;
          color:var(--muted);
          font-size:14px;
          line-height:2;
        }

        .hero-buttons {
          display:flex;
          flex-wrap:wrap;
          gap:15px;
          margin-top:35px;
        }

        .btn {
          display:inline-flex;
          justify-content:center;
          align-items:center;
          padding:15px 23px;
          font-size:11px;
          letter-spacing:1px;
          border:1px solid var(--pink);
          transition:.3s;
        }

        .btn-primary {
          background:var(--pink);
          color:#160e13;
        }

        .btn-primary:hover {
          background:var(--pink-light);
          transform:translateY(-3px);
        }

        .btn-outline {
          color:var(--pink-light);
          background:transparent;
        }

        .btn-outline:hover {
          background:var(--pink);
          color:var(--bg);
        }

        .hero-socials {
          display:flex;
          align-items:center;
          gap:16px;
          margin-top:40px;
          color:var(--muted);
          font-size:11px;
        }

        .hero-socials a:hover {
          color:var(--pink);
        }

        .hero-image-wrap {
          max-width:340px;
          justify-self:center;
          width:100%;
          position:relative;
        }

        .image-frame {
          padding:12px;
          border:1px solid rgba(217,161,184,.4);
          position:relative;
        }

        .image-frame:before {
          content:"";
          position:absolute;
          inset:-15px 15px 15px -15px;
          border:1px solid var(--border);
          z-index:0;
        }

        .profile-image {
          width:100%;
          height:430px;
          object-fit:cover;
          object-position:center;
          display:block;
          position:relative;
          z-index:1;
          filter:saturate(.78);
        }

        .image-caption {
          display:flex;
          justify-content:space-between;
          margin-top:20px;
          color:var(--pink-muted);
          font-size:9px;
          letter-spacing:1.5px;
        }

        .hero-bottom {
          position:absolute;
          bottom:30px;
          left:12%;
          right:12%;
          display:flex;
          align-items:center;
          gap:18px;
          color:var(--muted);
          font-size:9px;
          letter-spacing:2px;
        }

        .scroll-line {
          height:1px;
          width:70px;
          background:var(--pink-muted);
        }

        .section {
          padding:110px 12%;
          border-top:1px solid var(--border);
        }

        .section-heading {
          margin-bottom:55px;
        }

        .section-heading h2 {
          font-family:'Playfair Display',serif;
          font-size:clamp(36px,5vw,55px);
          font-weight:500;
          margin-top:18px;
        }

        .section-heading>p {
          color:var(--muted);
          font-size:13px;
          line-height:1.9;
          margin-top:15px;
          max-width:550px;
        }

        .about-grid {
          display:grid;
          grid-template-columns:.7fr 1.3fr;
          gap:70px;
        }

        .about-label p {
          color:var(--pink);
          font-size:11px;
          letter-spacing:2px;
          margin-bottom:12px;
        }

        .about-label span {
          color:var(--muted);
          font-size:12px;
        }

        .about-content p {
          color:var(--muted);
          font-size:14px;
          line-height:2.1;
          margin-bottom:20px;
        }

        .about-content .about-main {
          color:var(--white);
          font-family:'Playfair Display',serif;
          font-size:25px;
          line-height:1.7;
        }

        .skills,.education {
          background:rgba(255,255,255,.012);
        }

        .skills-grid {
          display:grid;
          grid-template-columns:repeat(4,1fr);
          border-top:1px solid var(--border);
          border-left:1px solid var(--border);
        }

        .skill-card {
          min-height:150px;
          padding:25px;
          border-right:1px solid var(--border);
          border-bottom:1px solid var(--border);
          position:relative;
          transition:.3s;
        }

        .skill-card:hover {
          background:var(--surface-light);
          transform:translateY(-4px);
        }

        .skill-number {
          color:var(--pink-muted);
          font-size:10px;
        }

        .skill-card h3 {
          font-family:'Playfair Display',serif;
          font-size:19px;
          font-weight:500;
          margin-top:35px;
        }

        .skill-arrow {
          position:absolute;
          right:20px;
          top:20px;
          color:var(--pink);
        }

        .projects-list {
          border-top:1px solid var(--border);
        }

        .project-card {
          display:grid;
          grid-template-columns:70px 1fr 50px;
          gap:30px;
          padding:40px 15px;
          border-bottom:1px solid var(--border);
          align-items:start;
          transition:.3s;
        }

        .project-card:hover {
          background:rgba(217,161,184,.035);
          padding-left:25px;
        }

        .project-number {
          color:var(--pink);
          font-family:'Playfair Display',serif;
          font-size:24px;
        }

        .project-type {
          color:var(--pink-muted);
          font-size:9px;
          letter-spacing:2px;
        }

        .project-info h3 {
          font-family:'Playfair Display',serif;
          font-size:32px;
          font-weight:500;
          margin:12px 0;
        }

        .project-info p {
          color:var(--muted);
          font-size:13px;
          line-height:1.9;
          max-width:650px;
        }

        .tech-list {
          display:flex;
          flex-wrap:wrap;
          gap:9px;
          margin-top:20px;
        }

        .tech-list span {
          padding:7px 12px;
          border:1px solid var(--border);
          color:var(--pink-light);
          font-size:10px;
        }

        .project-link {
          width:42px;
          height:42px;
          border:1px solid var(--border);
          display:grid;
          place-items:center;
          color:var(--pink);
          background:transparent;
          transition:.3s;
        }

        .project-link:hover {
          background:var(--pink);
          color:var(--bg);
        }

        .project-details-btn {
          display:inline-flex;
          align-items:center;
          gap:12px;
          margin-top:22px;
          padding:11px 0;
          border:0;
          border-bottom:1px solid var(--pink-muted);
          color:var(--pink-light);
          background:transparent;
          font-size:11px;
          letter-spacing:.5px;
          transition:.3s;
        }

        .project-details-btn span {
          color:var(--pink);
          font-size:16px;
        }

        .project-details-btn:hover {
          color:var(--white);
          gap:18px;
        }

        .github-more {
          margin-top:35px;
        }

        .text-link {
          color:var(--pink);
          font-size:12px;
          border-bottom:1px solid var(--pink-muted);
          padding-bottom:8px;
        }

        /* PROJECT DETAILS POPUP */

        .project-modal-overlay {
          position:fixed;
          inset:0;
          z-index:1000;
          background:rgba(0,0,0,.82);
          backdrop-filter:blur(12px);
          display:flex;
          justify-content:center;
          align-items:center;
          padding:25px;
          overflow-y:auto;
          animation:modalFade .25s ease;
        }

        .project-modal {
          position:relative;
          width:100%;
          max-width:700px;
          max-height:90vh;
          overflow-y:auto;
          padding:50px;
          background:linear-gradient(145deg,#19141a,#100e12);
          border:1px solid rgba(217,161,184,.35);
          box-shadow:0 25px 100px rgba(0,0,0,.6);
          animation:modalSlide .3s ease;
        }

        .modal-close {
          position:absolute;
          top:18px;
          right:22px;
          width:38px;
          height:38px;
          border:1px solid var(--border);
          background:transparent;
          color:var(--pink-light);
          font-size:25px;
          transition:.3s;
        }

        .modal-close:hover {
          background:var(--pink);
          color:var(--bg);
        }

        .modal-eyebrow {
          display:block;
          color:var(--pink-muted);
          font-size:9px;
          letter-spacing:2.5px;
          margin-bottom:30px;
        }

        .modal-category {
          display:block;
          color:var(--pink);
          font-size:9px;
          letter-spacing:2px;
          margin-bottom:12px;
        }

        .project-modal h2 {
          font-family:'Playfair Display',serif;
          font-size:clamp(35px,6vw,48px);
          font-weight:500;
          color:var(--white);
          margin-bottom:18px;
        }

        .modal-overview {
          color:var(--muted);
          font-size:13px;
          line-height:2;
        }

        .modal-divider {
          height:1px;
          background:var(--border);
          margin:30px 0;
        }

        .modal-section {
          margin-bottom:27px;
        }

        .modal-section h3 {
          color:var(--pink-light);
          font-family:'Playfair Display',serif;
          font-size:20px;
          font-weight:500;
          margin-bottom:13px;
        }

        .modal-section p {
          color:var(--muted);
          font-size:12px;
          line-height:1.9;
        }

        .modal-section ul {
          list-style:none;
          display:grid;
          gap:12px;
        }

        .modal-section li {
          position:relative;
          padding-left:20px;
          color:var(--muted);
          font-size:12px;
          line-height:1.7;
        }

        .modal-section li:before {
          content:"✦";
          position:absolute;
          left:0;
          color:var(--pink);
        }

        .modal-tech-list {
          margin-top:12px;
        }

        .modal-status {
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:15px;
          padding:17px 0;
          margin-top:30px;
          border-top:1px solid var(--border);
          border-bottom:1px solid var(--border);
        }

        .modal-status span {
          color:var(--pink-muted);
          font-size:9px;
          letter-spacing:2px;
        }

        .modal-status strong {
          color:var(--pink-light);
          font-size:11px;
          font-weight:600;
        }

        .modal-actions {
          display:flex;
          flex-wrap:wrap;
          gap:12px;
          margin-top:28px;
        }

        @keyframes modalFade {
          from { opacity:0; }
          to { opacity:1; }
        }

        @keyframes modalSlide {
          from { opacity:0; transform:translateY(20px); }
          to { opacity:1; transform:translateY(0); }
        }

        .education-list {
          border-top:1px solid var(--border);
        }

        .education-item {
          display:grid;
          grid-template-columns:180px 1fr;
          gap:40px;
          padding:35px 0;
          border-bottom:1px solid var(--border);
        }

        .education-year {
          color:var(--pink);
          font-size:10px;
          letter-spacing:2px;
        }

        .education-details>span {
          color:var(--pink-muted);
          font-size:9px;
          letter-spacing:2px;
        }

        .education-details h3 {
          font-family:'Playfair Display',serif;
          font-size:25px;
          font-weight:500;
          margin:12px 0 7px;
        }

        .education-details h4 {
          color:var(--pink-light);
          font-size:13px;
          font-weight:500;
        }

        .education-details p {
          color:var(--muted);
          font-size:12px;
          line-height:1.8;
          margin-top:12px;
        }

        .contact-grid {
          display:grid;
          grid-template-columns:1fr 1fr;
          gap:80px;
        }

        .contact-info h3 {
          font-family:'Playfair Display',serif;
          font-size:35px;
          font-weight:500;
          line-height:1.5;
          margin:25px 0;
        }

        .contact-email {
          display:block;
          color:var(--pink);
          font-size:12px;
          margin:30px 0 20px;
          overflow-wrap:anywhere;
        }

        .contact-social {
          color:var(--muted);
          font-size:12px;
        }

        .contact-form {
          display:flex;
          flex-direction:column;
          gap:12px;
        }

        .contact-form label {
          color:var(--pink-light);
          font-size:11px;
          margin-top:10px;
        }

        .contact-form input,.contact-form textarea {
          width:100%;
          padding:15px;
          color:var(--white);
          background:var(--surface);
          border:1px solid var(--border);
          outline:none;
          resize:vertical;
          font-size:12px;
          transition:.3s;
        }

        .contact-form input:focus,.contact-form textarea:focus {
          border-color:var(--pink);
        }

        .contact-form input::placeholder,.contact-form textarea::placeholder {
          color:#71676d;
        }

        .submit-btn {
          margin-top:12px;
          border:0;
        }

        .submit-btn:disabled {
          opacity:.6;
          cursor:not-allowed;
        }

        .form-status {
          color:var(--pink-light);
          font-size:12px;
          line-height:1.7;
        }

        .footer {
          padding:35px 12%;
          border-top:1px solid var(--border);
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:20px;
        }

        .footer-logo {
          font-size:27px;
        }

        .footer p,.back-top {
          color:var(--muted);
          font-size:10px;
        }

        .back-top {
          letter-spacing:1px;
        }

        .reveal {
          opacity:0;
          transform:translateY(25px);
          transition:opacity .8s ease,transform .8s ease;
        }

        .reveal.visible {
          opacity:1;
          transform:translateY(0);
        }

        @media(max-width:900px) {
          .header {
            padding:0 6%;
          }

          .nav {
            gap:15px;
          }

          .hero {
            padding-left:8%;
            padding-right:8%;
            gap:35px;
          }

          .section {
            padding:90px 8%;
          }

          .skills-grid {
            grid-template-columns:repeat(2,1fr);
          }

          .contact-grid {
            gap:40px;
          }
        }

        @media(max-width:650px) {
          .header {
            height:70px;
          }

          .menu-toggle {
            display:block;
            margin-left:auto;
            margin-right:20px;
          }

          .header-link {
            padding:9px 12px;
          }

          .nav {
            position:absolute;
            top:70px;
            left:0;
            right:0;
            padding:25px 7%;
            background:#100d11;
            border-bottom:1px solid var(--border);
            display:none;
            flex-direction:column;
            align-items:flex-start;
            gap:22px;
          }

          .nav.active {
            display:flex;
          }

          .nav a {
            font-size:13px;
          }

          .hero {
            grid-template-columns:1fr;
            padding:85px 7% 90px;
            gap:60px;
          }

          .hero h1 {
            font-size:48px;
          }

          .hero-image-wrap {
            max-width:290px;
          }

          .profile-image {
            height:360px;
          }

          .hero-bottom {
            left:7%;
            right:7%;
          }

          .section {
            padding:75px 7%;
          }

          .section-heading {
            margin-bottom:38px;
          }

          .about-grid {
            grid-template-columns:1fr;
            gap:30px;
          }

          .about-content .about-main {
            font-size:21px;
          }

          .skills-grid {
            grid-template-columns:repeat(2,1fr);
          }

          .skill-card {
            min-height:125px;
            padding:18px;
          }

          .skill-card h3 {
            font-size:16px;
            margin-top:27px;
          }

          .project-card {
            grid-template-columns:35px 1fr 35px;
            gap:12px;
            padding:30px 5px;
          }

          .project-info h3 {
            font-size:26px;
          }

          .project-info p {
            font-size:12px;
          }

          .project-link {
            width:34px;
            height:34px;
          }

          .project-modal-overlay {
            padding:12px;
            align-items:center;
          }

          .project-modal {
            padding:35px 23px;
            max-height:92vh;
          }

          .modal-close {
            top:12px;
            right:12px;
          }

          .modal-eyebrow {
            padding-right:35px;
          }

          .modal-actions .btn {
            flex:1;
            padding:13px 12px;
          }

          .education-item {
            grid-template-columns:1fr;
            gap:15px;
          }

          .contact-grid {
            grid-template-columns:1fr;
            gap:45px;
          }

          .footer {
            padding:30px 7%;
            flex-wrap:wrap;
          }

          .footer p {
            order:3;
            width:100%;
          }
        }

        @media(prefers-reduced-motion:reduce) {
          *,*::before,*::after {
            scroll-behavior:auto!important;
            transition-duration:.01ms!important;
            animation-duration:.01ms!important;
          }
        }
      `}</style>
    </>
  );
}

export default App;
