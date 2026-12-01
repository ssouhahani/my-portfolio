import Sudoku from "./sudoku/Sudoku";
import './App.css'

type Project = {
  number: string
  title: string
  description: string
  technologies: string[]
  github?: string
  demo?: string
}

const projects: Project[] = [
  {
    number: '01',
    title: 'Portfolio Website',
    description:
      'This website right here! Built with React and TypeScript to showcase my software engineering work.',
    technologies: ['React', 'TypeScript', 'CSS'],
  },
  {
    number: '02',
    title: 'Next Project',
    description:
      'A new software engineering project is in development. More details coming soon.',
    technologies: ['Coming Soon'],
  },
]

const skills = [
  'Java',
  'Python',
  'C',
  'React',
  'TypeScript',
  'HTML',
  'CSS',
  'Git',
]

function App() {
  return (
    <div className="site">
      <Sudoku />
      <header className="navbar">
        <div className="nav-container">
          <a href="#home" className="logo">
            <span className="accent">&lt;</span>
            portfolio
            <span className="accent">/&gt;</span>
          </a>

          <nav className="nav-links" aria-label="Main navigation">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero section-container" id="home">
          <div className="hero-glow" aria-hidden="true"></div>

          <div className="hero-content">
            <div className="status-badge">
              <span className="status-dot"></span>
              Open to Internship Opportunities
            </div>

            <p className="eyebrow">HELLO, WELCOME TO MY PORTFOLIO</p>

            <h1>
              Building thoughtful
              <br />
              software for the
              <br />
              <span className="gradient-text">real world.</span>
            </h1>

            <p className="hero-description">
              Computer Engineering student at the University of
              Central Florida, passionate about software
              engineering, full-stack development, and
              building applications that solve real problems.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                Explore Projects <span aria-hidden="true">↗</span>
              </a>

              <a
                href="/resume.pdf"
                className="btn btn-outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Resume
              </a>
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </section>

        <section className="content-section section-container" id="about">
          <div className="section-heading">
            <p className="section-label">01 / ABOUT ME</p>
            <h2>A little about me! :D<span className="accent"></span></h2>
          </div>

          <div className="about-layout">
            <p>
              I'm a Computer Engineering student at the University
              of Central Florida with an interest in software
              development and problem-solving.
            </p>
            <p>
              I love learning new technologies, challenging
              myself, and finding creative ways to bring my 
              ideas to life through programming. Outside of 
              coding, I'm also a huge photography enthusiast! 
              I love capturing beautiful moments, exploring 
              new places, and seeing the world through my 
              camera lens. Photography gives me another way to 
              express my creativity, and it's something I'm 
              always excited to make time for.
            </p>
          </div>
        </section>

        <section className="content-section section-container" id="skills">
          <div className="section-heading">
            <p className="section-label">02 / TECH STACK</p>
            <h2>Technologies & Skills<span className="accent"></span></h2>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-tag" key={skill}>
                <span className="skill-star">✦</span>
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section className="content-section section-container" id="projects">
          <div className="section-heading">
            <p className="section-label">03 / SELECTED WORK</p>
            <h2>Featured Projects<span className="accent"></span></h2>
            <p className="section-description">
              A collection of things I've built and
              technologies I've explored.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span className="project-number">
                    {project.number} / PROJECT
                  </span>
                  <span className="project-icon" aria-hidden="true">
                    &lt;/&gt;
                  </span>
                </div>

                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Source Code ↗
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section contact-section section-container" id="contact">
          <p className="section-label">04 / GET IN TOUCH</p>
          <h2>Let's build something <span className="gradient-text">great.</span></h2>
          <p>
            I'm interested in software engineering internships
            and opportunities to learn, collaborate, and grow.
          </p>

          <div className="contact-buttons">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              View My GitHub ↗
            </a>
          </div>
        </section>
      </main>

      <footer className="footer section-container">
        <span>© {new Date().getFullYear()} My Portfolio</span>
        <span>Built with React + TypeScript</span>
      </footer>
    </div>
  )
}

export default App
