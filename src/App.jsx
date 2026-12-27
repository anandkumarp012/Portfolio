import React, { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code2,
  Cpu,
  Globe,
  Database,
  Award,
  BookOpen,
  ChevronRight,
  Download,
  Terminal,
  Server,
  Cloud,
  Palette,
  Users,
  Calendar
} from 'lucide-react';
import './App.css';

// Project Images
import musicImg from './assets/music.png';
import sentimentImg from './assets/sentiment.png';

const App = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div className="app">
      <div className="bg-glow">
        <div className="glow-1"></div>
        <div className="glow-2"></div>
      </div>

      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-logo">ANAND<span style={{ color: 'var(--accent-color)' }}>.</span></div>
        <div className="nav-links">
          <a href="#about" className="nav-link">About</a>
          <a href="#skills" className="nav-link">Skills</a>
          <a href="#projects" className="nav-link">Projects</a>
          <a href="#achievements" className="nav-link">Achievements</a>
          <a href="#extracurricular" className="nav-link">Extracurricular</a>
          <a href="#contact" className="nav-link">Contact</a>
        </div>
        <div className="nav-socials" style={{ display: 'flex', gap: '1rem' }}>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="social-link"><Github size={20} /></a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-link"><Linkedin size={20} /></a>
        </div>
      </nav>

      <header className="hero">
        <Motion.div
          className="hero-content container"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Motion.span
            className="hero-badge"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            Available for Internships 2025
          </Motion.span>
          <h1>Elevating Experiences <br /><span className="gradient-text">With Intelligent Code</span></h1>
          <p>I'm <span style={{ color: 'var(--accent-color)', fontWeight: 700 }}>Anand Kumar</span>, a Full-Stack Developer & AI Enthusiast specializing in building scalable, user-centric digital solutions.</p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}>
              Explore Work <ChevronRight size={18} />
            </button>
            <button className="btn btn-secondary">
              View Resume <Download size={18} />
            </button>
          </div>
        </Motion.div>

        <div className="scroll-indicator">
          <Motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mouse"
          ></Motion.div>
        </div>
      </header>

      <main>
        {/* About Section */}
        <section id="about" className="section container">
          <Motion.h2 className="section-title" {...fadeIn}>Education</Motion.h2>
          <div className="grid grid-2">
            <Motion.div
              className="timeline-card glass"
              whileHover={{ y: -5 }}
              {...fadeIn}
            >
              <div className="card-header">
                <span className="card-date">2023 — Expected 2027</span>
                <span className="project-tag">CGPA: 9.06</span>
              </div>
              <h3 className="card-title">K L University</h3>
              <p className="card-subtitle">B.Tech in Computer Science and Information Technology</p>
              <p style={{ color: 'var(--text-muted)' }}>Hyderabad, India</p>
            </Motion.div>

            <Motion.div
              className="timeline-card glass"
              whileHover={{ y: -5 }}
              {...fadeIn}
              transition={{ delay: 0.1 }}
            >
              <div className="card-header">
                <span className="card-date">2021 — 2023</span>
                <span className="project-tag">90.3%</span>
              </div>
              <h3 className="card-title">Sree Akshaya Junior College</h3>
              <p className="card-subtitle">Intermediate (Class 12) - Math, Physics, Chemistry</p>
              <p style={{ color: 'var(--text-muted)' }}>Hyderabad, India</p>
            </Motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="section glass" style={{ margin: '0 2rem', borderRadius: '40px' }}>
          <div className="container">
            <Motion.h2 className="section-title" {...fadeIn}>Technical Expertise</Motion.h2>
            <div className="grid grid-3" style={{ marginTop: '2rem' }}>
              <Motion.div className="timeline-card" {...fadeIn}>
                <div style={{ color: 'var(--accent-color)', marginBottom: '1rem' }}><Code2 size={32} /></div>
                <h3>Languages</h3>
                <div className="skills-container" style={{ justifyContent: 'flex-start', marginTop: '1rem' }}>
                  {['Java', 'Python', 'C', 'SQL', 'JavaScript'].map(skill => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </Motion.div>

              <Motion.div className="timeline-card" {...fadeIn} transition={{ delay: 0.1 }}>
                <div style={{ color: 'var(--accent-color)', marginBottom: '1rem' }}><Server size={32} /></div>
                <h3>Frameworks</h3>
                <div className="skills-container" style={{ justifyContent: 'flex-start', marginTop: '1rem' }}>
                  {['ReactJS', 'NodeJS', 'ExpressJS', 'FastAPI', 'MongoDB', 'PostgreSQL'].map(skill => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </Motion.div>

              <Motion.div className="timeline-card" {...fadeIn} transition={{ delay: 0.2 }}>
                <div style={{ color: 'var(--accent-color)', marginBottom: '1rem' }}><Cloud size={32} /></div>
                <h3>Tools & Cloud</h3>
                <div className="skills-container" style={{ justifyContent: 'flex-start', marginTop: '1rem' }}>
                  {['AWS', 'Git', 'Postman', 'Docker', 'VS Code', 'IntelliJ'].map(skill => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </Motion.div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="section container">
          <Motion.h2 className="section-title" {...fadeIn}>Projects</Motion.h2>
          <div className="grid grid-3">
            {[
              {
                title: "ChatWithMe",
                img: '/ChatWithMe.png',
                tags: ['React 19', 'Node.js', 'Socket.IO', 'MongoDB'],
                frontend: ["React 19", "Tailwind CSS 4", "Axios", "Lucide React"],
                backend: ["Node.js and Express 5", "Socket.IO", "MongoDB and Mongoose", "Cloudinary"],
                desc: "Chat with me is a full-stack messaging application. The React client talks to an Express API for account and message operations, while Socket.IO keeps presence and new-message updates live. MongoDB stores accounts and conversations; Cloudinary stores uploaded images."
              },
              {
                title: "Sentiment Analysis AI",
                img: sentimentImg,
                tags: ["AI/ML", "NLP", "Transformers"],
                desc: "Analyzes e-commerce product reviews with 92% accuracy using Natural Language Processing."
              },
              {
                title: "Music Player Webpage",
                img: musicImg,
                tags: ["HTML", "CSS", "JavaScript"],
                desc: "Interactive music streaming interface with playlist management and intuitive UX."
              }
            ].map((project, i) => (
              <Motion.div
                key={project.title}
                className="project-card glass"
                whileHover={{ y: -10 }}
                {...fadeIn}
                transition={{ delay: i * 0.1 }}
              >
                <img src={project.img} alt={project.title} className="project-img" />
                <div className="project-overlay">
                  <div className="project-tags">
                    {project.tags.map(tag => <span key={tag} className="project-tag">{tag}</span>)}
                  </div>
                  <h3>{project.title}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '0.5rem 0 1rem' }}>{project.desc}</p>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <a href="#" className="social-link"><Github size={18} /></a>
                    <a href="#" className="social-link"><ExternalLink size={18} /></a>
                  </div>
                </div>
              </Motion.div>
            ))}
          </div>
        </section>

        {/* Achievements Section */}
        <section id="achievements" className="section container">
          <Motion.h2 className="section-title" {...fadeIn}>Technical Achievements</Motion.h2>
          <div className="stats-grid">
            <Motion.div className="stat-item glass" {...fadeIn}>
              <div style={{ color: 'var(--accent-color)', marginBottom: '1rem' }}><Terminal size={40} style={{ margin: '0 auto' }} /></div>
              <span className="stat-value">500+</span>
              <span className="stat-label">Problems on CodeChef</span>
              <p style={{ fontSize: '0.8rem', color: 'var(--accent-light)', marginTop: '0.5rem' }}>20+ Contests</p>
            </Motion.div>
            <Motion.div className="stat-item glass" {...fadeIn} transition={{ delay: 0.1 }}>
              <div style={{ color: 'var(--accent-color)', marginBottom: '1rem' }}><Code2 size={40} style={{ margin: '0 auto' }} /></div>
              <span className="stat-value">100+</span>
              <span className="stat-label">Problems on LeetCode</span>
              <p style={{ fontSize: '0.8rem', color: 'var(--accent-light)', marginTop: '0.5rem' }}>15+ Contests</p>
            </Motion.div>
            <Motion.div className="stat-item glass" {...fadeIn} transition={{ delay: 0.2 }}>
              <div style={{ color: 'var(--accent-color)', marginBottom: '1rem' }}><Award size={40} style={{ margin: '0 auto' }} /></div>
              <span className="stat-value">AWS</span>
              <span className="stat-label">Academy Graduate</span>
              <p style={{ fontSize: '0.8rem', color: 'var(--accent-light)', marginTop: '0.5rem' }}>Cloud Foundations</p>
            </Motion.div>
          </div>
        </section>

        {/* Extracurricular Section */}
        <section id="extracurricular" className="section container">
          <Motion.h2 className="section-title" {...fadeIn}>Extracurricular Activities</Motion.h2>
          <div className="grid grid-2">
            <Motion.div
              className="timeline-card glass"
              whileHover={{ y: -5 }}
              {...fadeIn}
            >
              <div className="card-header">
                <span className="card-date">Feb 2025 — Present</span>
                <span className="project-tag" style={{ background: 'var(--accent-glow)', color: 'var(--accent-color)' }}>Volunteer</span>
              </div>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ color: 'var(--accent-color)' }}><Users size={24} /></div>
                <h3 className="card-title" style={{ margin: 0 }}>Event Organization</h3>
              </div>
              <p className="card-subtitle">KL University</p>
              <ul style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '1rem' }}>
                <li style={{ marginBottom: '0.5rem', display: 'flex', gap: '8px' }}>
                  <span style={{ color: 'var(--accent-color)' }}>•</span>
                  Organized logistics and marketing for PDP, attracting 200+ students.
                </li>
                <li style={{ display: 'flex', gap: '8px' }}>
                  <span style={{ color: 'var(--accent-color)' }}>•</span>
                  Boosted student participation by 40% through targeted outreach.
                </li>
              </ul>
            </Motion.div>

            <Motion.div
              className="timeline-card glass"
              whileHover={{ y: -5 }}
              {...fadeIn}
              transition={{ delay: 0.1 }}
            >
              <div className="card-header">
                <span className="card-date">Feb 2025</span>
                <span className="project-tag" style={{ background: '#dcfce7', color: '#166534' }}>Silver Medal</span>
              </div>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ color: 'var(--accent-color)' }}><Palette size={24} /></div>
                <h3 className="card-title" style={{ margin: 0 }}>Pencil Sketch</h3>
              </div>
              <p className="card-subtitle">Individual — KL University</p>
              <ul style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '1rem' }}>
                <li style={{ display: 'flex', gap: '8px' }}>
                  <span style={{ color: 'var(--accent-color)' }}>•</span>
                  Won Silver Medal in “Colors of Creativity” Art Competition among 50+ submissions.
                </li>
              </ul>
            </Motion.div>
          </div>
        </section>
        <section id="contact" className="section container" style={{ textAlign: 'center' }}>
          <Motion.div
            className="glass"
            style={{ padding: '4rem', maxWidth: '800px', margin: '0 auto' }}
            {...fadeIn}
          >
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Let's Build Something <span className="gradient-text">Amazing</span></h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem' }}>Open for collaborations, internships, and full-stack development roles.</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
              <a href="mailto:anandkumarp093@gmail.com" className="btn btn-primary">
                <Mail size={18} /> Email Me
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="btn btn-secondary">
                <Linkedin size={18} /> LinkedIn
              </a>
            </div>
          </Motion.div>
        </section>
      </main>

      <footer className="footer container">
        <p style={{ color: 'var(--text-muted)' }}>&copy; {new Date().getFullYear()} P Anand Kumar. Handcrafted with passion.</p>
      </footer>
    </div>
  );
};

export default App;
