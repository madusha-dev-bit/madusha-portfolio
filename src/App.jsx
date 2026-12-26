import React, { useEffect, useState } from "react";

const ENDPOINT = "https://formsubmit.app/f/a9fkpyuhes";
const PHOTO =
  "https://raw.githubusercontent.com/madusha-dev-bit/madusha-portfolio/main/Madusha-Portfolio-Photo-1.png";
const GITHUB = "https://github.com/madusha-dev-bit";
const REPOSITORY = "https://github.com/madusha-dev-bit/madusha-portfolio";
const ACTIONS = "https://github.com/madusha-dev-bit/madusha-portfolio/actions";
const LINKEDIN = "https://www.linkedin.com/in/madhusha-kavidhuni-788350380/";
const CV = `${import.meta.env.BASE_URL}cv.pdf`;

const skills = [
  ["HTML & CSS", "Web structure and responsive styling"],
  ["JavaScript", "Interactive web experiences"],
  ["React", "Component-based front-end development"],
  ["Python", "Programming fundamentals"],
  ["Firebase", "Authentication and cloud database basics"],
  ["Database", "Data organisation and management"],
  ["Git & GitHub", "Version control and project hosting"],
  ["UI Design", "Clean and user-friendly interfaces"],
  ["Fashion Design", "Creative design and visual thinking"],
];

const projects = [
  {
    name: "QueueSmart",
    type: "Queue Management System",
    status: "In Progress",
    description:
      "A student portfolio project exploring a digital queue-management experience for service environments.",
    purpose:
      "The idea is to make queue handling clearer for visitors and easier to manage for staff.",
    features: [
      "Queue-management concept and user flow",
      "React-based interface exploration",
      "Firebase and Firestore backend learning",
      "Responsive interface development",
    ],
    tech: "React · JavaScript · Firebase · Firestore",
    link: GITHUB,
  },
  {
    name: "DocuVault",
    type: "Document Management Prototype",
    status: "Prototype / In Progress",
    description:
      "A lightweight document-organising application prototype created with web technologies.",
    purpose:
      "The project explores how users can add and organise personal document records in one place.",
    features: [
      "Add document records",
      "Browser-based local storage",
      "Simple document-management interface",
      "JavaScript interaction handling",
    ],
    tech: "HTML · CSS · JavaScript · Local Storage",
    link: GITHUB,
  },
  {
    name: "UniLMS",
    type: "University Learning Management System",
    status: "In Progress",
    description:
      "A university LMS concept focused on student learning resources and academic information.",
    purpose:
      "The planned system brings learning resources and academic information into a single interface.",
    features: [
      "Student and administrator access concept",
      "Past-paper and learning-resource area",
      "Attendance and marks management concept",
      "Firebase authentication and database learning",
    ],
    tech: "JavaScript · Firebase · Firestore · HTML · CSS",
    link: GITHUB,
  },
  {
    name: "Forever Us",
    type: "Personal Couples Diary",
    status: "Personal Project / In Progress",
    description:
      "A private diary concept for saving shared memories, letters, and meaningful moments.",
    purpose:
      "The project explores a personal space where two people can keep memories and letters together.",
    features: [
      "Daily memories and diary entries",
      "Love letters section",
      "Photo collection concept",
      "Login and online-sync features under development",
    ],
    tech: "HTML · CSS · JavaScript · Firebase · IndexedDB",
    link: GITHUB,
  },
];

