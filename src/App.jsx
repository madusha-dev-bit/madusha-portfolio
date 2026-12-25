
import React, { useState } from "react";

const ENDPOINT = "https://formsubmit.app/f/a9fkpyuhes";

const PHOTO =
  "https://raw.githubusercontent.com/madusha-dev-bit/madusha-portfolio/main/Madusha-Portfolio-Photo-1.png";

const GITHUB = "https://github.com/madusha-dev-bit";

const REPOSITORY =
  "https://github.com/madusha-dev-bit/madusha-portfolio";

const ACTIONS =
  "https://github.com/madusha-dev-bit/madusha-portfolio/actions";

const LINKEDIN =
  "https://www.linkedin.com/in/madhusha-kavidhuni-788350380/";

const CV = `${import.meta.env.BASE_URL}cv.pdf`;

const skills = [
  "HTML & CSS",
  "JavaScript",
  "React",
  "Python",
  "Firebase",
  "Database",
  "Git & GitHub",
  "UI Design",
  "Fashion Design",
];

const projects = [
  {
    number: "01",
    name: "QueueSmart",
    category: "SMART QUEUE MANAGEMENT",
    description:
      "A digital queue management system designed to improve queue handling and provide a more organized service experience.",
    tags: ["React", "Firebase", "JavaScript"],
    icon: "⌁",
    github: GITHUB,
  },
  {
    number: "02",
    name: "DocuVault",
    category: "DOCUMENT MANAGEMENT",
    description:
      "A document management application that helps users organize and manage important digital documents.",
    tags: ["HTML", "CSS", "JavaScript"],
    icon: "▤",
    github: GITHUB,
  },
  {
    number: "03",
    name: "UniLMS",
    category: "UNIVERSITY LEARNING SYSTEM",
    description:
      "A university learning management system concept with student access, learning resources and academic management features.",
    tags: ["Firebase", "JavaScript", "Database"],
    icon: "⌂",
    github: GITHUB,
  },
];

