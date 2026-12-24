
import React, { useEffect, useState } from "react";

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
  const [menuOpen, setMenuOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [formStatus, setFormStatus] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    setSending(true);
    setFormStatus("");

    try {
      const response = await fetch(
        "https://formsubmit.app/f/a9fkpyuhes",
        {
          method: "POST",
          body: new FormData(form),
          headers: {
            Accept: "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setFormStatus(
        "Thank you! Your message has been sent successfully."
      );
      form.reset();
    } catch (error) {
      setFormStatus(
        "Message could not be sent. Please try again or email me directly."
      );
    } finally {
      setSending(false);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap');

        * { margin: 0; padding: 0; box-sizing: border-box; }

        html {
          scroll-behavior: smooth;
          scroll-padding-top: 90px;
        }

        body {
          background: #080a16;
          color: #f4f1ff;
          font-family: 'DM Sans', sans-serif;
          overflow-x: hidden;
        }

        a { color: inherit; text-decoration: none; }

        button, input, textarea {
          font-family: inherit;
        }

        .app {
          overflow: hidden;
          position: relative;
          isolation: isolate;
        }

        .container {
          width: min(1100px, 90%);
          margin: auto;
        }

        /* Animated background effects */

        .background-glow {
          position: fixed;
          width: 420px;
          height: 420px;
          border-radius: 50%;
          filter: blur(110px);
          opacity: .13;
          pointer-events: none;
          z-index: -1;
          animation: glowMove 12s ease-in-out infinite alternate;
        }

        .glow-one {
          background: #8657ec;
          top: 10%;
          left: -220px;
        }

        .glow-two {
          background: #4269df;
          right: -220px;
          top: 55%;
          animation-delay: 3s;
        }

        @keyframes glowMove {
          from { transform: translate(0, 0) scale(.9); }
          to { transform: translate(80px, 50px) scale(1.2); }
        }

        /* Navigation */

        nav {
          position: sticky;
          top: 0;
          z-index: 100;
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
          align-items: center;
        }

        .nav-links a {
          transition: .3s;
        }

        .nav-links a:hover {
          color: #c4a9ff;
          transform: translateY(-2px);
        }

        .menu-toggle {
          display: none;
          color: white;
          background: transparent;
          border: 1px solid rgba(190,165,255,.25);
          border-radius: 8px;
          padding: 7px 12px;
          font-size: 22px;
          cursor: pointer;
        }

        /* Hero */

        .hero {
          min-height: 650px;
          display: flex;
          align-items: center;
          position: relative;
          background:
            linear-gradient(
              90deg,
              rgba(8,10,22,.96),
              rgba(8,10,22,.82),
              rgba(8,10,22,.93)
            ),
            url('https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=2000&q=85');
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
        }

        .hero::before {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          background:
            radial-gradient(
              ellipse at 80% 40%,
              rgba(117,76,202,.28),
              transparent 42%
            ),
            radial-gradient(
              ellipse at 10% 90%,
              rgba(76,91,184,.18),
              transparent 38%
            );
        }

        .hero-content {
          max-width: 780px;
          padding: 100px 0;
          position: relative;
          z-index: 1;
          animation: heroEnter 1s ease both;
        }

        @keyframes heroEnter {
          from {
            opacity: 0;
            transform: translateY(35px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .profile-photo {
          width: 165px;
          height: 165px;
          object-fit: cover;
          object-position: center 25%;
          border-radius: 50%;
          border: 4px solid rgba(190,165,255,.65);
          box-shadow:
            0 0 25px rgba(153,117,245,.3),
            0 0 65px rgba(153,117,245,.12);
          margin-bottom: 30px;
          animation: photoFloat 5s ease-in-out infinite;
          transition: .4s;
        }

        .profile-photo:hover {
          transform: scale(1.06);
          box-shadow: 0 0 50px rgba(153,117,245,.5);
        }

        @keyframes photoFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-9px); }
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
          background-clip: text;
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
          transition: .3s;
          display: inline-block;
          cursor: pointer;
        }

        .btn-primary {
          background: linear-gradient(110deg, #a88bfa, #795bd0);
          color: white;
          box-shadow: 0 8px 30px rgba(133,99,222,.2);
        }

        .btn-secondary {
          border: 1px solid #51476e;
          color: #e5ddff;
          background: rgba(15,13,30,.25);
        }

        .btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 30px rgba(133,99,222,.25);
        }

        /* Sections */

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

        /* About */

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
          transition: .3s;
        }

        .about-card:hover {
          transform: translateY(-5px);
          border-color: #a98cf2;
          box-shadow: 0 15px 40px rgba(0,0,0,.2);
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

        /* Skills */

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
          transition: .3s;
        }

        .skill:hover {
          border-color: #a98cf2;
          transform: translateY(-5px);
          background: #19172d;
          box-shadow: 0 10px 25px rgba(133,99,222,.13);
        }

        /* Projects */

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
          transition: .35s;
          position: relative;
          overflow: hidden;
        }

        .project::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, #a98cf2, #5146a5);
          transform: scaleX(0);
          transform-origin: left;
          transition: .35s;
        }

        .project:hover::before {
          transform: scaleX(1);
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

        /* Education */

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
          transition: .3s;
        }

        .education-item:hover {
          transform: translateX(6px);
          background: #17162b;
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

        /* Contact */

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

        .contact-form {
          width: min(600px, 100%);
          margin: 35px auto 0;
          padding: 25px;
          text-align: left;
          border: 1px solid rgba(190,165,255,.15);
          background: rgba(8,10,22,.65);
          border-radius: 13px;
        }

        .contact-form label {
          display: block;
          color: #dcd3f5;
          font-size: 12px;
          margin-bottom: 8px;
        }

        .contact-form input,
        .contact-form textarea {
          display: block;
          width: 100%;
          padding: 14px;
          margin-bottom: 18px;
          color: white;
          background: #0b0d1b;
          border: 1px solid rgba(190,165,255,.2);
          border-radius: 7px;
          outline: none;
          font-size: 13px;
          transition: .3s;
        }

        .contact-form input:focus,
        .contact-form textarea:focus {
          border-color: #a98cf2;
          box-shadow: 0 0 0 3px rgba(169,140,242,.1);
        }

        .contact-form textarea {
          min-height: 130px;
          resize: vertical;
        }

        .contact-form button {
          width: 100%;
          border: none;
        }

        .contact-form button:disabled {
          opacity: .6;
          cursor: not-allowed;
          transform: none;
        }

        .form-status {
          margin-top: 16px;
          font-size: 13px;
          line-height: 1.7;
          color: #c9b8f4;
          text-align: center;
        }

        .contact-email {
          display: inline-block;
          margin-top: 20px;
          color: #c9b8f4;
          font-size: 13px;
        }

        .contact-email:hover {
          color: white;
        }

        /* Footer */

        footer {
          padding: 27px 0;
          text-align: center;
          border-top: 1px solid rgba(190,165,255,.12);
          color: #858197;
          font-size: 12px;
        }

        footer span { color: #b69aff; }

        /* Scroll animations */

        .reveal {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity .75s ease, transform .75s ease;
        }

        .reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* Mobile */

        @media(max-width: 760px) {
          .nav-inner {
            min-height: 70px;
            flex-direction: row;
            padding: 12px 0;
            position: relative;
          }

          .menu-toggle {
            display: block;
          }

          .nav-links {
            display: none;
            position: absolute;
            top: 70px;
            left: 0;
            right: 0;
            padding: 22px;
            background: rgba(12,13,30,.98);
            border: 1px solid rgba(190,165,255,.15);
            border-radius: 0 0 12px 12px;
            flex-direction: column;
            align-items: stretch;
            gap: 18px;
            font-size: 13px;
          }

          .nav-links.open {
            display: flex;
            animation: menuEnter .25s ease;
          }

          @keyframes menuEnter {
            from {
              opacity: 0;
              transform: translateY(-8px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .hero {
            min-height: 570px;
            background-attachment: scroll;
          }

          .hero-content { padding: 85px 0; }
          .hero-description { font-size: 14px; }
          .profile-photo { width: 135px; height: 135px; }
          section { padding: 75px 0; }
          .about-grid { grid-template-columns: 1fr; gap: 30px; }
          .skills-grid { grid-template-columns: repeat(2, 1fr); }
          .projects-grid { grid-template-columns: 1fr; }
          .contact-form { padding: 20px; }
        }

        @media(max-width: 420px) {
          h1 {
            font-size: 48px;
          }

          .buttons {
            flex-direction: column;
            align-items: stretch;
          }

          .buttons .btn {
            text-align: center;
          }

          .contact-box {
            padding: 45px 16px;
          }
        }

        @media(prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      <div className="app">
        <div className="background-glow glow-one"></div>
        <div className="background-glow glow-two"></div>

        <nav>
          <div className="container nav-inner">
            <a className="logo" href="#home" onClick={closeMenu}>
              MADUSHA<span>.</span>
            </a>

            <button
              className="menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? "×" : "☰"}
            </button>

            <div className={`nav-links ${menuOpen ? "open" : ""}`}>
              <a href="#home" onClick={closeMenu}>Home</a>
              <a href="#about" onClick={closeMenu}>About</a>
              <a href="#skills" onClick={closeMenu}>Skills</a>
              <a href="#projects" onClick={closeMenu}>Projects</a>
              <a href="#education" onClick={closeMenu}>Education</a>
              <a href="#contact" onClick={closeMenu}>Contact</a>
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

        <section id="about" className="reveal">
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

        <section id="skills" className="reveal">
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

        <section id="projects" className="reveal">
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

        <section id="education" className="reveal">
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

        <section id="contact" className="reveal">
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

              <form
                className="contact-form"
                onSubmit={handleSubmit}
              >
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
                  required
                ></textarea>

                <input
                  type="hidden"
                  name="_subject"
                  value="New Portfolio Contact Message"
                />

                <button
                  type="submit"
                  className="btn btn-primary"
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

              <a
                className="contact-email"
                href="mailto:madushakaviduni2002@gmail.com"
              >
                madushakaviduni2002@gmail.com
              </a>
            </div>
          </div>
        </section>

        <footer>
          © {new Date().getFullYear()} Madusha. Designed with{" "}
          <span>creativity.</span>
        </footer>
      </div>
    </>
  );
}
