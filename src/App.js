import { useState, useEffect } from "react";
import "./App.css";
import ProjectCard from "./components/ProjectCard";
import projects from "./data/projects";

const stack = [
  { category: "Languages", items: ["Python", "SQL"] },
  { category: "Machine Learning", items: ["scikit-learn", "pandas", "NumPy", "Matplotlib"] },
  { category: "AI & LLMOps", items: ["FastAPI", "REST APIs"] },
  { category: "Tools", items: ["Git", "VS Code", "Jupyter"] },
];

function App() {
  const [light, setLight] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [activeTag, setActiveTag] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);

  const allTags = ["All", ...new Set(projects.flatMap((p) => p.tags))];
  const filtered = activeTag === "All" ? projects : projects.filter((p) => p.tags.includes(activeTag));

  useEffect(() => {
    const sections = ["home", "stack", "projects", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.4 }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  document.body.style.background = light ? "#f9f9f9" : "#111";
  document.body.style.color = light ? "#222" : "#d0d0d0";

  return (
    <div className={light ? "light" : "dark-wrapper"}>
      <nav className="navbar">
        <div className="navbar-inner">
          <div className="nav-links">
            <a href="#home" onClick={() => setMenuOpen(false)} className={activeSection === "home" ? "active" : ""}>Home</a>
            <a href="#stack" onClick={() => setMenuOpen(false)} className={activeSection === "stack" ? "active" : ""}>Stack</a>
            <a href="#projects" onClick={() => setMenuOpen(false)} className={activeSection === "projects" ? "active" : ""}>Projects</a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className={activeSection === "contact" ? "active" : ""}>Contact</a>
          </div>
          <div className="navbar-actions">
            <a href="https://linkedin.com/in/aaliobeid" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="navbar-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            <a href="https://github.com/aaliobeid" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="navbar-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <button className="mode-toggle" onClick={() => setLight(!light)} aria-label="Toggle theme">
            {light ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0-13a1 1 0 0 0 1-1V1a1 1 0 0 0-2 0v2a1 1 0 0 0 1 1zm0 16a1 1 0 0 0-1 1v2a1 1 0 0 0 2 0v-2a1 1 0 0 0-1-1zM4.22 5.64a1 1 0 0 0 1.42-1.42L4.22 2.8a1 1 0 0 0-1.42 1.42l1.42 1.42zm14.14 12.72a1 1 0 0 0-1.42 1.42l1.42 1.42a1 1 0 0 0 1.42-1.42l-1.42-1.42zM3 12a1 1 0 0 0-1-1H0a1 1 0 0 0 0 2h2a1 1 0 0 0 1-1zm20 0a1 1 0 0 0-1-1h-2a1 1 0 0 0 0 2h2a1 1 0 0 0 1-1zM5.64 18.36a1 1 0 0 0-1.42 0l-1.42 1.42a1 1 0 0 0 1.42 1.42l1.42-1.42a1 1 0 0 0 0-1.42zm12.72-14.14a1 1 0 0 0 0 1.42l1.42 1.42a1 1 0 0 0 1.42-1.42l-1.42-1.42a1 1 0 0 0-1.42 0z"/>
              </svg>
            )}
          </button>
            <button className="burger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
              <span className={`burger-icon ${menuOpen ? "open" : ""}`} />
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="mobile-menu">
            <a href="#home" onClick={() => setMenuOpen(false)} className={activeSection === "home" ? "active" : ""}>Home</a>
            <a href="#stack" onClick={() => setMenuOpen(false)} className={activeSection === "stack" ? "active" : ""}>Stack</a>
            <a href="#projects" onClick={() => setMenuOpen(false)} className={activeSection === "projects" ? "active" : ""}>Projects</a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className={activeSection === "contact" ? "active" : ""}>Contact</a>
          </div>
        )}
      </nav>

      <div className="app">
        <header className="hero" id="home">
          <div className="hero-identity">
            <div className="avatar">
              <img src="/pFp.jpeg" alt="Ali Obeid" />
            </div>
            <div className="hero-text">
              <h1>Ali Obeid</h1>
              <p className="tagline">
                Software engineering student — machine learning, AI systems, and practical software.
              </p>
            </div>
          </div>
        </header>

        <main className="main">
          <div className="cv-bar">
            <span className="cv-label">Resume</span>
            <div className="cv-actions">
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="cv-btn">View</a>
              <a href="/resume.pdf" download className="cv-btn cv-btn-solid">Download</a>
            </div>
          </div>

          <section className="about">
            <h2>About</h2>
            <p>
              I'm building skills at the intersection of machine learning,
              applied AI, and software engineering. This portfolio documents
              my projects and experiments as they develop.
            </p>
          </section>

          <section className="projects" id="projects">
            <h2>Projects</h2>
            <div className="tag-filter">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  className={`filter-btn ${activeTag === tag ? "active" : ""}`}
                  onClick={() => setActiveTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
            <div className="projects-grid">
              {filtered.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </section>
          <section className="stack-section" id="stack">
            <h2>Stack</h2>
            <div className="stack-grid">
              {stack.map((group) => (
                <div key={group.category} className="stack-group">
                  <h3>{group.category}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </main>

        <footer className="footer" id="contact">
          <span className="footer-credit">built by Ali Obeid</span>
          <a href="https://linkedin.com/in/aaliobeid" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
          </a>
          <a href="https://github.com/aaliobeid" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
          </a>
          <a href="mailto:aliobeid1323@gmail.com" aria-label="Email">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 12.713l-11.985-9.713h23.97l-11.985 9.713zm0 2.574l-12-9.725v15.438h24v-15.438l-12 9.725z"/>
            </svg>
          </a>
        </footer>
      </div>
    </div>
  );
}

export default App;