const education = [
  {
    date: "UNDERGRADUATE",
    place: "University of Colombo",
    course: "Bachelor of Information Technology",
    detail:
      "Currently pursuing undergraduate studies in information technology, developing knowledge in programming, software development and computing.",
  },
  {
    date: "CERTIFICATE",
    place: "University of Moratuwa",
    course: "Python for Beginners",
    detail:
      "Completed a beginner-level certificate course in Python programming.",
  },
  {
    date: "DIPLOMA",
    place: "Alison",
    course: "Diploma in Fashion Design",
    detail:
      "Completed a diploma covering fashion design and creative design concepts.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [sending, setSending] = useState(false);

  const navItems = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Education",
    "Contact",
  ];

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSending(true);
    setFormStatus("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setFormStatus(
          "Thank you! Your message has been sent successfully."
        );
        form.reset();
      } else {
        setFormStatus(
          "Unable to send your message. Please try again."
        );
      }
    } catch (error) {
      setFormStatus(
        "Something went wrong. Please try again later."
      );
    } finally {
      setSending(false);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

        :root {
          --bg: #090b16;
          --surface: #111426;
          --surface2: #171b31;
          --purple: #a78bfa;
          --pink: #e8b4c8;
          --white: #f8f7ff;
          --muted: #a4a8bc;
          --line: rgba(255,255,255,.09);
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html {
          scroll-behavior: smooth;
          scroll-padding-top: 90px;
        }

        body {
          background: var(--bg);
          color: var(--white);
          font-family: 'DM Sans', sans-serif;
          overflow-x: hidden;
        }

        button, input, textarea {
          font: inherit;
        }

        button, a {
          -webkit-tap-highlight-color: transparent;
        }

        a {
          color: inherit;
          text-decoration: none;
        }

        button {
          cursor: pointer;
        }

        .portfolio {
          position: relative;
          min-height: 100vh;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 15% 8%, rgba(113,75,190,.14), transparent 35%),
            radial-gradient(ellipse at 90% 48%, rgba(92,65,145,.10), transparent 35%),
            var(--bg);
        }

        .container {
          width: min(1120px, 90%);
          margin: auto;
        }

        .site-header {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(9,11,22,.92);
          backdrop-filter: blur(18px);
          border-bottom: 1px solid var(--line);
        }

        .nav {
          min-height: 76px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
        }

        .brand {
          font-family: 'Manrope', sans-serif;
          font-size: 19px;
          font-weight: 800;
          letter-spacing: -.8px;
          white-space: nowrap;
        }

        .brand span {
          color: var(--purple);
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .nav-links a {
          color: var(--muted);
          font-size: 11px;
          font-weight: 600;
          transition: .25s;
          white-space: nowrap;
        }

        .nav-links a:hover {
          color: var(--pink);
        }

        .nav-contact {
          border: 1px solid rgba(167,139,250,.55);
          border-radius: 8px;
          padding: 10px 13px;
          color: var(--white) !important;
        }

        .nav-external {
          color: var(--pink) !important;
        }

        .menu-toggle {
          display: none;
          border: 1px solid var(--line);
          background: var(--surface);
          color: white;
          border-radius: 8px;
          padding: 8px 12px;
          font-size: 20px;
        }

        section {
          position: relative;
          padding: 105px 0;
        }

        .hero {
          min-height: 670px;
          display: flex;
          align-items: center;
          padding: 85px 0;
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 1.2fr .8fr;
          align-items: center;
          gap: 65px;
        }

        .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--pink);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          margin-bottom: 22px;
        }

        .eyebrow::before {
          content: "";
          width: 27px;
          height: 1px;
          background: var(--pink);
        }

        .hero h1 {
          font-family: 'Manrope', sans-serif;
          font-size: clamp(43px, 6vw, 76px);
          line-height: 1.08;
          letter-spacing: -3px;
          font-weight: 800;
          margin-bottom: 18px;
        }

        .hero h1 span {
          color: var(--purple);
        }

        .hero-role {
          color: var(--pink);
          font-size: clamp(15px, 2vw, 19px);
          font-weight: 600;
          line-height: 1.7;
          margin-bottom: 18px;
        }

        .hero-description {
          max-width: 560px;
          color: var(--muted);
          font-size: 14px;
          line-height: 2;
          margin-bottom: 30px;
        }

        .hero-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 13px;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 13px 20px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 800;
          transition: .25s ease;
          border: 1px solid transparent;
        }

        .btn-primary {
          color: #0b0b17;
          background: linear-gradient(120deg, #c4a9ff, #e8b4c8);
        }

        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(167,139,250,.2);
        }

        .btn-outline {
          border-color: var(--line);
          color: var(--white);
          background: rgba(255,255,255,.025);
        }

        .btn-outline:hover {
          border-color: var(--purple);
          color: var(--pink);
          transform: translateY(-3px);
        }

        .hero-photo-area {
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
        }

        .photo-glow {
          position: absolute;
          width: 270px;
          height: 270px;
          border-radius: 50%;
          background: rgba(142,108,220,.18);
          filter: blur(55px);
        }

        .photo-frame {
          position: relative;
          width: 210px;
          height: 210px;
          padding: 6px;
          border-radius: 50%;
          background: linear-gradient(140deg, var(--purple), var(--pink), #6e5aa7);
          box-shadow: 0 0 0 12px rgba(167,139,250,.045),
                      0 22px 65px rgba(0,0,0,.4);
          animation: photoFloat 5s ease-in-out infinite;
        }

        .photo-frame img {
          display: block;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
          object-position: center 25%;
          border: 3px solid var(--bg);
        }

        .photo-caption {
          text-align: center;
          color: var(--muted);
          font-size: 11px;
          margin-top: 25px;
          letter-spacing: 1px;
        }

        @keyframes photoFloat {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .hero-status {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 25px;
          color: var(--muted);
          font-size: 11px;
        }

        .status-dot {
          width: 8px;
          height: 8px;
          background: #75d6a2;
          border-radius: 50%;
          box-shadow: 0 0 12px rgba(117,214,162,.6);
        }

        /* Floating butterflies */

        .butterfly-layer {
          position: fixed;
          inset: 0;
          z-index: 2;
          overflow: hidden;
          pointer-events: none;
        }

        .butterfly {
          position: absolute;
          bottom: -70px;
          color: var(--pink);
          font-size: 24px;
          opacity: 0;
          text-shadow: 0 0 14px rgba(232,180,200,.5);
          animation: butterflyFly 19s linear infinite;
        }

        .butterfly:nth-child(1) {
          left: 7%;
          font-size: 21px;
          animation-duration: 22s;
          animation-delay: 0s;
        }

        .butterfly:nth-child(2) {
          left: 22%;
          font-size: 16px;
          animation-duration: 26s;
          animation-delay: 4s;
        }

        .butterfly:nth-child(3) {
          left: 43%;
          font-size: 25px;
          animation-duration: 23s;
          animation-delay: 8s;
        }

        .butterfly:nth-child(4) {
          left: 66%;
          font-size: 18px;
          animation-duration: 28s;
          animation-delay: 2s;
        }

        .butterfly:nth-child(5) {
          left: 86%;
          font-size: 23px;
          animation-duration: 24s;
          animation-delay: 11s;
        }

        .butterfly:nth-child(6) {
          left: 55%;
          font-size: 14px;
          animation-duration: 30s;
          animation-delay: 15s;
        }

        @keyframes butterflyFly {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: .65;
          }
          25% {
            transform: translate3d(35px, -25vh, 0) rotate(15deg);
          }
          50% {
            transform: translate3d(-30px, -50vh, 0) rotate(-15deg);
            opacity: .7;
          }
          75% {
            transform: translate3d(45px, -75vh, 0) rotate(12deg);
          }
          100% {
            transform: translate3d(-20px, -110vh, 0) rotate(-12deg);
            opacity: 0;
          }
        }

        .section-heading {
          margin-bottom: 45px;
        }

        .section-label {
          color: var(--pink);
          font-size: 11px;
          letter-spacing: 2.5px;
          font-weight: 800;
          margin-bottom: 13px;
          text-transform: uppercase;
        }

        .section-heading h2 {
          font-family: 'Manrope', sans-serif;
          font-size: clamp(29px, 4vw, 43px);
          letter-spacing: -1.5px;
          line-height: 1.2;
        }

        .section-heading h2 span {
          color: var(--purple);
        }

        .section-description {
          color: var(--muted);
          font-size: 13px;
          line-height: 1.9;
          max-width: 610px;
          margin-top: 15px;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1.2fr .8fr;
          gap: 25px;
        }

        .panel {
          background: linear-gradient(145deg, rgba(23,27,49,.95), rgba(14,17,32,.95));
          border: 1px solid var(--line);
          border-radius: 15px;
          padding: 30px;
        }

        .about-text {
          color: var(--muted);
          font-size: 13px;
          line-height: 2.1;
        }

        .about-text strong {
          color: var(--white);
        }

        .about-highlights {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-top: 25px;
        }

        .highlight {
          border: 1px solid var(--line);
          background: rgba(255,255,255,.025);
          border-radius: 10px;
          padding: 17px;
        }

        .highlight strong {
          display: block;
          color: var(--purple);
          font-family: 'Manrope', sans-serif;
          font-size: 16px;
          margin-bottom: 5px;
        }

        .highlight span {
          color: var(--muted);
          font-size: 10px;
          line-height: 1.5;
        }

        .about-side h3 {
          font-size: 16px;
          margin-bottom: 20px;
        }

        .detail-row {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          padding: 14px 0;
          border-bottom: 1px solid var(--line);
          font-size: 11px;
        }

        .detail-row:last-child {
          border-bottom: 0;
        }

        .detail-row span:first-child {
          color: var(--muted);
        }

        .detail-row span:last-child {
          color: var(--pink);
          text-align: right;
          font-weight: 600;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 15px;
        }

        .skill-card {
          background: var(--surface);
          border: 1px solid var(--line);
          border-radius: 11px;
          padding: 21px;
          transition: .25s;
        }

        .skill-card:hover {
          transform: translateY(-5px);
          border-color: rgba(167,139,250,.6);
          background: var(--surface2);
        }

        .skill-icon {
          color: var(--purple);
          font-size: 20px;
          margin-bottom: 13px;
        }

        .skill-card h3 {
          font-size: 13px;
          font-weight: 700;
        }

        .skill-note {
          color: var(--muted);
          font-size: 10px;
          margin-top: 7px;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 17px;
        }

        .project-card {
          position: relative;
          display: flex;
          flex-direction: column;
          min-height: 310px;
          padding: 25px;
          border-radius: 13px;
          background: linear-gradient(150deg, #171b31, #101323);
          border: 1px solid var(--line);
          transition: .3s;
        }

        .project-card:hover {
          transform: translateY(-7px);
          border-color: rgba(167,139,250,.55);
          box-shadow: 0 20px 45px rgba(0,0,0,.2);
        }

        .project-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 26px;
        }

        .project-number {
          color: var(--pink);
          font-size: 11px;
          letter-spacing: 2px;
          font-weight: 800;
        }

        .project-icon {
          width: 42px;
          height: 42px;
          display: grid;
          place-items: center;
          border-radius: 10px;
          background: rgba(167,139,250,.12);
          color: var(--purple);
          font-size: 23px;
        }

        .project-category {
          color: var(--pink);
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.5px;
          margin-bottom: 10px;
        }

        .project-card h3 {
          font-family: 'Manrope', sans-serif;
          font-size: 21px;
          margin-bottom: 13px;
        }

        .project-card p {
          color: var(--muted);
          font-size: 11px;
          line-height: 1.9;
          flex: 1;
        }

        .tags {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin-top: 22px;
        }

        .tag {
          color: #c9b9ef;
          font-size: 9px;
          padding: 6px 9px;
          background: rgba(167,139,250,.09);
          border: 1px solid rgba(167,139,250,.14);
          border-radius: 5px;
        }

        .project-link {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          margin-top: 19px;
          color: var(--pink);
          font-size: 11px;
          font-weight: 700;
        }

        .project-link:hover {
          color: var(--white);
        }

        .education-list {
          display: grid;
          gap: 16px;
          max-width: 850px;
        }

        .education-card {
          display: grid;
          grid-template-columns: 130px 1fr;
          gap: 20px;
          padding: 25px;
          border: 1px solid var(--line);
          border-radius: 12px;
          background: var(--surface);
          transition: .25s;
        }

        .education-card:hover {
          border-color: rgba(167,139,250,.5);
          transform: translateX(4px);
        }

        .education-date {
          color: var(--pink);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1px;
          padding-top: 4px;
        }

        .education-card h3 {
          font-size: 15px;
          margin-bottom: 6px;
        }

        .education-card h4 {
          color: var(--purple);
          font-size: 12px;
          font-weight: 600;
          margin-bottom: 9px;
        }

        .education-card p {
          color: var(--muted);
          font-size: 11px;
          line-height: 1.8;
        }

        .fashion-note {
          margin-top: 20px;
          padding: 18px 20px;
          border: 1px solid rgba(232,180,200,.18);
          border-radius: 10px;
          background: rgba(232,180,200,.045);
        }

        .fashion-note h3 {
          color: var(--pink);
          font-size: 13px;
          margin-bottom: 7px;
        }

        .fashion-note p {
          color: var(--muted);
          font-size: 11px;
          line-height: 1.9;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: .8fr 1.2fr;
          gap: 30px;
        }

        .contact-info h3 {
          font-size: 20px;
          margin-bottom: 13px;
        }

        .contact-info > p {
          color: var(--muted);
          font-size: 12px;
          line-height: 1.9;
          margin-bottom: 25px;
        }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 14px 0;
          border-bottom: 1px solid var(--line);
        }

        .contact-icon {
          width: 37px;
          height: 37px;
          display: grid;
          place-items: center;
          background: rgba(167,139,250,.12);
          color: var(--purple);
          border-radius: 9px;
        }

        .contact-item small {
          display: block;
          color: var(--muted);
          font-size: 9px;
          margin-bottom: 4px;
        }

        .contact-item strong {
          font-size: 11px;
        }

        .contact-form {
          display: grid;
          gap: 14px;
        }

        .form-group {
          display: grid;
          gap: 7px;
        }

        .form-group label {
          color: #d7d5e4;
          font-size: 11px;
          font-weight: 600;
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 13px 14px;
          border: 1px solid var(--line);
          border-radius: 8px;
          outline: none;
          color: var(--white);
          background: #0c1020;
          font-size: 12px;
          transition: .2s;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          border-color: var(--purple);
          box-shadow: 0 0 0 3px rgba(167,139,250,.08);
        }

        .form-group textarea {
          min-height: 125px;
          resize: vertical;
        }

        .form-status {
          color: var(--pink);
          font-size: 11px;
          line-height: 1.6;
        }

        .footer {
          border-top: 1px solid var(--line);
          padding: 35px 0;
          background: rgba(7,9,18,.6);
        }

        .footer-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
        }

        .footer-brand {
          font-family: 'Manrope', sans-serif;
          font-size: 15px;
          font-weight: 800;
        }

        .footer p {
          color: var(--muted);
          font-size: 10px;
          line-height: 1.8;
        }

        .footer-links {
          display: flex;
          gap: 18px;
        }

        .footer-links a {
          color: var(--muted);
          font-size: 11px;
        }

        .footer-links a:hover {
          color: var(--pink);
        }

        .back-top {
          position: fixed;
          z-index: 80;
          right: 20px;
          bottom: 20px;
          width: 42px;
          height: 42px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(167,139,250,.4);
          border-radius: 10px;
          color: var(--white);
          background: #171b31;
          font-size: 19px;
          transition: .2s;
        }

        .back-top:hover {
          background: #282044;
          transform: translateY(-3px);
        }

        a:focus-visible,
        button:focus-visible {
          outline: 2px solid var(--pink);
          outline-offset: 4px;
        }

        @media (max-width: 850px) {
          .nav-links { gap: 12px; }
          .nav-links a { font-size: 10px; }
          .hero-grid { gap: 30px; }
          .projects-grid { grid-template-columns: repeat(2, 1fr); }
          .skills-grid { grid-template-columns: repeat(3, 1fr); }
        }

        @media (max-width: 650px) {
          section { padding: 75px 0; }
          .nav { min-height: 66px; }
          .menu-toggle { display: block; }

          .nav-links {
            display: none;
            position: absolute;
            top: 66px;
            left: 0;
            right: 0;
            padding: 20px 5%;
            background: #101323;
            border-bottom: 1px solid var(--line);
            flex-direction: column;
            align-items: stretch;
            gap: 0;
          }

          .nav-links.open { display: flex; }

          .nav-links a {
            font-size: 12px;
            padding: 13px 5px;
            border-bottom: 1px solid var(--line);
          }

          .nav-contact {
            margin-top: 10px;
            text-align: center;
          }

          .hero {
            min-height: auto;
            padding: 65px 0 75px;
          }

          .hero-grid {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 45px;
          }

          .hero-copy { order: 2; }
          .hero-photo-area { order: 1; }

          .hero h1 {
            font-size: clamp(40px, 12vw, 59px);
            letter-spacing: -2px;
          }

          .hero-description {
            margin-left: auto;
            margin-right: auto;
          }

          .hero-buttons { justify-content: center; }
          .eyebrow { justify-content: center; }
          .hero-status { justify-content: center; }

          .photo-frame {
            width: 175px;
            height: 175px;
          }

          .photo-glow {
            width: 220px;
            height: 220px;
          }

          .about-grid,
          .contact-grid {
            grid-template-columns: 1fr;
          }

          .skills-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 10px;
          }

          .skill-card { padding: 16px; }

          .projects-grid { grid-template-columns: 1fr; }
          .project-card { min-height: 275px; }

          .education-card {
            grid-template-columns: 1fr;
            gap: 9px;
            padding: 21px;
          }

          .education-date { margin-bottom: 3px; }

          .panel { padding: 22px; }
          .section-heading { margin-bottom: 30px; }
          .footer-inner {
            flex-direction: column;
            text-align: center;
          }
          .footer-links { justify-content: center; }
        }

        @media (max-width: 360px) {
          .skills-grid { grid-template-columns: 1fr 1fr; }
          .hero-buttons .btn { width: 100%; }
          .about-highlights { grid-template-columns: 1fr 1fr; }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            scroll-behavior: auto !important;
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }
        }

        @media print {
          body, .portfolio {
            background: white !important;
            color: #111 !important;
          }

          .site-header, .back-top, .hero-buttons,
          .contact-form, .butterfly-layer {
            display: none !important;
          }

          section { padding: 25px 0; }

          .panel, .project-card, .skill-card,
          .education-card {
            background: white !important;
            color: #111 !important;
            border: 1px solid #ddd !important;
            break-inside: avoid;
          }

          p, .about-text, .section-description,
          .project-card p, .education-card p,
          .detail-row span:first-child {
            color: #444 !important;
          }

          .hero-grid, .about-grid, .contact-grid {
            grid-template-columns: 1fr 1fr;
          }

          a { color: #333 !important; }
        }
      `}</style>

      {/* Floating butterfly animation */}
      <div className="butterfly-layer" aria-hidden="true">
        <span className="butterfly">🦋</span>
        <span className="butterfly">🦋</span>
        <span className="butterfly">🦋</span>
        <span className="butterfly">🦋</span>
        <span className="butterfly">🦋</span>
        <span className="butterfly">🦋</span>
      </div>

      <header className="site-header">
        <div className="container nav">
          <a className="brand" href="#home">
            MADUSHA<span>.</span>
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "×" : "☰"}
          </button>

          <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={closeMenu}
              >
                {item}
              </a>
            ))}

            <a
              className="nav-external"
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
            >
              GitHub ↗
            </a>

            <a
              className="nav-external"
              href={ACTIONS}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
            >
              Actions ↗
            </a>

            <a
              className="nav-external"
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
            >
              LinkedIn ↗
            </a>

            <a
              className="nav-contact"
              href="#contact"
              onClick={closeMenu}
            >
              Let's Connect ↗
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow">
                SOFTWARE DEVELOPMENT & LEARNING
              </div>

              <h1>
                MADUSHA
                <br />
                <span>KAVIDUNI.</span>
              </h1>

              <p className="hero-role">
                Software Engineering Undergraduate
                <br />
                Aspiring Software Development Intern
              </p>

              <p className="hero-description">
                I am an undergraduate student at the University of
                Colombo, currently learning and developing my knowledge
                in software development. I am interested in understanding
                how software applications are created, exploring
                technologies and improving my problem-solving skills.
                I am looking forward to gaining practical experience
                through an internship opportunity.
              </p>

              <div className="hero-buttons">
                <a className="btn btn-primary" href="#projects">
                  Explore My Projects ↗
                </a>

                <a
                  className="btn btn-outline"
                  href={CV}
                  download="Madusha_Kaviduni_CV.pdf"
                >
                  Download CV ↓
                </a>

                <a
                  className="btn btn-outline"
                  href={GITHUB}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>

                <a
                  className="btn btn-outline"
                  href={ACTIONS}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub Actions ↗
                </a>

                <a
                  className="btn btn-outline"
                  href={LINKEDIN}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn ↗
                </a>
              </div>

              <div className="hero-status">
                <span className="status-dot"></span>
                Looking for a Software Development Internship
              </div>
            </div>

            <div className="hero-photo-area">
              <div>
                <div className="photo-glow"></div>
                <div className="photo-frame">
                  <img src={PHOTO} alt="Madusha Kaviduni" />
                </div>
                <p className="photo-caption">
                  LEARNING · CREATIVITY · GROWTH
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="about">
          <div className="container">
            <div className="section-heading">
              <div className="section-label">01 / ABOUT ME</div>
              <h2>
                A little about <span>my journey.</span>
              </h2>
              <p className="section-description">
                My academic journey, learning interests and future
                aspirations in software development.
              </p>
            </div>

            <div className="about-grid">
              <div className="panel">
                <p className="about-text">
                  I am <strong>Madusha Kaviduni</strong>, an undergraduate
                  student at the <strong>University of Colombo</strong>,
                  currently building my knowledge in software development.
                  <br /><br />
                  I am still learning and exploring different areas of
                  software development, including programming, web
                  technologies and databases. I enjoy understanding how
                  applications work, learning new concepts and improving
                  my problem-solving abilities through practical projects.
                  <br /><br />
                  My current career goal is to gain industry exposure
                  through a <strong>Software Development Internship</strong>.
                  I hope to learn from experienced professionals, work
                  with real-world tasks and gradually improve my technical
                  and professional skills.
                  <br /><br />
                  Alongside my interest in technology, I also have a small
                  creative interest in <strong>fashion design</strong>.
                  I enjoy exploring design ideas and creative concepts.
                </p>

                <div className="about-highlights">
                  <div className="highlight">
                    <strong>BIT</strong>
                    <span>Undergraduate studies</span>
                  </div>

                  <div className="highlight">
                    <strong>Learning</strong>
                    <span>Software development</span>
                  </div>

                  <div className="highlight">
                    <strong>Internship</strong>
                    <span>Career goal</span>
                  </div>

                  <div className="highlight">
                    <strong>Creative</strong>
                    <span>Interest in design</span>
                  </div>
                </div>
              </div>

              <div className="panel about-side">
                <h3>Academic & Career Overview</h3>

                <div className="detail-row">
                  <span>Name</span>
                  <span>Madusha Kaviduni</span>
                </div>

                <div className="detail-row">
                  <span>Current Status</span>
                  <span>Undergraduate Student</span>
                </div>

                <div className="detail-row">
                  <span>University</span>
                  <span>University of Colombo</span>
                </div>

                <div className="detail-row">
                  <span>Learning Area</span>
                  <span>Software Development</span>
                </div>

                <div className="detail-row">
                  <span>Career Goal</span>
                  <span>Internship</span>
                </div>

                <div className="detail-row">
                  <span>Creative Interest</span>
                  <span>Fashion Design</span>
                </div>

                <div className="detail-row">
                  <span>GitHub</span>
                  <span>madusha-dev-bit</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills">
          <div className="container">
            <div className="section-heading">
              <div className="section-label">02 / SKILLS & LEARNING</div>
              <h2>
                Technologies & <span>skills.</span>
              </h2>
              <p className="section-description">
                Technologies and creative skills I have been exploring
                through my studies, self-learning and personal projects.
                I am continuously learning and improving my knowledge.
              </p>
            </div>

            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div className="skill-card" key={skill}>
                  <div className="skill-icon">
                    {["⌘", "</>", "⚛", "Py", "◈", "▦", "⑂", "✧", "◇"][index]}
                  </div>

                  <h3>{skill}</h3>

                  <p className="skill-note">
                    Learning & practical experience
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects">
          <div className="container">
            <div className="section-heading">
              <div className="section-label">03 / SELECTED WORK</div>
              <h2>
                Projects I've <span>worked on.</span>
              </h2>
              <p className="section-description">
                A selection of personal projects and learning experiences
                that help me understand software concepts and develop
                practical skills.
              </p>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.name}>
                  <div className="project-top">
                    <span className="project-number">
                      {project.number} / PROJECT
                    </span>

                    <span className="project-icon">
                      {project.icon}
                    </span>
                  </div>

                  <div className="project-category">
                    {project.category}
                  </div>

                  <h3>{project.name}</h3>

                  <p>{project.description}</p>

                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    className="project-link"
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View GitHub Profile ↗
                  </a>
                </article>
              ))}
            </div>

            <div style={{ marginTop: 30, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a
                className="btn btn-outline"
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
              >
                Explore More on GitHub ↗
              </a>

              <a
                className="btn btn-outline"
                href={ACTIONS}
                target="_blank"
                rel="noreferrer"
              >
                View GitHub Actions ↗
              </a>
            </div>
          </div>
        </section>

        <section id="education">
          <div className="container">
            <div className="section-heading">
              <div className="section-label">04 / EDUCATION</div>
              <h2>
                Education & <span>certifications.</span>
              </h2>
              <p className="section-description">
                My academic background and additional learning
                experiences.
              </p>
            </div>

            <div className="education-list">
              {education.map((item) => (
                <article className="education-card" key={item.course}>
                  <div className="education-date">
                    {item.date}
                  </div>

                  <div>
                    <h3>{item.place}</h3>
                    <h4>{item.course}</h4>
                    <p>{item.detail}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="fashion-note">
              <h3>Creative Interest – Fashion Design</h3>
              <p>
                I also enjoy exploring fashion design as a creative
                interest. It allows me to express ideas through colours,
                styles and design concepts alongside my technology studies.
              </p>
            </div>
          </div>
        </section>

        <section id="contact">
          <div className="container">
            <div className="section-heading">
              <div className="section-label">05 / CONTACT</div>
              <h2>
                Let's start a <span>conversation.</span>
              </h2>
              <p className="section-description">
                Interested in connecting, discussing learning
                opportunities or sharing something interesting?
                Feel free to get in touch.
              </p>
            </div>

            <div className="contact-grid">
              <div className="panel contact-info">
                <h3>Get in touch</h3>

                <p>
                  I am interested in learning, connecting with people
                  and exploring opportunities to gain practical
                  experience in software development.
                </p>

                <div className="contact-item">
                  <span className="contact-icon">⌘</span>
                  <div>
                    <small>GITHUB</small>
                    <strong>
                      <a
                        href={GITHUB}
                        target="_blank"
                        rel="noreferrer"
                      >
                        madusha-dev-bit ↗
                      </a>
                    </strong>
                  </div>
                </div>

                <div className="contact-item">
                  <span className="contact-icon">in</span>
                  <div>
                    <small>LINKEDIN</small>
                    <strong>
                      <a
                        href={LINKEDIN}
                        target="_blank"
                        rel="noreferrer"
                      >
                        LinkedIn Profile ↗
                      </a>
                    </strong>
                  </div>
                </div>

                <div className="contact-item">
                  <span className="contact-icon">⌂</span>
                  <div>
                    <small>UNIVERSITY</small>
                    <strong>University of Colombo</strong>
                  </div>
                </div>

                <div className="contact-item">
                  <span className="contact-icon">✉</span>
                  <div>
                    <small>CONTACT</small>
                    <strong>Send a message using the form</strong>
                  </div>
                </div>
              </div>

              <div className="panel">
                <form
                  className="contact-form"
                  onSubmit={handleSubmit}
                >
                  <div className="form-group">
                    <label htmlFor="name">Your Name</label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="Enter your email"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject">Subject</label>

                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      placeholder="What is this about?"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Message</label>

                    <textarea
                      id="message"
                      name="message"
                      placeholder="Write your message here..."
                      required
                    ></textarea>
                  </div>

                  <input
                    type="hidden"
                    name="_subject"
                    value="New Portfolio Contact Message"
                  />

                  <button
                    className="btn btn-primary"
                    type="submit"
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
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <div className="footer-brand">
              MADUSHA
              <span style={{ color: "var(--purple)" }}>.</span>
            </div>

            <p>Software Engineering Undergraduate</p>
            <p>Aspiring Software Development Intern</p>
          </div>

          <p>
            © {new Date().getFullYear()} Madusha Kaviduni.
            <br />
            Designed with purpose and creativity.
          </p>

          <div className="footer-links">
            <a href="#home">Home</a>

            <a href="#projects">Projects</a>

            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href={ACTIONS}
              target="_blank"
              rel="noreferrer"
            >
              Actions ↗
            </a>

            <a
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </footer>

      <button
        className="back-top"
        aria-label="Back to top"
        onClick={() =>
          window.scrollTo({ top: 0, behavior: "smooth" })
        }
      >
        ↑
      </button>
    </div>
  );
}

export default App;
