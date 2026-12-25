
import React, { useEffect, useState } from "react";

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
    description: "A digital queue management system designed to improve queue handling and make service processes more efficient.",
    tech: ["React", "JavaScript", "Firebase"]
  },
  {
    number: "02",
    name: "DocuVault",
    type: "DOCUMENT MANAGEMENT",
    description: "A document management application that helps users organize and manage important documents.",
    tech: ["HTML", "CSS", "JavaScript"]
  },
  {
    number: "03",
    name: "UniLMS",
    type: "UNIVERSITY LEARNING MANAGEMENT",
    description: "A university learning management system for managing academic information, students and learning resources.",
    tech: ["JavaScript", "Firebase", "CSS"]
  }
];

const education = [
  {
    year: "UNDERGRADUATE",
    title: "University of Colombo",
    subtitle: "Software Engineering",
    description: "Undergraduate studies in Information Technology."
  },
  {
    year: "CERTIFICATE",
    title: "University of Moratuwa",
    subtitle: "Python for Beginners",
    description: "Certificate course in Python programming."
  },
  {
    year: "COMPLETED",
    title: "Alison",
    subtitle: "Diploma in Fashion Design",
    description: "Completed Diploma in Fashion Design."
  }
];

const decorations = [
  ["🦋", "5%", "0s", "butterfly"],
  ["🌸", "15%", "3s", "flower"],
  ["✧", "25%", "1s", "sparkle"],
  ["◇", "35%", "5s", "crystal"],
  ["🦋", "45%", "7s", "butterfly"],
  ["🌷", "55%", "2s", "flower"],
  ["✦", "65%", "4s", "sparkle"],
  ["◇", "75%", "6s", "crystal"],
  ["🦋", "85%", "2s", "butterfly"],
  ["🌸", "95%", "8s", "flower"],
  ["✧", "10%", "9s", "sparkle"],
  ["◇", "60%", "10s", "crystal"],
  ["🌺", "40%", "11s", "flower"],
  ["🦋", "90%", "12s", "butterfly"],
  ["✦", "30%", "13s", "sparkle"]
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [showTop, setShowTop] = useState(false);
  const [sending, setSending] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [photoError, setPhotoError] = useState(false);

  const sections = ["home", "about", "skills", "projects", "education", "contact"];

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 400);
      let current = "home";

      sections.forEach((id) => {
        const element = document.getElementById(id);
        if (element && window.scrollY >= element.offsetTop - 180) {
          current = id;
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    document.querySelectorAll(".reveal").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const goTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    setSending(true);
    setFormStatus("");

    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });

      if (!response.ok) throw new Error("Message could not be sent.");

      setFormStatus("Your message has been sent successfully!");
      form.reset();
    } catch {
      setFormStatus("Unable to send your message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="app">

      <div className="ambient-background">
        <div className="ambient-orb orb-one" />
        <div className="ambient-orb orb-two" />
        <div className="ambient-orb orb-three" />
      </div>

      <div className="background-stars" aria-hidden="true">
        {Array.from({ length: 35 }).map((_, i) => (
          <span
            key={i}
            className="star"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 23) % 100}%`,
              animationDelay: `${(i % 8) * .5}s`
            }}
          >✦</span>
        ))}
      </div>

      <div className="floating-decorations" aria-hidden="true">
        {decorations.map(([symbol, left, delay, type], i) => (
          <span
            key={i}
            className={`decor ${type}`}
            style={{ left, animationDelay: delay }}
          >
            {symbol}
          </span>
        ))}
      </div>

      <header className="navbar">
        <div className="nav-container">
          <button className="logo" onClick={() => goTo("home")}>
            MADUSHA<span>.</span>
          </button>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            {sections.map((item) => (
              <button
                key={item}
                className={activeSection === item ? "nav-active" : ""}
                onClick={() => goTo(item)}
              >
                {item}
              </button>
            ))}
          </nav>

          <button className="nav-contact" onClick={() => goTo("contact")}>
            Let's Talk ↗
          </button>
        </div>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-content reveal">

            <div className="hero-tag">
              <span className="status-dot" />
              SOFTWARE ENGINEERING UNDERGRADUATE
            </div>

            <div className="hero-photo-wrap">
              <div className="photo-glow" />

              <div className="photo-ring">
                {!photoError ? (
                  <img
                    src={PHOTO}
                    alt="Madusha profile"
                    className="profile-photo"
                    onError={() => setPhotoError(true)}
                  />
                ) : (
                  <div className="photo-fallback">M</div>
                )}
              </div>

              <span className="photo-star star-a">✦</span>
              <span className="photo-star star-b">✧</span>
            </div>

            <p className="hero-intro">HELLO, WELCOME TO MY PORTFOLIO</p>

            <h1>I'm <span>Madusha</span></h1>

            <h2>
              Software Engineering<br />
              <span>Undergraduate</span>
            </h2>

            <p className="hero-description">
              Passionate about technology, creative problem-solving and
              building meaningful digital experiences.
            </p>

            <div className="hero-buttons">
              <button className="primary-btn" onClick={() => goTo("projects")}>
                Explore My Work <span>↗</span>
              </button>

              <button className="secondary-btn" onClick={() => goTo("contact")}>
                Contact Me
              </button>
            </div>

            <div className="hero-social">
              <a href="https://github.com/madusha-dev-bit" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <span />
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="scroll-indicator">
            <span /> SCROLL TO EXPLORE
          </div>
        </section>

        <section className="section" id="about">
          <div className="section-heading reveal">
            <span className="eyebrow">GET TO KNOW ME</span>
            <h2>About <span>Me</span></h2>
            <p>A little introduction about who I am and what I do.</p>
          </div>

          <div className="about-grid">
            <div className="about-card glass-card reveal">
              <span className="card-icon">✦</span>
              <h3>Who I Am</h3>
              <p>
                I am a Software Engineering undergraduate at the University
                of Colombo with an interest in technology, software
                development and creative design.
              </p>
              <p>
                I enjoy learning new technologies and turning ideas into
                practical digital solutions.
              </p>
            </div>

            <div className="about-card glass-card reveal">
              <span className="card-icon">◇</span>
              <h3>My Interests</h3>
              <p>
                My interests include web development, programming, database
                technologies, user interface design and fashion design.
              </p>
              <p>
                I believe creativity and technology can work together to
                create valuable experiences.
              </p>
            </div>
          </div>

          <div className="about-highlight reveal">
            <span>MY APPROACH</span>
            <h3>Learn continuously. Create thoughtfully. Improve every day.</h3>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-heading reveal">
            <span className="eyebrow">WHAT I WORK WITH</span>
            <h2>My <span>Skills</span></h2>
            <p>Technologies and creative skills I am developing.</p>
          </div>

          <div className="skills-grid">
            {skills.map((skill, i) => (
              <div
                className="skill-card glass-card reveal"
                key={skill}
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <div className="skill-number">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3>{skill}</h3>
                <div className="skill-line"><span /></div>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-heading reveal">
            <span className="eyebrow">SELECTED WORK</span>
            <h2>My <span>Projects</span></h2>
            <p>Some of the projects I have been working on.</p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article
                className="project-card glass-card reveal"
                key={project.name}
              >
                <div className="project-top">
                  <span>{project.number}</span>
                  <span className="project-symbol">↗</span>
                </div>

                <div className="project-content">
                  <span className="project-type">{project.type}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>

                  <div className="tech-list">
                    {project.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>

                <div className="project-bottom">
                  <span>PERSONAL PROJECT</span>
                  <span>✦</span>
                </div>
              </article>
            ))}
          </div>

          <div className="github-link reveal">
            <a href="https://github.com/madusha-dev-bit" target="_blank" rel="noreferrer">
              Explore More on GitHub ↗
            </a>
          </div>
        </section>

        <section className="section" id="education">
          <div className="section-heading reveal">
            <span className="eyebrow">MY LEARNING JOURNEY</span>
            <h2>Education & <span>Certificates</span></h2>
            <p>My academic background and professional learning.</p>
          </div>

          <div className="education-timeline">
            {education.map((item) => (
              <div className="education-item reveal" key={item.title}>
                <div className="timeline-dot" />
                <div className="education-card glass-card">
                  <span className="education-year">{item.year}</span>
                  <h3>{item.title}</h3>
                  <h4>{item.subtitle}</h4>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="contact">
          <div className="section-heading reveal">
            <span className="eyebrow">LET'S CONNECT</span>
            <h2>Get In <span>Touch</span></h2>
            <p>Have a question or an opportunity? Feel free to contact me.</p>
          </div>

          <div className="contact-grid">
            <div className="contact-info glass-card reveal">
              <span className="eyebrow">CONTACT DETAILS</span>
              <h3>Let's create something meaningful.</h3>
              <p>
                I am always interested in learning, connecting and exploring
                new opportunities.
              </p>

              <a href="mailto:madushakaviduni2002@gmail.com">
                <span className="contact-icon">✉</span>
                <span>
                  <small>EMAIL</small>
                  madushakaviduni2002@gmail.com
                </span>
              </a>

              <a href="https://github.com/madusha-dev-bit" target="_blank" rel="noreferrer">
                <span className="contact-icon">⌘</span>
                <span>
                  <small>GITHUB</small>
                  madusha-dev-bit
                </span>
              </a>

              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
                <span className="contact-icon">in</span>
                <span>
                  <small>LINKEDIN</small>
                  Connect with me
                </span>
              </a>
            </div>

            <form className="contact-form glass-card" onSubmit={handleSubmit}>
              <label htmlFor="name">Your Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your name"
                required
              />

              <label htmlFor="email">Your Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                required
              />

              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="Message subject"
                required
              />

              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Write your message..."
                required
              />

              <input
                type="hidden"
                name="_subject"
                value="New Portfolio Contact Message"
              />

              <button className="primary-btn submit-btn" disabled={sending}>
                {sending ? "Sending..." : "Send Message ↗"}
              </button>

              {formStatus && (
                <p className="form-status" role="status">{formStatus}</p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <button className="footer-logo" onClick={() => goTo("home")}>
          MADUSHA<span>.</span>
        </button>
        <p>Designed & developed with creativity and passion.</p>
        <span>© {new Date().getFullYear()} Madusha. All rights reserved.</span>
      </footer>

      {showTop && (
        <button
          className="back-to-top"
          onClick={() => goTo("home")}
          aria-label="Back to top"
        >↑</button>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@500;600;700&display=swap');

        * { margin: 0; padding: 0; box-sizing: border-box; }

        html {
          scroll-behavior: smooth;
          scroll-padding-top: 90px;
        }

        body {
          background: #080a16;
          color: #f7f2fb;
          font-family: 'DM Sans', sans-serif;
          overflow-x: hidden;
        }

        button, input, textarea { font: inherit; }
        button { cursor: pointer; }
        a { color: inherit; text-decoration: none; }

        .app {
          position: relative;
          min-height: 100vh;
          isolation: isolate;
          overflow: clip;
          background:
            radial-gradient(ellipse at 10% 10%, rgba(112,76,155,.12), transparent 40%),
            radial-gradient(ellipse at 90% 50%, rgba(232,180,200,.08), transparent 40%),
            #080a16;
        }

        /* Animated background */
        .ambient-background {
          position: fixed;
          inset: 0;
          z-index: 0;
          overflow: hidden;
          pointer-events: none;
        }

        .ambient-orb {
          position: absolute;
          width: 420px;
          height: 420px;
          border-radius: 50%;
          filter: blur(100px);
          opacity: .18;
          animation: orbMove 18s ease-in-out infinite alternate;
        }

        .orb-one { background: #a855f7; top: 5%; left: -180px; }
        .orb-two { background: #e879b9; right: -180px; top: 40%; animation-delay: 4s; }
        .orb-three { background: #6855d9; bottom: -180px; left: 35%; animation-delay: 8s; }

        @keyframes orbMove {
          from { transform: translate(0,0) scale(.9); }
          to { transform: translate(100px,80px) scale(1.15); }
        }

        /* Floating decorations */
        .floating-decorations {
          position: fixed;
          inset: 0;
          z-index: 2;
          overflow: hidden;
          pointer-events: none;
        }

        .decor {
          position: absolute;
          bottom: -70px;
          opacity: 0;
          animation-duration: 19s;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform, opacity;
        }

        .butterfly {
          font-size: 25px;
          animation-name: butterflyFloat;
        }

        .flower {
          font-size: 23px;
          animation-name: petalFloat;
        }

        .sparkle {
          color: #f5c5e4;
          font-size: 25px;
          text-shadow: 0 0 15px #e8b4c8;
          animation-name: sparkleFloat;
        }

        .crystal {
          color: #c7a7ff;
          font-size: 30px;
          text-shadow: 0 0 18px #a78bfa;
          animation-name: floatUp;
        }

        @keyframes floatUp {
          0% { transform: translateY(0) rotate(0); opacity: 0; }
          15% { opacity: .65; }
          85% { opacity: .55; }
          100% { transform: translateY(-115vh) rotate(280deg); opacity: 0; }
        }

        @keyframes butterflyFloat {
          0% { transform: translate(0,0) rotate(-12deg); opacity: 0; }
          15% { opacity: .9; }
          50% { transform: translate(55px,-55vh) rotate(12deg); }
          100% { transform: translate(-30px,-115vh) rotate(-12deg); opacity: 0; }
        }

        @keyframes petalFloat {
          0% { transform: translate(0,0) rotate(0); opacity: 0; }
          15% { opacity: .8; }
          100% { transform: translate(60px,-115vh) rotate(360deg); opacity: 0; }
        }

        @keyframes sparkleFloat {
          0% { transform: translateY(0) scale(.5); opacity: 0; }
          20% { opacity: .9; }
          100% { transform: translateY(-110vh) scale(1.4); opacity: 0; }
        }

        .background-stars {
          position: fixed;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          overflow: hidden;
        }

        .star {
          position: absolute;
          color: #e9c9ff;
          font-size: 10px;
          opacity: .3;
          animation: twinkle 3s ease-in-out infinite alternate;
        }

        @keyframes twinkle {
          from { opacity: .12; transform: scale(.7); }
          to { opacity: .8; transform: scale(1.3); }
        }

        .navbar, main, .footer {
          position: relative;
          z-index: 3;
        }

        /* Navigation */
        .navbar {
          position: sticky;
          top: 0;
          z-index: 20;
          background: rgba(8,10,22,.86);
          backdrop-filter: blur(18px);
          border-bottom: 1px solid rgba(232,180,200,.12);
        }

        .nav-container {
          max-width: 1200px;
          margin: auto;
          padding: 18px 6%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
        }

        .logo, .footer-logo {
          border: 0;
          background: none;
          color: #fff;
          font-size: 22px;
          font-weight: 800;
          letter-spacing: 3px;
          white-space: nowrap;
        }

        .logo span, .footer-logo span { color: #e8b4c8; }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 25px;
        }

        .nav-links button {
          background: none;
          border: 0;
          color: #aaa5b7;
          text-transform: capitalize;
          font-size: 12px;
          transition: .3s;
        }

        .nav-links button:hover,
        .nav-links .nav-active { color: #e8b4c8; }

        .nav-contact {
          border: 1px solid #dba9d0;
          border-radius: 30px;
          padding: 10px 18px;
          color: #f2d5e9;
          background: transparent;
        }

        .menu-toggle {
          display: none;
          color: white;
          background: none;
          border: 0;
          font-size: 24px;
        }

        .section {
          max-width: 1200px;
          margin: auto;
          padding: 110px 6%;
          scroll-margin-top: 75px;
          position: relative;
          z-index: 3;
        }

        /* Hero */
        .hero {
          min-height: 760px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          position: relative;
          padding-top: 65px;
        }

        .hero-content { max-width: 760px; width: 100%; }

        .hero-tag {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 9px 16px;
          border: 1px solid rgba(232,180,200,.22);
          border-radius: 30px;
          color: #d9c4df;
          font-size: 10px;
          letter-spacing: 2px;
          margin-bottom: 26px;
        }

        .status-dot {
          width: 7px;
          height: 7px;
          background: #c4a4f4;
          border-radius: 50%;
          box-shadow: 0 0 12px #c4a4f4;
        }

        /* Round profile photo */
        .hero-photo-wrap {
          position: relative;
          width: 190px;
          height: 190px;
          margin: 0 auto 28px;
          display: grid;
          place-items: center;
        }

        .photo-glow {
          position: absolute;
          inset: -13px;
          border-radius: 50%;
          background: conic-gradient(from 0deg, #e8b4c8, #a78bfa, #e879b9, #8b75df, #e8b4c8);
          filter: blur(18px);
          opacity: .65;
          animation: ringSpin 8s linear infinite;
        }

        .photo-ring {
          position: relative;
          width: 190px;
          height: 190px;
          padding: 5px;
          border-radius: 50%;
          background: conic-gradient(from 0deg, #f2c5df, #a78bfa, #e879b9, #8b75df, #f2c5df);
          box-shadow: 0 0 35px rgba(207,145,220,.35);
          animation: ringSpin 12s linear infinite;
          overflow: hidden;
        }

        .profile-photo {
          display: block;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
          object-position: center;
          border: 4px solid #11101e;
          animation: ringSpinReverse 12s linear infinite;
        }

        .photo-fallback {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: linear-gradient(135deg, #302044, #8e5d9f);
          color: #fff;
          font-family: 'Playfair Display', serif;
          font-size: 75px;
          border: 4px solid #11101e;
        }

        @keyframes ringSpin { to { transform: rotate(360deg); } }
        @keyframes ringSpinReverse { to { transform: rotate(-360deg); } }

        .photo-star {
          position: absolute;
          color: #f1c6e7;
          text-shadow: 0 0 15px #e8b4c8;
          font-size: 24px;
          animation: starPulse 2s ease-in-out infinite alternate;
        }

        .star-a { top: 0; right: -16px; }
        .star-b { bottom: 8px; left: -18px; animation-delay: .8s; }

        @keyframes starPulse {
          from { transform: scale(.8); opacity: .6; }
          to { transform: scale(1.3); opacity: 1; }
        }

        .hero-intro, .eyebrow {
          color: #c99bc9;
          font-size: 10px;
          letter-spacing: 3px;
          font-weight: 700;
        }

        .hero h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(48px, 8vw, 82px);
          margin: 12px 0;
        }

        .hero h1 span, .section-heading h2 span {
          background: linear-gradient(100deg, #f1c5dc, #b9a0f8);
          color: transparent;
          background-clip: text;
          -webkit-background-clip: text;
        }

        .hero h2 {
          font-size: clamp(21px, 4vw, 34px);
          line-height: 1.5;
          font-weight: 500;
          color: #eee8f5;
        }

        .hero h2 span { color: #c9a9e8; }

        .hero-description {
          max-width: 550px;
          margin: 20px auto;
          color: #aaa5b7;
          line-height: 1.9;
          font-size: 14px;
        }

        .hero-buttons {
          display: flex;
          justify-content: center;
          gap: 14px;
          flex-wrap: wrap;
          margin-top: 30px;
        }

        .primary-btn, .secondary-btn {
          border-radius: 30px;
          padding: 14px 24px;
          font-weight: 700;
          font-size: 12px;
          transition: .3s;
        }

        .primary-btn {
          color: #171020;
          background: linear-gradient(110deg, #edc2d9, #b9a1f5);
          border: 0;
          box-shadow: 0 8px 28px rgba(193,143,218,.18);
        }

        .primary-btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 35px rgba(193,143,218,.35);
        }

        .primary-btn span { margin-left: 8px; }

        .secondary-btn {
          color: #ead8f2;
          background: transparent;
          border: 1px solid rgba(232,180,200,.4);
        }

        .secondary-btn:hover {
          background: rgba(232,180,200,.1);
          transform: translateY(-3px);
        }

        .hero-social {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 18px;
          margin-top: 30px;
          color: #a9a1b5;
          font-size: 12px;
        }

        .hero-social a:hover { color: #e8b4c8; }

        .hero-social span {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #c99bc9;
        }

        .scroll-indicator {
          position: absolute;
          bottom: 20px;
          display: flex;
          align-items: center;
          gap: 10px;
          color: #837b92;
          font-size: 9px;
          letter-spacing: 2px;
        }

        .scroll-indicator span {
          height: 25px;
          width: 1px;
          background: #c99bc9;
        }

        /* Section headings and cards */
        .section-heading {
          text-align: center;
          margin-bottom: 55px;
        }

        .section-heading h2 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(34px, 5vw, 48px);
          margin: 13px 0;
        }

        .section-heading p {
          color: #9f99ac;
          font-size: 13px;
          line-height: 1.8;
        }

        .glass-card {
          background: linear-gradient(145deg, rgba(29,25,47,.85), rgba(17,17,32,.85));
          border: 1px solid rgba(210,174,220,.13);
          border-radius: 20px;
          box-shadow: 0 15px 45px rgba(0,0,0,.12);
          backdrop-filter: blur(12px);
          transition: .35s;
        }

        .glass-card:hover {
          border-color: rgba(232,180,200,.38);
          transform: translateY(-5px);
          box-shadow: 0 18px 45px rgba(120,80,150,.12);
        }

        /* About */
        .about-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 22px;
        }

        .about-card { padding: 32px; }
        .card-icon { color: #d8aee8; font-size: 28px; }

        .about-card h3, .contact-info h3 {
          font-family: 'Playfair Display', serif;
          font-size: 24px;
          margin: 18px 0;
        }

        .about-card p, .contact-info p {
          color: #aaa5b7;
          font-size: 13px;
          line-height: 1.9;
          margin-top: 12px;
        }

        .about-highlight {
          margin-top: 24px;
          padding: 30px;
          text-align: center;
          border: 1px solid rgba(232,180,200,.2);
          border-radius: 18px;
          background: rgba(160,110,180,.07);
        }

        .about-highlight span {
          color: #c99bc9;
          font-size: 10px;
          letter-spacing: 3px;
        }

        .about-highlight h3 {
          font-family: 'Playfair Display', serif;
          font-size: 22px;
          margin-top: 12px;
        }

        /* Skills */
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
        }

        .skill-card { padding: 25px 20px; }

        .skill-number {
          color: #b99bd9;
          font-size: 11px;
          letter-spacing: 2px;
        }

        .skill-card h3 {
          font-size: 15px;
          margin: 22px 0 18px;
        }

        .skill-line {
          height: 3px;
          background: rgba(255,255,255,.08);
          border-radius: 10px;
          overflow: hidden;
        }

        .skill-line span {
          display: block;
          height: 100%;
          width: 70%;
          background: linear-gradient(90deg, #e8b4c8, #a78bfa);
          border-radius: 10px;
        }

        /* Projects */
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .project-card {
          padding: 25px;
          display: flex;
          flex-direction: column;
          min-height: 340px;
        }

        .project-top, .project-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: #bca4d4;
          font-size: 11px;
          letter-spacing: 2px;
        }

        .project-symbol { font-size: 22px; }
        .project-content { flex: 1; padding: 35px 0 25px; }

        .project-type {
          font-size: 9px;
          color: #c99bc9;
          letter-spacing: 2px;
        }

        .project-content h3 {
          font-family: 'Playfair Display', serif;
          font-size: 27px;
          margin: 12px 0;
        }

        .project-content p {
          color: #a9a2b4;
          font-size: 12px;
          line-height: 1.8;
        }

        .tech-list {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin-top: 20px;
        }

        .tech-list span {
          padding: 6px 10px;
          border-radius: 20px;
          background: rgba(183,147,220,.1);
          color: #d2b7e5;
          font-size: 10px;
        }

        .project-bottom {
          border-top: 1px solid rgba(255,255,255,.08);
          padding-top: 17px;
          font-size: 9px;
        }

        .github-link {
          text-align: center;
          margin-top: 35px;
        }

        .github-link a {
          color: #e7bddb;
          font-size: 13px;
          border-bottom: 1px solid #b99bd9;
          padding-bottom: 5px;
        }

        /* Education */
        .education-timeline {
          max-width: 750px;
          margin: auto;
          border-left: 1px solid rgba(208,165,222,.35);
          padding-left: 35px;
        }

        .education-item {
          position: relative;
          margin-bottom: 25px;
        }

        .timeline-dot {
          position: absolute;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #d9a9d7;
          left: -42px;
          top: 32px;
          box-shadow: 0 0 15px #d9a9d7;
        }

        .education-card { padding: 25px 30px; }

        .education-year {
          color: #c99bc9;
          font-size: 9px;
          letter-spacing: 2px;
        }

        .education-card h3 {
          font-family: 'Playfair Display', serif;
          font-size: 23px;
          margin: 12px 0 5px;
        }

        .education-card h4 {
          color: #d7b4e7;
          font-size: 13px;
          font-weight: 500;
        }

        .education-card p {
          color: #a9a2b4;
          font-size: 12px;
          margin-top: 12px;
          line-height: 1.8;
        }

        /* Contact */
        .contact-grid {
          display: grid;
          grid-template-columns: .9fr 1.1fr;
          gap: 25px;
        }

        .contact-info, .contact-form { padding: 32px; }

        .contact-info h3 {
          font-size: 27px;
          line-height: 1.4;
        }

        .contact-info > a {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-top: 27px;
          color: #e8d7ef;
          font-size: 12px;
          overflow-wrap: anywhere;
        }

        .contact-icon {
          width: 38px;
          height: 38px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: rgba(200,155,220,.13);
          color: #e8b4c8;
        }

        .contact-info a small {
          display: block;
          color: #a88abf;
          font-size: 9px;
          letter-spacing: 2px;
          margin-bottom: 5px;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 11px;
        }

        .contact-form label {
          color: #d9c6e6;
          font-size: 11px;
          margin-top: 8px;
        }

        .contact-form input, .contact-form textarea {
          width: 100%;
          padding: 13px 15px;
          border: 1px solid rgba(205,174,220,.16);
          border-radius: 10px;
          outline: none;
          background: rgba(5,6,17,.55);
          color: #fff;
          font-size: 12px;
          resize: vertical;
        }

        .contact-form input:focus,
        .contact-form textarea:focus {
          border-color: #c99bc9;
        }

        .contact-form input::placeholder,
        .contact-form textarea::placeholder {
          color: #777184;
        }

        .submit-btn { margin-top: 10px; }
        .submit-btn:disabled { opacity: .6; cursor: wait; }

        .form-status {
          color: #e5bfdc;
          font-size: 12px;
          line-height: 1.6;
        }

        /* Footer */
        .footer {
          border-top: 1px solid rgba(232,180,200,.12);
          padding: 40px 6%;
          text-align: center;
          background: rgba(8,10,22,.65);
        }

        .footer-logo { font-size: 19px; }

        .footer p {
          color: #aaa1b3;
          font-size: 12px;
          margin: 13px 0;
        }

        .footer > span {
          color: #777184;
          font-size: 10px;
        }

        .back-to-top {
          position: fixed;
          z-index: 30;
          bottom: 25px;
          right: 25px;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 1px solid rgba(232,180,200,.5);
          background: #21182d;
          color: #f2c9e2;
          font-size: 22px;
          box-shadow: 0 0 20px rgba(200,150,220,.2);
        }

        /* Scroll reveal */
        .reveal {
          opacity: 0;
          transform: translateY(25px);
          transition: opacity .8s ease, transform .8s ease;
        }

        .reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 900px) {
          .nav-links { gap: 13px; }
          .nav-links button { font-size: 10px; }
          .skills-grid { grid-template-columns: repeat(2, 1fr); }
          .projects-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 650px) {
          .nav-container { padding: 15px 5%; }
          .logo { font-size: 19px; }

          .menu-toggle {
            display: block;
            margin-left: auto;
          }

          .nav-contact { display: none; }

          .nav-links {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            padding: 20px;
            background: rgba(12,10,25,.97);
            border-bottom: 1px solid rgba(232,180,200,.15);
            flex-direction: column;
            align-items: stretch;
            gap: 0;
          }

          .nav-links.open { display: flex; }

          .nav-links button {
            padding: 13px;
            text-align: center;
            font-size: 13px;
          }

          .section { padding: 80px 6%; }

          .hero {
            min-height: 730px;
            padding-top: 55px;
          }

          .hero-photo-wrap, .photo-ring {
            width: 165px;
            height: 165px;
          }

          .hero-tag {
            font-size: 8px;
            letter-spacing: 1.4px;
          }

          .hero-description { font-size: 13px; }

          .about-grid, .contact-grid, .projects-grid {
            grid-template-columns: 1fr;
          }

          .skills-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
          }

          .skill-card { padding: 20px 15px; }
          .skill-card h3 { font-size: 13px; }

          .about-card, .contact-info, .contact-form {
            padding: 24px;
          }

          .project-card { min-height: 300px; }

          .section-heading { margin-bottom: 38px; }

          .education-timeline { padding-left: 25px; }
          .timeline-dot { left: -32px; }
          .education-card { padding: 22px; }
          .education-card h3 { font-size: 20px; }

          .scroll-indicator { bottom: 12px; }
          .footer { padding: 35px 5%; }
        }

        @media (max-width: 360px) {
          .skills-grid { grid-template-columns: 1fr; }
          .hero h1 { font-size: 46px; }
          .hero-buttons {
            flex-direction: column;
            align-items: center;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>
    </div>
  );
}