const education = [
  {
    place: "University of Colombo",
    course: "Bachelor of Information Technology",
    detail: "Undergraduate",
  },
  {
    place: "University of Moratuwa",
    course: "Python for Beginners",
    detail: "Certificate Course",
  },
  {
    place: "Alison",
    course: "Diploma in Fashion Design",
    detail: "Completed",
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [formStatus, setFormStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    const onKey = (event) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("scroll", onScroll);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSending(true);
    setFormStatus("");
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        body: new FormData(event.currentTarget),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Form submission failed");
      event.currentTarget.reset();
      setFormStatus("Thank you! Your message has been submitted.");
    } catch {
      setFormStatus(
        "Sorry, your message could not be sent. Please try again or contact me through LinkedIn."
      );
    } finally {
      setSending(false);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Outfit:wght@400;500;600;700;800&display=swap');
        :root {
          --bg:#080b1d; --bg2:#0d1230; --surface:rgba(20,27,62,.78);
          --surface2:#151d43; --purple:#8b5cf6; --purple2:#a78bfa;
          --lavender:#c4b5fd; --white:#f7f6ff; --muted:#b5b9d2;
          --line:rgba(167,139,250,.24);
        }
        *{box-sizing:border-box}
        html{scroll-behavior:smooth;scroll-padding-top:90px}
        body{margin:0;background:var(--bg);color:var(--white);font-family:'DM Sans',sans-serif}
        button,input,textarea{font:inherit}
        a{color:inherit;text-decoration:none}
        .portfolio{min-height:100vh;overflow:hidden;position:relative;background:
          radial-gradient(ellipse at 15% 8%,rgba(91,33,182,.25),transparent 35%),
          radial-gradient(ellipse at 90% 35%,rgba(67,56,202,.19),transparent 32%),
          linear-gradient(145deg,#080b1d 0%,#101333 52%,#090b20 100%)}
        .container{width:min(1120px,calc(100% - 40px));margin:auto}
        .butterflies{position:fixed;inset:0;pointer-events:none;z-index:1;overflow:hidden}
        .butterflies span{position:absolute;opacity:.55;filter:drop-shadow(0 0 9px rgba(167,139,250,.65));animation:floatButterfly 13s ease-in-out infinite}
        .butterflies span:nth-child(1){left:5%;top:20%;font-size:20px}
        .butterflies span:nth-child(2){left:88%;top:18%;font-size:25px;animation-delay:-3s}
        .butterflies span:nth-child(3){left:75%;top:70%;font-size:18px;animation-delay:-6s}
        .butterflies span:nth-child(4){left:15%;top:78%;font-size:24px;animation-delay:-8s}
        .butterflies span:nth-child(5){left:48%;top:12%;font-size:16px;animation-delay:-4s}
        .butterflies span:nth-child(6){left:92%;top:88%;font-size:19px;animation-delay:-10s}
        @keyframes floatButterfly{0%,100%{transform:translate3d(0,0,0) rotate(-8deg)}50%{transform:translate3d(18px,-34px,0) rotate(12deg)}}
        header{height:76px;position:sticky;top:0;z-index:20;background:rgba(8,11,29,.82);backdrop-filter:blur(18px);border-bottom:1px solid rgba(167,139,250,.15)}
        .nav{height:100%;display:flex;align-items:center;justify-content:space-between;gap:20px}
        .brand{font-family:Outfit,sans-serif;font-weight:800;letter-spacing:.5px;font-size:22px}
        .brand span{color:var(--purple2)}
        .navlinks{display:flex;align-items:center;gap:22px;font-size:13px;color:var(--muted)}
        .navlinks a:hover,.footerlinks a:hover{color:var(--lavender)}
        .navlinks .nav-cta{padding:10px 16px;border:1px solid var(--line);border-radius:30px;color:white}
        .menu-btn{display:none;background:transparent;border:1px solid var(--line);color:white;border-radius:9px;padding:8px 12px}
        .hero{min-height:650px;display:grid;grid-template-columns:1.2fr .8fr;align-items:center;gap:55px;padding:82px 0 90px;position:relative;z-index:2}
        .eyebrow{color:var(--lavender);font-size:12px;font-weight:700;letter-spacing:3px;text-transform:uppercase}
        h1,h2,h3{font-family:Outfit,sans-serif}
        h1{font-size:clamp(43px,6vw,72px);line-height:1.04;letter-spacing:-2px;margin:18px 0}
        .gradient-text{background:linear-gradient(100deg,#c4b5fd,#8b5cf6 52%,#ddd6fe);-webkit-background-clip:text;background-clip:text;color:transparent}
        .hero h2{font-size:clamp(18px,2.3vw,24px);font-weight:500;color:#dedbff;margin:0 0 18px}
        .hero p,.section-intro{color:var(--muted);line-height:1.85;font-size:15px;max-width:620px}
        .hero-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}
        .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:12px 18px;border-radius:30px;border:1px solid var(--line);font-weight:700;font-size:13px;transition:.25s;cursor:pointer}
        .btn-primary{background:linear-gradient(110deg,#6d28d9,#8b5cf6);border-color:transparent;box-shadow:0 8px 28px rgba(109,40,217,.25)}
        .btn:hover{transform:translateY(-3px);box-shadow:0 10px 28px rgba(139,92,246,.22)}
        .btn-outline{background:rgba(255,255,255,.025)}
        .availability{display:inline-flex;align-items:center;gap:9px;margin-top:27px;color:#c9c5e8;font-size:12px}
        .dot{width:8px;height:8px;border-radius:50%;background:#8b5cf6;box-shadow:0 0 12px #8b5cf6}
        .photo-wrap{justify-self:center;position:relative;width:280px;height:280px;display:grid;place-items:center}
        .photo-ring{position:absolute;inset:0;border-radius:50%;padding:5px;background:linear-gradient(145deg,#c4b5fd,#6d28d9,#a78bfa);box-shadow:0 0 45px rgba(139,92,246,.32)}
        .photo-ring:before{content:"";position:absolute;inset:10px;border:1px solid rgba(255,255,255,.35);border-radius:50%}
        .profile-photo{position:relative;width:calc(100% - 12px);height:calc(100% - 12px);border-radius:50%;object-fit:cover;border:5px solid #111331;background:#171d45}
        .photo-caption{position:absolute;bottom:-23px;right:-28px;background:rgba(21,29,67,.95);border:1px solid var(--line);padding:12px 17px;border-radius:15px;color:#ddd6fe;font-size:12px;box-shadow:0 12px 30px #050719}
        section{position:relative;z-index:2;padding:82px 0}
        .section-head{text-align:center;margin-bottom:42px}
        .section-head .eyebrow{margin-bottom:10px}
        .section-head h2{font-size:clamp(30px,4vw,43px);margin:0 0 12px}
        .section-head p{margin:0 auto;max-width:650px;color:var(--muted);line-height:1.75;font-size:14px}
        .about-grid{display:grid;grid-template-columns:1.15fr .85fr;gap:22px}
        .glass,.skill-card,.project-card,.edu-card,.contact-card{background:linear-gradient(145deg,rgba(24,31,73,.88),rgba(13,18,48,.84));border:1px solid var(--line);border-radius:20px;box-shadow:0 18px 55px rgba(0,0,0,.16)}
        .glass{padding:28px}
        .glass h3{margin:0 0 13px;font-size:21px}
        .glass p{color:var(--muted);font-size:14px;line-height:1.85;margin:0 0 12px}
        .quick-facts{display:grid;grid-template-columns:1fr 1fr;gap:12px}
        .fact{padding:18px;border-radius:15px;background:rgba(139,92,246,.09);border:1px solid rgba(167,139,250,.15)}
        .fact strong{display:block;color:#d8ccff;font-family:Outfit,sans-serif;font-size:15px;margin-bottom:5px}
        .fact span{font-size:12px;color:var(--muted)}
        .skills-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:15px}
        .skill-card{padding:21px;transition:.25s}
        .skill-card:hover,.project-card:hover,.edu-card:hover{transform:translateY(-5px);border-color:rgba(196,181,253,.55)}
        .skill-icon{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:rgba(139,92,246,.18);color:#d8ccff;font-size:18px;margin-bottom:14px}
        .skill-card h3{font-size:16px;margin:0 0 7px}
        .skill-card p{font-size:12px;color:var(--muted);line-height:1.6;margin:0}
        .projects-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:18px}
        .project-card{padding:25px;cursor:pointer;transition:.25s;display:flex;flex-direction:column;min-height:245px}
        .project-top{display:flex;justify-content:space-between;gap:12px;align-items:flex-start}
        .project-card h3{font-size:22px;margin:0 0 5px}
        .project-type{font-size:12px;color:var(--lavender)}
        .status{font-size:10px;color:#ddd6fe;border:1px solid rgba(196,181,253,.3);background:rgba(139,92,246,.12);padding:6px 9px;border-radius:20px;white-space:nowrap}
        .project-card p{color:var(--muted);font-size:13px;line-height:1.75;margin:18px 0}
        .tech{font-size:11px;color:#c4b5fd;margin-top:auto}
        .project-open{margin-top:16px;color:#ddd6fe;font-size:12px;font-weight:700}
        .education-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
        .edu-card{padding:23px}
        .edu-card .edu-mark{color:#c4b5fd;font-size:12px;letter-spacing:2px;margin-bottom:18px}
        .edu-card h3{font-size:18px;margin:0 0 9px}
        .edu-card p{font-size:13px;color:var(--muted);line-height:1.7;margin:0}
        .fashion-note{margin-top:20px;text-align:center;color:var(--muted);font-size:13px}
        .contact-grid{display:grid;grid-template-columns:.8fr 1.2fr;gap:20px}
        .contact-card{padding:26px}
        .contact-card h3{font-size:21px;margin:0 0 12px}
        .contact-card p{color:var(--muted);font-size:13px;line-height:1.8}
        .contact-links{display:grid;gap:12px;margin-top:22px}
        .contact-links a{padding:13px 15px;border:1px solid var(--line);border-radius:12px;color:#dedbff;font-size:13px}
        .contact-form{display:grid;gap:13px}
        .contact-form input,.contact-form textarea{width:100%;border:1px solid rgba(167,139,250,.22);background:rgba(5,8,25,.55);color:white;border-radius:11px;padding:14px 15px;outline:none}
        .contact-form input:focus,.contact-form textarea:focus{border-color:#a78bfa}
        .contact-form textarea{min-height:130px;resize:vertical}
        .form-status{font-size:12px;color:#d8ccff;line-height:1.6}
        footer{position:relative;z-index:2;border-top:1px solid rgba(167,139,250,.15);padding:27px 0;color:var(--muted);font-size:12px}
        .footer-row{display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap}
        .footerlinks{display:flex;gap:17px;flex-wrap:wrap}
        .back-top{position:fixed;right:22px;bottom:22px;z-index:25;border:1px solid var(--line);background:#21164c;color:white;width:44px;height:44px;border-radius:50%;font-size:19px;cursor:pointer;box-shadow:0 8px 25px #050719}
        .modal-backdrop{position:fixed;inset:0;z-index:50;background:rgba(2,4,17,.82);backdrop-filter:blur(9px);display:grid;place-items:center;padding:20px}
        .project-modal{width:min(620px,100%);max-height:85vh;overflow:auto;background:linear-gradient(145deg,#171d49,#0c1230);border:1px solid rgba(196,181,253,.4);border-radius:22px;padding:29px;box-shadow:0 25px 90px rgba(0,0,0,.55);position:relative}
        .modal-close{position:absolute;right:17px;top:14px;border:1px solid var(--line);background:rgba(255,255,255,.05);color:white;width:34px;height:34px;border-radius:50%;font-size:20px;cursor:pointer}
        .project-modal h2{font-size:29px;margin:7px 45px 4px 0}
        .project-modal h3{font-size:15px;color:#d8ccff;margin:22px 0 9px}
        .project-modal p,.project-modal li{color:var(--muted);font-size:13px;line-height:1.8}
        .project-modal ul{padding-left:20px}
        @media(max-width:850px){
          .navlinks{gap:12px;font-size:11px}.hero{gap:25px}.photo-wrap{width:235px;height:235px}
          .skills-grid{grid-template-columns:repeat(2,1fr)}.education-grid{grid-template-columns:1fr}
        }
        @media(max-width:650px){
          .container{width:min(100% - 30px,520px)}header{height:68px}.menu-btn{display:block}
          .navlinks{display:none;position:absolute;top:68px;left:0;right:0;background:rgba(8,11,29,.98);padding:18px 22px 22px;flex-direction:column;align-items:stretch;border-bottom:1px solid var(--line)}
          .navlinks.open{display:flex}.navlinks a{padding:9px 4px;font-size:14px}.navlinks .nav-cta{text-align:center}
          .hero{grid-template-columns:1fr;text-align:center;padding:62px 0 70px;gap:48px;min-height:auto}
          .hero p{margin-left:auto;margin-right:auto}.hero-actions{justify-content:center}.photo-wrap{grid-row:1;width:190px;height:190px}
          .photo-caption{right:-17px;font-size:10px}.availability{justify-content:center}
          section{padding:65px 0}.about-grid,.projects-grid,.contact-grid{grid-template-columns:1fr}
          .skills-grid{grid-template-columns:1fr 1fr}.quick-facts{grid-template-columns:1fr 1fr}
          .section-head{margin-bottom:30px}.glass,.contact-card{padding:22px}
        }
        @media(max-width:390px){.skills-grid{grid-template-columns:1fr}.hero-actions .btn{width:100%}.photo-wrap{width:175px;height:175px}}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;animation:none!important;transition:none!important}}
      `}</style>

      <div className="butterflies" aria-hidden="true">
        <span>🦋</span><span>🦋</span><span>🦋</span><span>🦋</span><span>🦋</span><span>🦋</span>
      </div>

      <header>
        <div className="container nav">
          <a className="brand" href="#home" onClick={closeMenu}>MADUSHA<span>.</span></a>
          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">☰</button>
          <nav className={`navlinks ${menuOpen ? "open" : ""}`}>
            {["Home", "About", "Skills", "Projects", "Education", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
            ))}
            <a href={GITHUB} target="_blank" rel="noreferrer" onClick={closeMenu}>GitHub</a>
            <a href={ACTIONS} target="_blank" rel="noreferrer" onClick={closeMenu}>Actions</a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" onClick={closeMenu}>LinkedIn</a>
            <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's Connect ↗</a>
          </nav>
        </div>
      </header>

      <main>
        <div className="container hero" id="home">
          <div>
            <div className="eyebrow">WELCOME TO MY PORTFOLIO</div>
            <h1>MADUSHA<br /><span className="gradient-text">KAVIDUNI</span></h1>
            <h2>Software Engineering Undergraduate</h2>
            <p>
              I am an Information Technology undergraduate at the University of Colombo,
              interested in software development, web technologies, and creating useful,
              user-friendly digital experiences. I enjoy learning by building projects and
              exploring new technologies.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">Explore Projects ↗</a>
              <a className="btn btn-outline" href={CV} download="Madusha-Kaviduni-CV.pdf">Download CV ↓</a>
              <a className="btn btn-outline" href={GITHUB} target="_blank" rel="noreferrer">GitHub ↗</a>
              <a className="btn btn-outline" href={ACTIONS} target="_blank" rel="noreferrer">GitHub Actions ↗</a>
              <a className="btn btn-outline" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </div>
            <div className="availability"><span className="dot" /> Looking for a Software Development Internship</div>
          </div>
          <div className="photo-wrap">
            <div className="photo-ring" />
            <img className="profile-photo" src={PHOTO} alt="Madusha Kaviduni profile" />
            <div className="photo-caption">Creative mind · Tech enthusiast</div>
          </div>
        </div>

        <section id="about">
          <div className="container">
            <div className="section-head">
              <div className="eyebrow">GET TO KNOW ME</div>
              <h2>About <span className="gradient-text">Me</span></h2>
              <p>A little about my education, interests, and the direction I am growing towards.</p>
            </div>
            <div className="about-grid">
              <div className="glass">
                <h3>Who I Am</h3>
                <p>
                  I am a Software Engineering undergraduate following the Bachelor of
                  Information Technology programme at the University of Colombo. I am
                  developing my skills in programming, web development, databases, and
                  software engineering concepts.
                </p>
                <p>
                  I enjoy turning ideas into practical projects, learning through hands-on
                  experience, and improving both the functionality and appearance of the
                  applications I create.
                </p>
                <p>
                  Alongside technology, I have an interest in fashion design and creativity.
                  I believe that combining logical thinking with creative ideas helps me
                  approach problems from different perspectives.
                </p>
              </div>
              <div className="quick-facts">
                <div className="fact"><strong>Education</strong><span>University of Colombo · BIT</span></div>
                <div className="fact"><strong>Focus</strong><span>Software & Web Development</span></div>
                <div className="fact"><strong>Currently Learning</strong><span>React, Python & Firebase</span></div>
                <div className="fact"><strong>Career Goal</strong><span>Software Development Internship</span></div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills">
          <div className="container">
            <div className="section-head">
              <div className="eyebrow">WHAT I WORK WITH</div>
              <h2>My <span className="gradient-text">Skills</span></h2>
              <p>Technologies and creative skills I have been learning and practising.</p>
            </div>
            <div className="skills-grid">
              {skills.map(([name, description], index) => (
                <div className="skill-card" key={name}>
                  <div className="skill-icon">{["⌘", "JS", "⚛", "Py", "✦", "▤", "⌁", "◇", "✿"][index]}</div>
                  <h3>{name}</h3>
                  <p>{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects">
          <div className="container">
            <div className="section-head">
              <div className="eyebrow">MY WORK & LEARNING</div>
              <h2>Featured <span className="gradient-text">Projects</span></h2>
              <p>Explore the ideas and prototypes I have been developing. Select a project to learn more about its purpose, features, and technologies.</p>
            </div>
            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.name} onClick={() => setSelectedProject(project)} role="button" tabIndex={0}
                  onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") setSelectedProject(project); }}>
                  <div className="project-top">
                    <div><h3>{project.name}</h3><div className="project-type">{project.type}</div></div>
                    <span className="status">{project.status}</span>
                  </div>
                  <p>{project.description}</p>
                  <div className="tech">{project.tech}</div>
                  <div className="project-open">View project details →</div>
                </article>
              ))}
            </div>
            <div style={{textAlign:"center",marginTop:27}}>
              <a className="btn btn-outline" href={GITHUB} target="_blank" rel="noreferrer">Explore GitHub Profile ↗</a>
              <a className="btn btn-outline" style={{marginLeft:10}} href={REPOSITORY} target="_blank" rel="noreferrer">Portfolio Repository ↗</a>
            </div>
          </div>
        </section>

        <section id="education">
          <div className="container">
            <div className="section-head">
              <div className="eyebrow">MY LEARNING JOURNEY</div>
              <h2>Education & <span className="gradient-text">Certificates</span></h2>
              <p>My academic background and additional learning.</p>
            </div>
            <div className="education-grid">
              {education.map((item) => (
                <div className="edu-card" key={item.place + item.course}>
                  <div className="edu-mark">EDUCATION / CERTIFICATE</div>
                  <h3>{item.place}</h3>
                  <p>{item.course}<br /><span style={{color:"#c4b5fd"}}>{item.detail}</span></p>
                </div>
              ))}
            </div>
            <p className="fashion-note">I also enjoy creative work and exploring the connection between technology, design, and user experience.</p>
          </div>
        </section>

        <section id="contact">
          <div className="container">
            <div className="section-head">
              <div className="eyebrow">LET'S TALK</div>
              <h2>Get In <span className="gradient-text">Touch</span></h2>
              <p>Have an opportunity, project idea, or simply want to connect? Send me a message.</p>
            </div>
            <div className="contact-grid">
              <div className="contact-card">
                <h3>Connect With Me</h3>
                <p>I am open to learning opportunities, internships, collaboration, and conversations about technology and software development.</p>
                <div className="contact-links">
                  <a href={GITHUB} target="_blank" rel="noreferrer">⌘ &nbsp; GitHub Profile ↗</a>
                  <a href={LINKEDIN} target="_blank" rel="noreferrer">in &nbsp; LinkedIn Profile ↗</a>
                  <a href="https://www.ucsc.cmb.ac.lk/" target="_blank" rel="noreferrer">▣ &nbsp; University of Colombo School of Computing ↗</a>
                </div>
              </div>
              <div className="contact-card">
                <h3>Send a Message</h3>
                <form className="contact-form" onSubmit={handleSubmit}>
                  <input name="name" type="text" placeholder="Your name" required />
                  <input name="email" type="email" placeholder="Your email address" required />
                  <input name="_subject" type="text" placeholder="Subject" required />
                  <textarea name="message" placeholder="Write your message..." required />
                  <input type="text" name="_honey" style={{display:"none"}} tabIndex="-1" autoComplete="off" />
                  <button className="btn btn-primary" type="submit" disabled={sending}>{sending ? "Sending..." : "Send Message ↗"}</button>
                  {formStatus && <div className="form-status" role="status">{formStatus}</div>}
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-row">
          <div>© {new Date().getFullYear()} Madusha Kaviduni. All rights reserved.</div>
          <div className="footerlinks">
            <a href="#home">Home</a><a href="#projects">Projects</a>
            <a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
            <a href={ACTIONS} target="_blank" rel="noreferrer">Actions</a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </footer>

      {showTop && <button className="back-top" onClick={() => window.scrollTo({top:0,behavior:"smooth"})} aria-label="Back to top">↑</button>}

      {selectedProject && (
        <div className="modal-backdrop" onClick={() => setSelectedProject(null)} role="presentation">
          <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-title" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close project details">×</button>
            <div className="eyebrow">{selectedProject.status}</div>
            <h2 id="project-title">{selectedProject.name}</h2>
            <div className="project-type">{selectedProject.type}</div>
            <h3>Project Overview</h3>
            <p>{selectedProject.description}</p>
            <h3>Purpose</h3>
            <p>{selectedProject.purpose}</p>
            <h3>Key Features / Planned Features</h3>
            <ul>{selectedProject.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            <h3>Technologies</h3>
            <p>{selectedProject.tech}</p>
            <p style={{fontSize:11}}>Project status is shown transparently; features may still be under development.</p>
            <a className="btn btn-primary" href={selectedProject.link} target="_blank" rel="noreferrer">Visit GitHub Profile ↗</a>
          </div>
        </div>
      )}
    </div>
  );
}
