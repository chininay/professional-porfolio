import React, { useState } from 'react';

function HomePage() {
  const [selectedCert, setSelectedCert] = useState(null);
  const [showContact, setShowContact] = useState(false);

  return (
    <>
      {/* ── Top bar (Sticky) ── */}
      <div className="h-topbar">
        <span className="h-index">CHING'S PORTFOLIO</span>

        <nav className="h-nav">
          {['About', 'Education', 'Projects', 'Achievements', 'Competitions', 'Leadership', 'Certificates', 'Skills', 'Resume'].map(function (item) {
            const isResume = item === 'Resume';
            return (
              <a
                key={item}
                href={isResume ? '/Resume.pdf' : `#${item.toLowerCase()}`}
                className="h-nav-link"
                target={isResume ? '_blank' : undefined}
                rel={isResume ? 'noopener noreferrer' : undefined}
              >
                {item}
              </a>
            );
          })}
        </nav>

        <div className="h-status">
          <span className="h-status-dot" aria-hidden="true" />
          Open to work
        </div>
      </div>

      {/* ══════════════════════════════════════════
          HERO SECTION
      ══════════════════════════════════════════ */}
      <section id="home" className="hero">

        {/* ── Decorative background elements ── */}
        <div className="hero-noise" aria-hidden="true" />
        <div className="hero-grid-overlay" aria-hidden="true" />
        <div className="hero-orb hero-orb--1" aria-hidden="true" />
        <div className="hero-orb hero-orb--2" aria-hidden="true" />
        <div className="hero-orb hero-orb--3" aria-hidden="true" />
        <div className="hero-orb hero-orb--4" aria-hidden="true" />
        <div className="hero-orb hero-orb--5" aria-hidden="true" />

        <div className="hero-shapes" aria-hidden="true">
          <div className="hero-shape hero-shape--circle-1" />
          <div className="hero-shape hero-shape--circle-2" />
          <div className="hero-shape hero-shape--square-1" />
          <div className="hero-shape hero-shape--square-2" />
        </div>

        <div className="hero-particles" aria-hidden="true">
          {[...Array(24)].map((_, i) => (
            <span key={i} className={`hero-particle hero-particle--${i + 1}`} />
          ))}
        </div>

        <div className="hero-corner hero-corner--tl" aria-hidden="true" />
        <div className="hero-corner hero-corner--tr" aria-hidden="true" />
        <div className="hero-corner hero-corner--bl" aria-hidden="true" />
        <div className="hero-corner hero-corner--br" aria-hidden="true" />

        <div className="hero-waves" aria-hidden="true">
          <svg className="hero-wave-line" viewBox="0 0 1440 320" preserveAspectRatio="none">
            <path d="M0,160 Q360,260 720,160 T1440,160" />
          </svg>
          <svg className="hero-wave-line" viewBox="0 0 1440 320" preserveAspectRatio="none">
            <path d="M0,100 Q360,200 720,100 T1440,100" />
          </svg>
          <svg className="hero-wave-line" viewBox="0 0 1440 320" preserveAspectRatio="none">
            <path d="M0,220 Q360,320 720,220 T1440,220" />
          </svg>
        </div>

        {/* ── Two-column body ── */}
        <div className="h-body">

          {/* LEFT — oval photo */}
          <div className="h-col h-col--left">
            <div className="h-oval-wrap">
              <div className="h-oval-ring" aria-hidden="true" />
              <img
                src={require('./pics/chin2.jpg')}
                alt="Francine Mae Hirang"
                className="h-oval-img"
              />
              <div className="h-oval-badge">
                <span className="h-badge-dot" aria-hidden="true" />
                Open to opportunities
              </div>
            </div>
          </div>

          {/* ── Vertical gradient divider ── */}
          <div className="h-divider-line" aria-hidden="true" />

          {/* RIGHT — name + all content */}
          <div className="h-col h-col--right">

            <div className="h-name-block">
              <p className="h-role">
                <span className="h-role-text">Computer Engineering Student</span>
                <span className="h-role-cursor" aria-hidden="true" />
              </p>
              <div className="h-name-glow" aria-hidden="true" />
              <h1 className="h-name">
                <span className="h-name-given">Francince Mae R.</span>
                <span className="h-name-family">Hirang</span>
              </h1>
            </div>

            <div className="h-chips">
              <span className="h-chip">Embedded Systems</span>
              <span className="h-chip h-chip--ghost">FPGA & HDL</span>
              <span className="h-chip">Web Dev</span>
              <span className="h-chip h-chip--ghost">Aspiring SWE</span>
            </div>

            <div className="h-cta-row">
              <a href="#projects" className="h-cta h-cta--solid">View Work</a>
              <a href="/Resume.pdf" target="_blank" rel="noopener noreferrer" className="h-cta h-cta--line">Resume</a>
              <button onClick={() => setShowContact(true)} className="h-cta h-cta--line">Let's Talk</button>
            </div>

            <div className="h-social-row">
              <a href="https://github.com/chininay" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="h-social">
                <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/francine-mae-hirang-2921b926a" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="h-social">
                <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
              <a href="https://www.facebook.com/shn.yklt" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="h-social">
                <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                Facebook
              </a>
            </div>

          </div>{/* /h-col--right */}
        </div>{/* /h-body */}

      </section>

      {/* ══════════════════════════════════════════
          ABOUT SECTION
      ══════════════════════════════════════════ */}
      <section id="about" className="about-section">

        <div className="about-inner">

          {/* Left — decorative label + accent */}
          <div className="about-left">
            <p className="about-eyebrow">About me</p>
            <div className="about-accent-bar" aria-hidden="true" />
            <div className="about-stats-vert">
              {[
                { n: '3rd', l: 'Year' },
                { n: '5', l: 'Projects' },
                { n: '2027', l: 'Graduate' },
              ].map(function (s) {
                return (
                  <div key={s.l} className="about-stat">
                    <strong className="about-stat-n">{s.n}</strong>
                    <span className="about-stat-l">{s.l}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right — bio content */}
          <div className="about-right">
            <h2 className="about-heading">
              Passionate about bridging<br />
              <em>hardware & software.</em>
            </h2>
            <p className="about-bio">
              Greetings, I am Francine Mae R. Hirang, a third year student currently pursuing a Bachelor of Science in Computer Engineering
              at FAITH Colleges. I am a hands-on individual who enjoys learning and exploring different technologies, and I am passionate about
              using my skills to create meaningful and innovative solutions. I chose this program because I was interested in the field of
              electronics, hardware, software, and how they work together.
            </p>
            <p className="about-bio">
              During my second year at FAITH Colleges, I received the Top 1 Award based on the overall
              evaluation of the workshop speakers for the Second-Year Workshop on C++ Programming and Database
              Integration. And because of that I want to improve more in the field of computer engineering.
            </p>

            <div className="about-chips">
              <span className="h-chip">Embedded Systems</span>
              <span className="h-chip h-chip--ghost">FPGA & HDL</span>
              <span className="h-chip">Web Dev</span>
              <span className="h-chip h-chip--ghost">Aspiring SWE</span>
            </div>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════
          EDUCATION SECTION
      ══════════════════════════════════════════ */}
      <section id="education" className="education-section">
        <div className="edu-container">
          <div className="edu-header">
            <p className="about-eyebrow">Academic Journey</p>
            <h2 className="projects-title">Education Background</h2>
          </div>

          <div className="edu-content">
            {/* Left: Main Focus & Specialization */}
            <div className="edu-col-focus">
              <div className="edu-focus-box">
                <div className="edu-focus-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="24" height="24">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </div>
                <h3 className="edu-focus-title">Academic Focus & Specialization</h3>
                <p className="edu-focus-text">
                  My studies are dedicated to mastering the intersection of hardware architecture and software engineering.
                  And my primary interests lie in software design and embedded systems, writing firmware and low-level code
                  that interacts directly with sensors, microcontrollers, and real-time environments. I am also interested in
                  hardware design, exploring digital logic, FPGA development, and circuit-level design. I see hardware and
                  software as complementary layers of a complete engineering solution, and my goal is to develop fluency
                  across both designing systems from HDL and schematics all the way up to the application layer.
                </p>
                <div className="edu-focus-tags">
                  <span className="h-chip">Embedded Systems</span>
                  <span className="h-chip h-chip--ghost">FPGA & HDL</span>
                  <span className="h-chip">Web Architecture</span>
                  <span className="h-chip h-chip--ghost">Digital Circuits</span>
                </div>
              </div>
            </div>

            {/* Right: School Timeline */}
            <div className="edu-col-timeline">
              <div className="edu-timeline">

                {/* Current */}
                <div className="edu-item edu-item--current">
                  <div className="edu-dot" />
                  <div className="edu-item-content">
                    <span className="edu-label">Current</span>
                    <h3 className="edu-school">First Asia Institute of Technology and Humanities (FAITH Colleges)</h3>
                    <p className="edu-course">Bachelor of Science in Computer Engineering</p>
                    <p className="edu-meta">3rd Year Student • 2023 — Present</p>
                  </div>
                </div>

                {/* Senior High */}
                <div className="edu-item">
                  <div className="edu-dot" />
                  <div className="edu-item-content">
                    <h3 className="edu-school">Tropical Innovative School of Excellence, Inc.</h3>
                    <p className="edu-course">Senior High School - Grade 11 and 12 (STEM)</p>
                    <p className="edu-meta">Graduated • 2021 — 2023</p>
                  </div>
                </div>

                {/* Junior High */}
                <div className="edu-item">
                  <div className="edu-dot" />
                  <div className="edu-item-content">
                    <h3 className="edu-school">San Pedro National High School</h3>
                    <p className="edu-course">Junior High School - Grade 7 to 10</p>
                    <p className="edu-course">Special Program in Electrical Installation and Maintenance (EIM) - Grade 9</p>
                    <p className="edu-meta">Completed • 2017 — 2021</p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          PROJECTS SECTION
      ══════════════════════════════════════════ */}
      <section id="projects" className="projects-section">
        <div className="projects-container">
          <div className="projects-header">
            <p className="about-eyebrow">Portfolio</p>
            <h2 className="projects-title">Featured Projects</h2>
            <div className="projects-scroll-indicator">
              <span>Scroll to explore</span>
              <div className="scroll-line"></div>
            </div>
          </div>

          <div className="projects-list-wrap">
            <div className="projects-grid">
              {[
                {
                  title: "VertiSafe ESP32 Elevator Control",
                  desc: "An advanced elevator control system using ESP32 with integrated sensor-based safety mechanisms for enhanced reliability.",
                  file: "/pdf/VertiSafe ESP32-Enabled Elevator Control with Sensor-Based Safety Mechanisms.pdf"
                },
                {
                  title: "3-Floor Elevator Verification",
                  desc: "Coverage-driven verification technique applied to a 3-floor elevator control system to ensure logical correctness.",
                  file: "/pdf/3-Floor Elevator Control System Using Coverage-Driven Verification Technique.pdf"
                },
                {
                  title: "Digital Password Lock",
                  desc: "A secure digital locking system featuring immediate error detection and user-friendly interface.",
                  file: "/pdf/Digital Password Lock with Immediate Error Detection.pdf"
                },
                {
                  title: "Community Service Record System",
                  desc: "A software solution designed to manage and track community service records efficiently.",
                  file: "/pdf/Community Service Record System.pdf"
                },
                {
                  title: "Digital Signal Filter (Arduino)",
                  desc: "Implementation of a digital signal filter using Arduino to reduce sensor noise in real-time applications.",
                  file: "/pdf/Digital Signal Filter Using Arduino for Sensor Noise Reduction.pdf"
                },
                {
                  title: "Embedded Room Occupancy System",
                  desc: "A smart management system for monitoring room occupancy and controlling electronic locks.",
                  file: "/pdf/Embedded Room Occupancy and Lock Management System.pdf"
                },
                {
                  title: "Emotion Through Sounds",
                  desc: "An exploratory project focusing on the intersection of audio signals and emotional response.",
                  file: "/pdf/Emotion Through Sounds.pdf"
                }
              ].map((project, idx) => (
                <div key={idx} className="project-card">
                  <div className="project-card-inner">
                    <div className="project-number">{String(idx + 1).padStart(2, '0')}</div>
                    <h3 className="project-card-title">{project.title}</h3>
                    <p className="project-card-desc">{project.desc}</p>
                    <a
                      href={project.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn"
                    >
                      View Project Paper
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
                      </svg>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          ACADEMIC ACHIEVEMENTS SECTION
      ══════════════════════════════════════════ */}
      <section id="achievements" className="achievements-section">
        <div className="achievements-container">
          <div className="achievements-header">
            <p className="about-eyebrow">RECOGNITION</p>
            <h2 className="projects-title">Academic Achievements</h2>
          </div>

          <div className="achievements-grid">
            {/* Honors Card */}
            <div className="achievement-card">
              <div className="achievement-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="28" height="28">
                  <path d="M12 15l-2 5 2-1 2 1-2-5zm0 0l-3-7h6l-3 7zm0-13a5 5 0 100 10 5 5 0 000-10z" />
                </svg>
              </div>
              <h3 className="achievement-title">Academic Honors</h3>
              <p className="achievement-text">
                Recognized for consistent academic excellence and dedication in her studies.
              </p>
              <ul className="achievement-list">
                <li>Dean's Lister for the Second Semester of A.Y 2024-2025.</li>
                <li>With Honors - Junior High School</li>
                <li>Top 5 - Elementary School</li>
              </ul>
            </div>

            {/* Major Subjects Card */}
            <div className="achievement-card">
              <div className="achievement-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="28" height="28">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="achievement-title">Major Subject Excellence</h3>
              <p className="achievement-text">
                Achieved exceptional grades in core engineering and programming subjects.
              </p>
              <ul className="achievement-list">
                <li>Introduction to HDL - 95</li>
                <li>Computer Programming (Logic and Design) - 94</li>
                <li>Object Oriented Programming - 94</li>
                <li>Semi-Custom Digital IC Design - 94</li>
                <li>Computer Engineering Drafting and Design - 92</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          COMPETITIONS SECTION
      ══════════════════════════════════════════ */}
      <section id="competitions" className="competitions-section">
        <div className="comp-container">
          <div className="comp-header">
            <p className="about-eyebrow">CHALLENGES</p>
            <h2 className="projects-title">Competitions Joined</h2>
          </div>

          <div className="comp-list">
            {[
              {
                name: "Collaborative Project Presentation and Prototype Exhibition",
                year: "2026",
                status: "Participant",
                award: "Participation"
              },
              {
                name: "Sumobot Competition (Robot Sumo Battle)",
                year: "2026",
                status: "Participant",
                award: "Final Match Winner"
              }

            ].map((comp, idx) => (
              <div key={idx} className="comp-item">
                <div className="comp-date-wrap">
                  <span className="comp-year">{comp.year}</span>
                </div>
                <div className="comp-info">
                  <h3 className="comp-name">{comp.name}</h3>
                  <p className="comp-status">Role: {comp.status}</p>
                  <div className="comp-award-tag">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                      <circle cx="12" cy="8" r="7" />
                      <path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.11" />
                    </svg>
                    <span>Award: {comp.award}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          LEADERSHIP SECTION
      ══════════════════════════════════════════ */}
      <section id="leadership" className="leadership-section">
        <div className="lead-container">
          <div className="lead-header">
            <p className="about-eyebrow">INVOLVEMENT</p>
            <h2 className="projects-title">Leadership & Involvement</h2>
          </div>

          <div className="lead-grid">
            {[
              {
                role: "Photographer",
                org: "AMPLIFYE - College of Engineering Multimedia Organization",
                year: "2026",
                desc: "Documenting major COEC Events and activities "
              },
              {
                role: "Public Relations Officer",
                org: "Institute of Computer Engineers of the Philippines - Faith Chapter",
                year: "2024-2025",
                desc: "Handles the organization's page, and incharge in the organization's biometrics attendance for every events."
              },
              {
                role: "Secretary",
                org: "ICT Students Society",
                year: "2018-2020",
                desc: "Assign for the documentations and records, communication, and coordination."
              }
            ].map((lead, idx) => (
              <div key={idx} className="lead-card">
                <div className="lead-top">
                  <span className="lead-year-badge">{lead.year}</span>
                </div>
                <h3 className="lead-role">{lead.role}</h3>
                <p className="lead-org">{lead.org}</p>
                <div className="lead-divider" />
                <p className="lead-desc">{lead.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          CERTIFICATES SECTION
      ══════════════════════════════════════════ */}
      <section id="certificates" className="certificates-section">
        <div className="certificates-container">
          <div className="certificates-header">
            <p className="about-eyebrow">RECOGNITION</p>
            <h2 className="projects-title">Certifications</h2>
          </div>

          <div className="cert-slider-wrap">
            <div className="cert-slider">
              {[
                { img: 'certificate(01).png' },
                { img: 'certificate(02).png' },
                { img: 'certificate(03).png' },
                { img: 'certificate(04).png' },
                { img: 'certificate(05).jpg' },
                { img: 'certificate(06).PNG' },
              ].map((cert, idx) => (
                <div key={idx} className="cert-card">
                  <div className="cert-img-holder">
                    <img
                      src={require(`./pics/${cert.img}`)}
                      alt="Certificate"
                      className="cert-img"
                      onClick={() => setSelectedCert(require(`./pics/${cert.img}`))}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SKILLS SECTION
      ══════════════════════════════════════════ */}
      <section id="skills" className="skills-section">
        <div className="skills-container">
          <div className="skills-header">
            <p className="about-eyebrow">EXPERTISE</p>
            <h2 className="projects-title">Skills & Proficiencies</h2>
          </div>

          <div className="skills-grid">
            {/* Technical Skills */}
            <div className="skills-cat">
              <div className="skills-cat-header">
                <div className="skills-cat-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                    <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
                  </svg>
                </div>
                <h3>Technical Skills</h3>
              </div>
              <div className="skills-pill-list">
                <span className="skill-pill">Python</span>
                <span className="skill-pill">HTML/CSS</span>
                <span className="skill-pill">JavaScript</span>
                <span className="skill-pill">C++</span>
                <span className="skill-pill">Embedded Systems</span>
                <span className="skill-pill">FPGA / HDL</span>
              </div>
            </div>

            {/* Soft Skills */}
            <div className="skills-cat">
              <div className="skills-cat-header">
                <div className="skills-cat-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 7a4 4 0 100-8 4 4 0 000 8zm14 14v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
                  </svg>
                </div>
                <h3>Soft Skills</h3>
              </div>
              <div className="skills-pill-list">
                <span className="skill-pill">Teamwork</span>
                <span className="skill-pill">Communication</span>
                <span className="skill-pill">Initiative</span>
                <span className="skill-pill">Active Listening</span>
                <span className="skill-pill">Adaptability</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact Modal ── */}
      {showContact && (
        <div className="cert-modal" onClick={() => setShowContact(false)}>
          <div className="contact-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="cert-modal-close" onClick={() => setShowContact(false)} aria-label="Close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="24" height="24">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            <div className="contact-modal-header">
              <h2 className="contact-modal-title">Get in Touch</h2>
              <p className="contact-modal-subtitle">Have a question or want to work together? Send me a message!</p>
            </div>

            <form
              className="contact-form"
              action="https://formspree.io/f/meevpykg"
              method="POST"
            >
              <div className="contact-field">
                <label>To:</label>
                <input type="text" value="s2023101786@firstasia.edu.ph" readOnly className="contact-input contact-input--readonly" />
              </div>

              <div className="contact-field">
                <label>From:</label>
                <input
                  type="email"
                  name="email"
                  placeholder="your.email@example.com"
                  required
                  className="contact-input"
                />
              </div>

              <div className="contact-field">
                <label>Message:</label>
                <textarea
                  name="message"
                  placeholder="Type your message here..."
                  required
                  className="contact-textarea"
                ></textarea>
              </div>

              <button type="submit" className="contact-submit-btn">
                Send Message
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="18" height="18">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default HomePage;