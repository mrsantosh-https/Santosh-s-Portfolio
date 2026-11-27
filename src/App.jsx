import { useState } from "react";
import { SKILLS, PROJECTS } from "./data.js";
import profileImg from "./assets/profile.jpg";
import "./App.css";

export default function App() {
  const [dark, setDark] = useState(true);
  const [filter, setFilter] = useState("All");
  const [menu, setMenu] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const filteredProjects = PROJECTS.filter((project) => {
    if (filter === "All") return true;

    if (filter === "Full Stack") {
      return project.tag.includes("Full Stack");
    }

    return project.tag.includes(filter);
  });

  function handleSubmit(e) {
    e.preventDefault();

    setSent(true);

    setForm({
      name: "",
      email: "",
      message: "",
    });

    setTimeout(() => {
      setSent(false);
    }, 4000);
  }

  function closeMenu() {
    setMenu(false);
  }

  return (
    <div className={dark ? "app dark" : "app light"}>

      {/* ================= NAVBAR ================= */}

      <header className="navbar">

        <a href="#home" className="logo">
          <span>&lt;</span>
          Santosh
          <span>/&gt;</span>
        </a>

        <nav className={menu ? "nav-links active" : "nav-links"}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <div className="nav-actions">

          <button
            className="theme-toggle"
            onClick={() => setDark(!dark)}
            aria-label="Toggle theme"
          >
            {dark ? "☀" : "☾"}
          </button>

          <a href="#contact" className="nav-hire">
            Hire Me
          </a>

          <button
            className="menu-btn"
            onClick={() => setMenu(!menu)}
            aria-label="Open menu"
          >
            {menu ? "✕" : "☰"}
          </button>

        </div>

      </header>


      {/* ================= HERO ================= */}

      <main>

        <section id="home" className="hero">

          <div className="hero-content">

            <div className="availability">
              <span className="pulse"></span>
              Available for opportunities
            </div>

            <p className="eyebrow">
              <h2>HELLO, I'M</h2>
            </p>

            <h1>
              Santosh
              <br />
              <span>Full Stack Developer</span>
            </h1>

            <p className="hero-description">
              I build modern, responsive and scalable web applications
              using React, PHP, Laravel and MySQL.
            </p>

            <div className="hero-buttons">

              <a href="#projects" className="btn btn-primary">
                View My Work
                <span>↗</span>
              </a>

              <a href="#contact" className="btn btn-secondary">
                Let's Talk
              </a>

            </div>

            <div className="hero-tech">

              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>React</span>
              <span>PHP</span>
              <span>Laravel</span>
              <span>MySQL</span>

            </div>

          </div>


          {/* PROFILE */}

          <div className="hero-visual">

            <div className="visual-glow"></div>

            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>

            <div className="profile-wrapper">

              <div className="profile-border">

                <img
                  src={profileImg}
                  alt="Santosh - Full Stack Developer"
                  className="profile-image"
                />

              </div>

            </div>


            {/* Floating skills */}

          </div>

        </section>

        {/* ================= ABOUT ================= */}

        <section id="about" className="section about-section">

          <div className="section-heading">

            <div>
              <p className="section-label">01 — ABOUT ME</p>

              <h2>
                Building with
                <span> purpose.</span>
              </h2>
            </div>

            <p>
              A fresher developer focused on writing clean code,
              learning fast and building useful products.
            </p>

          </div>


          <div className="about-grid">

            <div className="about-main">

              <p>
                I'm a Full Stack Developer passionate about creating
                clean, responsive and user-friendly web applications.
                I enjoy turning ideas into real-world digital products.
              </p>

              <p>
                My current focus is on React for modern frontend
                development and PHP/Laravel for backend development,
                APIs and database-driven applications.
              </p>

              <div className="about-stats">

                <div>
                  <strong>01+</strong>
                  <span>Years Learning</span>
                </div>

                <div>
                  <strong>07+</strong>
                  <span>Technologies</span>
                </div>

                <div>
                  <strong>05+</strong>
                  <span>Projects</span>
                </div>

              </div>

            </div>


            <div className="about-cards">

              <div className="info-card">
                <div className="card-icon">🎓</div>

                <div>
                  <span>Education</span>
                  <h3>BCA — 2024–2027</h3>
                </div>
              </div>


              <div className="info-card">
                <div className="card-icon">💻</div>

                <div>
                  <span>Specialization</span>
                  <h3>Full Stack Web Development</h3>
                </div>
              </div>


              <div className="info-card">
                <div className="card-icon">📍</div>

                <div>
                  <span>Location</span>
                  <h3>Maharajganj, India</h3>
                </div>
              </div>

            </div>

          </div>

        </section>


        {/* ================= SKILLS ================= */}

        <section id="skills" className="section skills-section">

          <div className="section-heading centered">

            <p className="section-label">02 — SKILLS</p>

            <h2>
              My <span>Tech Stack</span>
            </h2>

            <p>
              Technologies and tools I use to build modern web applications.
            </p>

          </div>


          <div className="skills-grid">

            {SKILLS.map((skill) => (

              <div className="skill-card" key={skill.name}>

                <div className="skill-top">

                  <div className="skill-info">

                    <div className="skill-logo">
                      <img src={skill.img} alt={skill.name} />
                    </div>

                    <div>
                      <h3>{skill.name}</h3>
                      <span>Development</span>
                    </div>

                  </div>

                  <strong>{skill.level}%</strong>

                </div>


                <div className="skill-progress">

                  <div
                    style={{
                      width: `${skill.level}%`,
                    }}
                  ></div>

                </div>

              </div>

            ))}

          </div>

        </section>


        {/* ================= PROJECTS ================= */}

        <section id="projects" className="section projects-section">

          <div className="section-heading">

            <div>

              <p className="section-label">03 — PROJECTS</p>

              <h2>
                Selected <span>work.</span>
              </h2>

            </div>

            <p>
              Some of the projects I've built while learning and
              improving my development skills.
            </p>

          </div>


          <div className="project-filters">

            {["All", "Full Stack", "Frontend"].map((item) => (

              <button
                key={item}
                className={filter === item ? "filter active" : "filter"}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>

            ))}

          </div>


          <div className="projects-grid">

            {filteredProjects.map((project) => (

              <article
                key={project.title}
                className={
                  project.featured
                    ? "project-card featured"
                    : "project-card"
                }
              >

                <div className="project-top">

                  <span className="project-number">
                    {project.featured ? "01" : "02"}
                  </span>

                  {project.featured && (
                    <span className="featured-label">
                      ★ Featured
                    </span>
                  )}

                </div>


                <div className="project-content">

                  <span className="project-category">
                    {project.tag}
                  </span>

                  <h3>{project.title}</h3>

                  <p>{project.desc}</p>

                  {project.points && (

                    <ul className="project-points">

                      {project.points.map((point) => (

                        <li key={point}>
                          <span>✓</span>
                          {point}
                        </li>

                      ))}

                    </ul>

                  )}

                </div>


                <div className="project-bottom">

                  <div className="project-tech">

                    {project.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}

                  </div>


                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    Live Demo
                    <span>↗</span>
                  </a>

                </div>

              </article>

            ))}

          </div>

        </section>


        {/* ================= CONTACT ================= */}

        <section id="contact" className="section contact-section">

          <div className="contact-container">

            <div className="contact-info">

              <p className="section-label">
                04 — CONTACT
              </p>

              <h2>
                Let's build
                <span> something.</span>
              </h2>

              <p className="contact-description">
                Looking for a fresher developer, internship or
                someone to help build your next web project?
                Let's connect.
              </p>


              <div className="contact-details">

                <a
                  href="mailto:santosh@gmail.com"
                  className="contact-item"
                >

                  <div className="contact-icon">
                    ✉
                  </div>

                  <div>
                    <span>Email</span>
                    <strong>santosh@gmail.com</strong>
                  </div>

                </a>


                <a
                  href="https://github.com/YOUR_GITHUB_USERNAME"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-item"
                >

                  <div className="contact-icon">
                    ◉
                  </div>

                  <div>
                    <span>GitHub</span>
                    <strong>View my GitHub</strong>
                  </div>

                </a>


                <a
                  href="https://www.linkedin.com/in/YOUR_LINKEDIN_USERNAME/"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-item"
                >

                  <div className="contact-icon">
                    in
                  </div>

                  <div>
                    <span>LinkedIn</span>
                    <strong>Connect with me</strong>
                  </div>

                </a>

              </div>

            </div>


            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >

              <div className="form-row">

                <div className="form-group">

                  <label>Name</label>

                  <input
                    required
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        name: e.target.value,
                      })
                    }
                  />

                </div>


                <div className="form-group">

                  <label>Email</label>

                  <input
                    required
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        email: e.target.value,
                      })
                    }
                  />

                </div>

              </div>


              <div className="form-group">

                <label>Message</label>

                <textarea
                  required
                  rows="6"
                  placeholder="Tell me about your project..."
                  value={form.message}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      message: e.target.value,
                    })
                  }
                />

              </div>


              <button type="submit" className="btn btn-primary send-btn">

                Send Message
                <span>→</span>

              </button>


              {sent && (
                <p className="success-message">
                  ✓ Message sent successfully!
                </p>
              )}

            </form>

          </div>

        </section>

      </main>


      {/* ================= FOOTER ================= */}

      <footer className="footer">

        <div className="footer-logo">
          <span>&lt;</span>
          Santosh
          <span>/&gt;</span>
        </div>

        <p>
          © 2026 Santosh. Built with React.
        </p>

        <div className="footer-links">

          <a href="#home">Home</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>

        </div>

      </footer>

    </div>
  );
}