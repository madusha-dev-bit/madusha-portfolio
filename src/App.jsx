
import React, { useState } from "react";

const ENDPOINT = "https://formsubmit.app/f/a9fkpyuhes";
const PHOTO = "https://raw.githubusercontent.com/madusha-dev-bit/madusha-portfolio/main/Madusha-Portfolio-Photo-1.png";

const skills = [
  "HTML & CSS", "JavaScript", "React", "Python",
  "Database", "Git & GitHub", "UI Design", "Fashion Design"
];

const projects = [
  {
    number: "01",
    name: "QueueSmart",
    type: "SMART QUEUE MANAGEMENT",
    description: "A digital queue management system designed to improve customer flow and reduce waiting time.",
    tags: ["React", "Firebase", "JavaScript"]
  },
  {
    number: "02",
    name: "DocuVault",
    type: "DOCUMENT MANAGEMENT",
    description: "A simple document management application to organize and manage important digital documents.",
    tags: ["HTML", "CSS", "JavaScript"]
  },
  {
    number: "03",
    name: "UniLMS",
    type: "UNIVERSITY LEARNING SYSTEM",
    description: "A university learning management platform for students, academic resources and administration.",
    tags: ["Firebase", "JavaScript", "Database"]
  }
];

const education = [
  {
    year: "UNDERGRADUATE",
    title: "University of Colombo",
    subtitle: "Bachelor of Information Technology",
    description: "Undergraduate studies in Information Technology."
  },
  {
    year: "CERTIFICATE",
    title: "University of Moratuwa",
    subtitle: "Python for Beginners",
    description: "Certificate course in Python programming."
  },
  {
    year: "DIPLOMA",
    title: "Alison",
    subtitle: "Diploma in Fashion Design",
    description: "Completed diploma in Fashion Design."
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [sending, setSending] = useState(false);

  const navItems = ["Home", "About", "Skills", "Projects", "Education", "Contact"];

  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    setFormStatus("");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" }
      });

      if (response.ok) {
        setFormStatus("Thank you! Your message has been sent.");
        form.reset();
      } else {
        setFormStatus("Message could not be sent. Please try again.");
      }
    } catch {
      setFormStatus("Connection error. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="portfolio">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap');

        :root {
          font-family: 'DM Sans', sans-serif;
          color: #f5f1ff;
          background: #080b24;
          font-synthesis: none;
          text-rendering: optimizeLegibility;
        }

        * { box-sizing: border-box; }

        html {
          scroll-behavior: smooth;
          scroll-padding-top: 85px;
        }

        body {
          margin: 0;
          min-width: 320px;
          background: #080b24;
        }

        button, input, textarea { font: inherit; }

        .portfolio {
          min-height: 100vh;
          overflow: hidden;
          position: relative;
          background:
            radial-gradient(ellipse at 12% 12%, rgba(103, 76, 190, .20), transparent 35%),
            radial-gradient(ellipse at 90% 45%, rgba(211, 119, 184, .12), transparent 32%),
            #080b24;
        }

        .portfolio::before {
          content: "";
          position: fixed;
          inset: 0;
          pointer-events: none;
          opacity: .13;
          background-image: radial-gradient(#fff 1px, transparent 1px);
          background-size: 42px 42px;
          z-index: 0;
        }

        .site-header {
          position: sticky;
          top: 0;
          z-index: 20;
          background: rgba(8, 11, 36, .88);
          backdrop-filter: blur(18px);
          border-bottom: 1px solid rgba(255,255,255,.09);
        }

        .nav-wrap {
          max-width: 1160px;
          margin: auto;
          padding: 16px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }

        .brand {
          color: #fff;
          text-decoration: none;
          font-family: 'Playfair Display', serif;
          font-size: 25px;
          font-weight: 700;
        }

        .brand span { color: #e9a8d2; }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 23px;
        }

        .nav-links a {
          color: #c7c4db;
          text-decoration: none;
          font-size: 12px;
          transition: .25s;
        }

        .nav-links a:hover { color: #f2b7df; }

        .menu-button {
          display: none;
          color: white;
          background: transparent;
          border: 1px solid #494267;
          border-radius: 9px;
          padding: 8px 12px;
          font-size: 20px;
        }

        .hero {
          min-height: 660px;
          max-width: 1160px;
          margin: auto;
          padding: 95px 24px 80px;
          display: grid;
          grid-template-columns: 1.2fr .8fr;
          align-items: center;
          gap: 50px;
          position: relative;
          z-index: 1;
        }

        .eyebrow {
          color: #e9a8d2;
          font-size: 11px;
          letter-spacing: 4px;
          font-weight: 700;
          text-transform: uppercase;
        }

        .hero h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(52px, 8vw, 90px);
          line-height: 1.04;
          margin: 22px 0;
          letter-spacing: -2px;
        }

        .hero h1 span {
          display: block;
          color: #e9a8d2;
        }

        .hero-description {
          max-width: 520px;
          color: #b9b7ce;
          font-size: 16px;
          line-height: 1.9;
        }

        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-top: 32px;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 13px 23px;
          border-radius: 30px;
          text-decoration: none;
          font-size: 13px;
          font-weight: 700;
          transition: .25s;
        }

        .btn-primary {
          color: #171025;
          background: linear-gradient(120deg, #efb5d9, #b9a4ff);
          box-shadow: 0 8px 28px rgba(204, 145, 215, .19);
        }

        .btn-outline {
          color: #f3d7eb;
          border: 1px solid #88729f;
        }

        .btn:hover { transform: translateY(-3px); }

        .photo-area {
          display: flex;
          justify-content: center;
          position: relative;
        }

        .photo-frame {
          width: min(340px, 80vw);
          height: 420px;
          padding: 9px;
          border-radius: 180px 180px 35px 35px;
          background: linear-gradient(145deg, #efb5d9, #9d83e8, #554a91);
          box-shadow: 0 20px 75px rgba(170, 119, 211, .22);
          animation: floatPhoto 5s ease-in-out infinite;
        }

        .photo-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
          border-radius: 175px 175px 28px 28px;
          display: block;
          background: #211b3d;
        }

        .photo-caption {
          position: absolute;
          bottom: 22px;
          right: -12px;
          padding: 13px 19px;
          border: 1px solid rgba(255,255,255,.15);
          border-radius: 14px;
          background: rgba(25, 20, 54, .92);
          color: #f1c3e0;
          font-size: 12px;
          box-shadow: 0 10px 30px #0005;
        }

        @keyframes floatPhoto {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }

        .floating {
          position: fixed;
          pointer-events: none;
          z-index: 2;
          opacity: .7;
          animation: drift linear infinite;
        }

        .butterfly { font-size: 23px; }
        .flower { font-size: 19px; }
        .sparkle { font-size: 17px; color: #f5c8e7; }

        @keyframes drift {
          0% { transform: translateY(110vh) rotate(0deg); }
          100% { transform: translateY(-15vh) rotate(360deg); }
        }

        .floating:nth-child(1) { left: 5%; animation-duration: 19s; }
        .floating:nth-child(2) { left: 20%; animation-duration: 24s; animation-delay: -8s; }
        .floating:nth-child(3) { left: 42%; animation-duration: 21s; animation-delay: -4s; }
        .floating:nth-child(4) { left: 68%; animation-duration: 26s; animation-delay: -12s; }
        .floating:nth-child(5) { left: 88%; animation-duration: 20s; animation-delay: -5s; }
        .floating:nth-child(6) { left: 56%; animation-duration: 23s; animation-delay: -15s; }

        .section {
          max-width: 1160px;
          margin: auto;
          padding: 90px 24px;
          position: relative;
          z-index: 1;
        }

        .section-heading {
          text-align: center;
          margin-bottom: 48px;
        }

        .section-heading h2 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(35px, 5vw, 49px);
          margin: 12px 0;
        }

        .section-heading p {
          color: #aaa7c2;
          font-size: 14px;
        }

        .accent { color: #e9a8d2; }

        .about-card {
          max-width: 850px;
          margin: auto;
          padding: 38px;
          border: 1px solid rgba(221, 180, 233, .2);
          border-radius: 24px;
          background: linear-gradient(135deg, rgba(40, 34, 78, .8), rgba(22, 21, 54, .8));
          box-shadow: 0 20px 60px #0002;
        }

        .about-card p {
          color: #c5c1d8;
          line-height: 2;
          font-size: 15px;
        }

        .about-highlight {
          color: #efb5d9;
          font-weight: 700;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }

        .skill {
          text-align: center;
          padding: 24px 12px;
          border-radius: 16px;
          color: #e8d9f2;
          font-size: 13px;
          background: rgba(39, 34, 77, .72);
          border: 1px solid rgba(202, 159, 225, .16);
          transition: .25s;
        }

        .skill:hover {
          transform: translateY(-6px);
          border-color: #e9a8d2;
          background: rgba(91, 62, 119, .5);
        }

        .skill-icon {
          display: block;
          font-size: 25px;
          margin-bottom: 12px;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .project-card {
          padding: 27px;
          min-height: 300px;
          border-radius: 20px;
          background: linear-gradient(145deg, #211d47, #15162f);
          border: 1px solid rgba(224, 170, 225, .18);
          transition: .3s;
        }

        .project-card:hover {
          transform: translateY(-8px);
          border-color: #dba5dc;
          box-shadow: 0 18px 40px #0004;
        }

        .project-number {
          color: #e9a8d2;
          font-family: 'Playfair Display', serif;
          font-size: 34px;
        }

        .project-type {
          margin-top: 20px;
          color: #b7a4d9;
          font-size: 9px;
          letter-spacing: 2px;
        }

        .project-card h3 {
          font-family: 'Playfair Display', serif;
          font-size: 25px;
          margin: 9px 0;
        }

        .project-card p {
          color: #b9b6cf;
          font-size: 13px;
          line-height: 1.8;
        }

        .tags {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin-top: 20px;
        }

        .tags span {
          font-size: 10px;
          padding: 6px 9px;
          border-radius: 20px;
          color: #f1c3e0;
          background: #4a3564;
        }

        .education-list {
          max-width: 800px;
          margin: auto;
          display: grid;
          gap: 17px;
        }

        .education-card {
          display: grid;
          grid-template-columns: 135px 1fr;
          gap: 20px;
          padding: 25px;
          border-radius: 17px;
          background: rgba(35, 31, 70, .75);
          border: 1px solid rgba(221, 180, 233, .16);
        }

        .education-year {
          color: #e9a8d2;
          font-size: 10px;
          letter-spacing: 1.5px;
          font-weight: 700;
        }

        .education-card h3 {
          margin: 0 0 7px;
          font-family: 'Playfair Display', serif;
          font-size: 21px;
        }

        .education-card strong {
          color: #c7a9e6;
          font-size: 13px;
        }

        .education-card p {
          color: #aaa7c2;
          font-size: 12px;
          line-height: 1.7;
        }

        .contact-wrap {
          display: grid;
          grid-template-columns: .8fr 1.2fr;
          gap: 35px;
          align-items: start;
        }

        .contact-info, .contact-form {
          padding: 30px;
          border-radius: 20px;
          background: rgba(35, 31, 70, .75);
          border: 1px solid rgba(221, 180, 233, .17);
        }

        .contact-info h3 {
          font-family: 'Playfair Display', serif;
          font-size: 27px;
        }

        .contact-info p {
          color: #b9b6cf;
          font-size: 13px;
          line-height: 1.9;
        }

        .contact-label {
          display: block;
          color: #e9a8d2;
          font-size: 11px;
          margin-top: 23px;
          letter-spacing: 1px;
        }

        .contact-form label {
          display: block;
          color: #d9cde8;
          font-size: 12px;
          margin-bottom: 8px;
        }

        .contact-form input, .contact-form textarea {
          width: 100%;
          margin-bottom: 17px;
          padding: 13px 14px;
          border: 1px solid #51456f;
          border-radius: 10px;
          background: #11132f;
          color: white;
          outline: none;
        }

        .contact-form input:focus, .contact-form textarea:focus {
          border-color: #e9a8d2;
        }

        .contact-form textarea {
          min-height: 125px;
          resize: vertical;
        }

        .submit-button {
          border: 0;
          cursor: pointer;
          width: 100%;
        }

        .form-status {
          color: #efb5d9;
          font-size: 12px;
          margin-top: 15px;
        }

        footer {
          position: relative;
          z-index: 1;
          text-align: center;
          padding: 30px 20px;
          border-top: 1px solid rgba(255,255,255,.09);
          color: #9692ad;
          font-size: 12px;
        }

        footer span { color: #e9a8d2; }

        @media (max-width: 800px) {
          .hero {
            grid-template-columns: 1fr;
            text-align: center;
            padding-top: 65px;
            gap: 55px;
          }

          .hero-description { margin: auto; }
          .hero-actions { justify-content: center; }
          .photo-area { grid-row: 1; }
          .photo-frame { height: 350px; width: 275px; }
          .photo-caption { right: 5%; }
          .projects-grid { grid-template-columns: 1fr 1fr; }
          .contact-wrap { grid-template-columns: 1fr; }
        }

        @media (max-width: 600px) {
          .nav-wrap { padding: 14px 18px; }
          .menu-button { display: block; }

          .nav-links {
            display: none;
            position: absolute;
            top: 62px;
            left: 12px;
            right: 12px;
            padding: 20px;
            border: 1px solid #51456f;
            border-radius: 15px;
            background: #11132f;
            flex-direction: column;
            align-items: stretch;
            gap: 0;
          }

          .nav-links.open { display: flex; }
          .nav-links a { padding: 12px; font-size: 14px; }
          .hero { min-height: auto; padding: 55px 20px 65px; }
          .hero h1 { font-size: 57px; }
          .hero-description { font-size: 14px; }
          .section { padding: 68px 19px; }
          .skills-grid { grid-template-columns: repeat(2, 1fr); gap: 11px; }
          .projects-grid { grid-template-columns: 1fr; }
          .project-card { min-height: auto; }
          .about-card { padding: 24px; }
          .education-card { grid-template-columns: 1fr; gap: 10px; padding: 21px; }
          .contact-info, .contact-form { padding: 23px; }
          .photo-frame { width: 250px; height: 325px; }
        }
      `}</style>

      <div className="floating butterfly">🦋</div>
      <div className="floating flower">✿</div>
      <div className="floating sparkle">✧</div>
      <div className="floating butterfly">🦋</div>
      <div className="floating flower">🌸</div>
      <div className="floating sparkle">✦</div>

      <header className="site-header">
        <div className="nav-wrap">
          <a className="brand" href="#home">Madusha<span>.</span></a>
          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            ☰
          </button>
          <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
            {navItems.map(item => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div>
            <div className="eyebrow">Welcome to my portfolio</div>
            <h1>Hi, I'm <span>Madusha.</span></h1>
            <p className="hero-description">
              Software Engineering Undergraduate | Creative Thinker
              <br />
              Exploring technology, creativity and meaningful digital experiences.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">Explore My Work ↗</a>
              <a className="btn btn-outline" href="#contact">Let's Connect</a>
            </div>
          </div>

          <div className="photo-area">
            <div className="photo-frame">
              <img
                src={PHOTO}
                alt="Madusha profile"
                onError={e => {
                  e.currentTarget.style.opacity = "0";
                }}
              />
            </div>
            <div className="photo-caption">✦ Software & Creativity</div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="section-heading">
            <div className="eyebrow">A little introduction</div>
            <h2>About <span className="accent">Me</span></h2>
            <p>Technology meets creativity.</p>
          </div>
          <div className="about-card">
            <p>
              Hello! I'm <span className="about-highlight">Madusha</span>,
              a Software Engineering undergraduate at the University of Colombo.
              I enjoy exploring technology, learning new programming skills
              and building digital experiences.
            </p>
            <p>
              Alongside my interest in software development, I have a passion
              for fashion design and creative ideas. I believe that combining
              technical knowledge with creativity can lead to meaningful
              solutions.
            </p>
            <p>
              My goal is to keep learning, improve my skills and create projects
              that make a positive difference.
            </p>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-heading">
            <div className="eyebrow">What I work with</div>
            <h2>My <span className="accent">Skills</span></h2>
            <p>Technologies and creative skills I continue to develop.</p>
          </div>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill" key={skill}>
                <span className="skill-icon">
                  {["⌨️", "🌐", "⚛️", "🐍", "🗄️", "🔗", "🎨", "🧵"][index]}
                </span>
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-heading">
            <div className="eyebrow">Selected work</div>
            <h2>Featured <span className="accent">Projects</span></h2>
            <p>A selection of my learning and development projects.</p>
          </div>
          <div className="projects-grid">
            {projects.map(project => (
              <article className="project-card" key={project.number}>
                <div className="project-number">{project.number}</div>
                <div className="project-type">{project.type}</div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="tags">
                  {project.tags.map(tag => <span key={tag}>{tag}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="education">
          <div className="section-heading">
            <div className="eyebrow">My learning journey</div>
            <h2>Education & <span className="accent">Certificates</span></h2>
            <p>Learning today, building tomorrow.</p>
          </div>
          <div className="education-list">
            {education.map(item => (
              <article className="education-card" key={item.title}>
                <div className="education-year">{item.year}</div>
                <div>
                  <h3>{item.title}</h3>
                  <strong>{item.subtitle}</strong>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="contact">
          <div className="section-heading">
            <div className="eyebrow">Get in touch</div>
            <h2>Let's <span className="accent">Connect</span></h2>
            <p>Have an idea or opportunity? I'd love to hear from you.</p>
          </div>

          <div className="contact-wrap">
            <div className="contact-info">
              <h3>Let's create something meaningful.</h3>
              <p>
                I'm always interested in learning, connecting with people
                and exploring new opportunities in technology and creativity.
              </p>
              <span className="contact-label">LOCATION</span>
              <p>Sri Lanka</p>
              <span className="contact-label">GITHUB</span>
              <p>
                <a
                  href="https://github.com/madusha-dev-bit"
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "#efb5d9" }}
                >
                  github.com/madusha-dev-bit
                </a>
              </p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <label htmlFor="name">Your Name</label>
              <input id="name" name="name" type="text" placeholder="Enter your name" required />

              <label htmlFor="email">Email Address</label>
              <input id="email" name="email" type="email" placeholder="Enter your email" required />

              <label htmlFor="message">Your Message</label>
              <textarea id="message" name="message" placeholder="Write your message..." required />

              <input type="hidden" name="_subject" value="New Portfolio Message" />

              <button className="btn btn-primary submit-button" type="submit" disabled={sending}>
                {sending ? "Sending..." : "Send Message ↗"}
              </button>

              {formStatus && <div className="form-status">{formStatus}</div>}
            </form>
          </div>
        </section>
      </main>

      <footer>
        Designed & built with care by <span>Madusha</span> · © {new Date().getFullYear()}
      </footer>
    </div>
  );
}

export default App;
