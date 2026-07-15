import "./App.css";
import {
  FaReact,
  FaPython,
  FaGitAlt,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaJs,
} from "react-icons/fa";
import { SiFlask, SiMysql } from "react-icons/si";

function CornerMarks() {
  return (
    <>
      <span className="corner corner--tl" />
      <span className="corner corner--tr" />
      <span className="corner corner--bl" />
      <span className="corner corner--br" />
    </>
  );
}

function SheetLabel({ number, title }) {
  return (
    <div className="sheet-label">
      <span className="sheet-label__no">SHEET {number}</span>
      <span className="sheet-label__rule" />
      <h2>{title}</h2>
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <nav className="navbar">
        <h2 className="logo">
          ELMA<span>.</span>PORTFOLIO
        </h2>
        <ul>
          <li>
            <a href="#home">01 Home</a>
          </li>
          <li>
            <a href="#about">02 About</a>
          </li>
          <li>
            <a href="#skills">03 Skills</a>
          </li>
          <li>
            <a href="#projects">04 Projects</a>
          </li>
          <li>
            <a href="#contact">05 Contact</a>
          </li>
        </ul>
      </nav>

      <section id="home" className="hero">
        <div className="hero-content">
          <h3>Hello, I'm</h3>
          <h1>
            Ashley Nicole <span>J. Elma</span>
          </h1>
          <h2>Aspiring Full Stack Web &amp; Mobile Developer</h2>
          <p>
            I build clean, functional web and mobile applications —
            wiring up the database, getting the logic right, and making
            the interface feel like it belongs together.
          </p>
          <div className="buttons">
            <a href="#projects" className="btn">
              View Projects
            </a>
            <a href="#contact" className="btn-outline">
              Contact Me
            </a>
          </div>
        </div>

        <div className="title-block framed">
          <CornerMarks />
          <div className="title-block__row">
            <span className="title-block__key">Name</span>
            <span className="title-block__value">Ashley Nicole J. Elma</span>
          </div>
          <div className="title-block__row">
            <span className="title-block__key">Program</span>
            <span className="title-block__value">BSIT — Mobile &amp; Web Apps</span>
          </div>
          <div className="title-block__row">
            <span className="title-block__key">School</span>
            <span className="title-block__value">NU MOA</span>
          </div>
          <div className="title-block__row">
            <span className="title-block__key">Year</span>
            <span className="title-block__value">4th Year</span>
          </div>
          <div className="title-block__row">
            <span className="title-block__key">Sheet</span>
            <span className="title-block__value">01 / 05</span>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <SheetLabel number="02" title="About Me" />
        <p>
          I'm Ashley Nicole J. Elma, a 4th year BSIT student majoring in
          Mobile &amp; Web Applications at National University – MOA.
        </p>
        <br />
        <p>
          I like taking a project from a blank folder to something people
          can actually click through: setting up the database, building
          out the CRUD, and keeping the UI clean and easy to use. Most of
          my recent work has been full stack — Python and Flask on the
          backend, React on the front, MySQL underneath.
        </p>
      </section>

      <section id="skills" className="section">
        <SheetLabel number="03" title="My Skills" />
        <p className="skills-description">
          Tools and technologies I use to build web and mobile
          applications.
        </p>
        <div className="skills-container">
          <div className="skill-card framed">
            <CornerMarks />
            <FaReact className="skill-icon react-icon" />
            <h3>React</h3>
            <p>Building interactive, component-based web interfaces</p>
          </div>

          <div className="skill-card framed">
            <CornerMarks />
            <FaJs className="skill-icon" />
            <h3>JavaScript</h3>
            <p>Client-side logic and interactive web pages</p>
          </div>

          <div className="skill-card framed">
            <CornerMarks />
            <SiFlask className="skill-icon" />
            <h3>Flask</h3>
            <p>Lightweight Python backends and REST APIs</p>
          </div>

          <div className="skill-card framed">
            <CornerMarks />
            <SiMysql className="skill-icon" />
            <h3>MySQL</h3>
            <p>Relational databases, queries, and schema design</p>
          </div>

          <div className="skill-card framed">
            <CornerMarks />
            <FaPython className="skill-icon" />
            <h3>Python</h3>
            <p>Backend development, scripting, and automation</p>
          </div>

          <div className="skill-card framed">
            <CornerMarks />
            <FaGitAlt className="skill-icon" />
            <h3>Git &amp; GitHub</h3>
            <p>Version control and collaborative development</p>
          </div>
        </div>
      </section>

      <section id="projects" className="section">
        <SheetLabel number="04" title="My Projects" />
        <div className="project-container">
          <div className="card framed">
            <CornerMarks />
            <span className="card__tag">Web App</span>
            <h3>Kanang-Alalay: Voice-Guided Medication Support System</h3>
            <p>
             A voice-guided healthcare platform for senior care facilities, combining medication administration, 
             IoT verification, admission scheduling, and inventory management into a unified mobile and web ecosystem. 
             Built with React Native, Next.js, and MongoDB Atlas.
            </p>
          </div>
          <div className="card framed">
            <CornerMarks />
            <span className="card__tag">Mobile App</span>
            <h3>Kanang-Alalay Mobile App: Voice-Guided Medication Assistant</h3>
            <p>
              A mobile application designed to assist seniors with medication management through voice guidance and reminders.
              Built with React Native and integrated with the Kanang-Alalay web platform.
            </p>
          </div>
          <div className="card framed">
            <CornerMarks />
            <span className="card__tag">In Progress</span>
            <h3>More Projects Soon...</h3>
            <p>
              Continuously building new projects and improving my
              development skills.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <SheetLabel number="05" title="Contact Me" />
        <div className="contact-info framed">
          <CornerMarks />
          <p>
            <FaEnvelope className="contact-icon" />
            elmaaj@students.nu-moa.edu.ph
          </p>

          <p>
            <FaGithub className="contact-icon" />
            <a
              href="https://github.com/ashleyelma"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              github.com/ashleyelma
            </a>
          </p>

          <p>
            <FaLinkedin className="contact-icon" />
            <a
              href="https://linkedin.com/in/ashleyelma"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              linkedin.com/in/ashleyelma
            </a>
          </p>
        </div>
      </section>

      <footer>
        <p>© 2026 Ashley Nicole J. Elma | Built with React.js</p>
      </footer>
    </div>
  );
}

export default App;
