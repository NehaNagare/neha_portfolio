import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight, Github, Linkedin, Mail, MapPin, Download, Menu, X,
  Code2, Database, Cloud, Layers3, ExternalLink, ChevronDown, Sparkles,
  Terminal, GraduationCap, BriefcaseBusiness, CheckCircle2, Send
} from 'lucide-react';

const skills = [
  { name: 'Java', level: 'Strong', group: 'Backend' },
  { name: 'Spring Boot', level: 'Strong', group: 'Backend' },
  { name: 'Hibernate / JPA', level: 'Strong', group: 'Backend' },
  { name: 'REST APIs', level: 'Strong', group: 'Backend' },
  { name: 'React.js', level: 'Strong', group: 'Frontend' },
  { name: 'JavaScript', level: 'Strong', group: 'Frontend' },
  { name: 'HTML & CSS', level: 'Strong', group: 'Frontend' },
  { name: 'MySQL', level: 'Strong', group: 'Database' },
  { name: 'MongoDB', level: 'Basic', group: 'Database' },
  { name: 'AWS', level: 'Basic', group: 'Cloud & Tools' },
  { name: 'Git & GitHub', level: 'Strong', group: 'Cloud & Tools' },
  { name: 'Postman', level: 'Strong', group: 'Cloud & Tools' },
];

const projects = [
  {
    number: '01', name: 'Smart EduTrack', type: 'Full Stack Web App',
    description: 'A digital attendance management platform that helps teachers manage students, subjects, attendance records and reports in one place.',
    stack: ['React.js', 'Spring Boot', 'Hibernate / JPA', 'MySQL', 'REST API'],
    points: ['Role-based access for users', 'Attendance and report modules', 'CRUD operations with REST APIs', 'Tested backend endpoints using Postman'],
    accent: 'violet',
    github: 'https://github.com/NehaNagare/Smart-EduTrack-Project'
  },
  {
    number: '02', name: 'Student Management System', type: 'Java Application',
    description: 'A student information management project focused on maintaining student records and practising backend development fundamentals.',
    stack: ['Java', 'Spring Boot', 'MySQL', 'REST API'],
    points: ['Create, update and view student records', 'Structured backend logic', 'Database integration'],
    accent: 'cyan',
    github: 'https://github.com/NehaNagare'
  },
  {
    number: '03', name: 'EduQuest', type: 'Academic Project',
    description: 'An AI-assisted educational question generation and test automation platform built as an academic project.',
    stack: ['Python', 'Flask', 'MongoDB', 'HTML', 'JavaScript'],
    points: ['Integrated AI APIs for question generation', 'Implemented backend logic and text processing', 'Contributed to evaluation workflows'],
    accent: 'orange',
    github: 'https://github.com/NehaNagare'
  }
];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } }
};

function SectionTitle({ eyebrow, title, detail }) {
  return <motion.div className="section-title" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
    <span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{detail && <p>{detail}</p>}
  </motion.div>;
}

export default function App() {
  const [active, setActive] = useState('Home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState('All');
  const nav = ['Home', 'About', 'Skills', 'Projects', 'Contact'];
  const groups = ['All', 'Backend', 'Frontend', 'Database', 'Cloud & Tools'];
  const filteredSkills = filter === 'All' ? skills : skills.filter(s => s.group === filter);

  const goTo = (item) => {
    setActive(item);
    setMenuOpen(false);
    document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
  };

  return <div className="app-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="navbar">
      <a className="brand" href="#home" onClick={() => setActive('Home')}><span className="brand-mark">N</span><span>Neha<span className="brand-dot">.</span></span></a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {nav.map(item => <button key={item} className={active === item ? 'nav-link active' : 'nav-link'} onClick={() => goTo(item)}>{item}</button>)}
      </nav>
      <a className="nav-cta" href="nnagare2003@gmail.com">Let's talk <ArrowUpRight size={15}/></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <a
  href="src/Neha_Resume.pdf"
  download="Neha_Resume.pdf"
  className="btn btn-primary"
>
  <span>Download Resume</span>
</a>

    <main>
      <section id="home" className="hero section-wrap">
        <motion.div className="hero-copy" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.12 } } }}>
          <motion.div variants={reveal} className="availability"><span className="pulse" /> OPEN TO OPPORTUNITIES <span className="availability-line" /></motion.div>
          <motion.p variants={reveal} className="hello">Hello, I'm</motion.p>
          <motion.h1 variants={reveal}>Neha <span>Nagare</span><i>.</i></motion.h1>
          <motion.div variants={reveal} className="hero-role"><span className="role-bracket">&lt;</span> Java Full Stack Developer <span className="role-bracket">/&gt;</span></motion.div>
          <motion.p variants={reveal} className="hero-description">I build practical web applications with Java, Spring Boot and modern frontend technologies. Curious by nature, committed to learning, and ready to grow with a great team.</motion.p>
          <motion.div variants={reveal} className="hero-actions">
            <button className="button button-primary" onClick={() => goTo('Projects')}>Explore my work <ArrowUpRight size={17}/></button>
            <a className="button button-ghost" href="mailto:neha.nagare.dev@gmail.com"><Mail size={16}/> Get in touch</a>
          </motion.div>
          <motion.div variants={reveal} className="social-row">
            <a href="https://github.com/NehaNagare" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a>
            <span className="social-divider" /><span className="location"><MapPin size={14}/>Indapur,Maharashtra, India</span>
          </motion.div>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: .92, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .8, delay: .25 }}>
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="profile-card">
            <div className="card-top"><span className="window-dots"><i/><i/><i/></span><span className="mono">developer.profile</span><span className="card-status">● ONLINE</span></div>
           
      <div className="avatar-art">
  <div className="avatar-ring">
    <img
      src="src/neha.jpg"
      alt="Neha Nagare"
      className="profile-photo"
    />
  </div>
</div>
            
            <div className="profile-name">Neha Nagare</div><div className="profile-caption">Computer Engineer · Developer</div>
            <div className="code-snippet"><span className="code-purple">const</span> developer = {'{'}<br/><span className="indent">focus: <span className="code-green">'Full Stack'</span>,</span><br/><span className="indent">language: <span className="code-green">'Java'</span>,</span><br/><span className="indent">mindset: <span className="code-green">'Always learning'</span></span><br/>{'}'};</div>
          </div>
          <div className="float-chip chip-java"><Code2 size={15}/> Java</div><div className="float-chip chip-react"><Layers3 size={15}/> React</div><div className="float-chip chip-spring"><Database size={15}/> Spring Boot</div>
        </motion.div>
        <button className="scroll-cue" onClick={() => goTo('About')}><span>SCROLL TO EXPLORE</span><ChevronDown size={16}/></button>
      </section>

      <section id="about" className="section-wrap content-section">
        <SectionTitle eyebrow="01 / ABOUT ME" title={<>A little about <span>myself.</span></>} detail="A developer who enjoys turning ideas into useful digital experiences."/>
        <div className="about-grid">
          <motion.div className="about-main glass-panel" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="panel-icon"><Sparkles size={20}/></div>
            <h3>Building today.<br/><span>Learning every day.</span></h3>
            <p>I'm a Computer Engineering graduate with a strong foundation in Java and backend development. I have hands-on practice with Spring Boot, REST APIs, MySQL and React through internships and academic projects.</p>
            <p>I like understanding how things work, solving problems step by step, and improving my skills through practical development. I'm currently looking for an entry-level opportunity where I can contribute, learn from experienced developers and grow as a software engineer.</p>
            <div className="about-tags"><span>Problem solving</span><span>Self learner</span><span>Team mindset</span></div>
          </motion.div>
          <div className="about-side">
            <motion.div className="info-card glass-panel" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <GraduationCap size={21}/><div><span className="info-label">EDUCATION</span><h4>B.E. Computer Engineering</h4><p>SB Patil College of Engineering Indapur</p><small>First Class with Distinction</small></div>
            </motion.div>

           <motion.div className="info-card glass-panel" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <GraduationCap size={21}/><div><span className="info-label">EDUCATION</span><h4>Diploma in Computer Engineering</h4><p>VP College Indapur</p><small>First Class with Distinction</small></div>
            </motion.div>

            <motion.div className="info-card glass-panel" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <BriefcaseBusiness size={21}/><div><span className="info-label">INTERN</span><h4>Full Stack Java Development</h4><p>The Kiran Academy</p><small>Java · J2EE · SQL</small></div>
            </motion.div>


<motion.div className="info-card glass-panel" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <BriefcaseBusiness size={21}/><div><span className="info-label">INTERN</span><h4>AWS</h4><p>Rajavi Technologies</p><small>EC2 · S3 · RDS</small></div>
            </motion.div>

            <motion.div className="mini-stat glass-panel" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div><strong>03</strong><span>Projects showcased</span></div><div className="stat-separator"/><div><strong>12+</strong><span>Core technologies</span></div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="skills" className="section-wrap content-section">
        <SectionTitle eyebrow="02 / TOOLKIT" title={<>Technologies I <span>work with.</span></>} detail="My current toolkit — with a focus on Java backend development and full-stack fundamentals."/>
        <div className="filter-row">{groups.map(g => <button key={g} onClick={() => setFilter(g)} className={filter === g ? 'filter active' : 'filter'}>{g}</button>)}</div>
        <motion.div layout className="skills-grid">
          <AnimatePresence mode="popLayout">{filteredSkills.map((skill, i) => <motion.div layout key={skill.name} className="skill-card" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: .95 }} transition={{ delay: i * .025 }}>
            <div className="skill-icon">{skill.group === 'Backend' ? <Code2/> : skill.group === 'Frontend' ? <Layers3/> : skill.group === 'Database' ? <Database/> : <Cloud/>}</div>
            <div className="skill-info"><strong>{skill.name}</strong><span>{skill.level}</span></div><ArrowUpRight className="skill-arrow" size={16}/>
          </motion.div>)}</AnimatePresence>
        </motion.div>
      </section>

      <section id="projects" className="section-wrap content-section">
        <SectionTitle eyebrow="03 / SELECTED WORK" title={<>Things I've <span>built.</span></>} detail="A few projects where I applied my learning to solve practical problems."/>
        <div className="projects-list">
          {projects.map((project, i) => <motion.article key={project.number} className={`project-card ${project.accent}`} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .15 }}>
            <div className="project-number">{project.number}</div>
            <div className="project-content"><span className="project-type">{project.type}</span><h3>{project.name}</h3><p>{project.description}</p>
              <ul>{project.points.map(point => <li key={point}><CheckCircle2 size={14}/>{point}</li>)}</ul>
              <div className="stack-list">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
              <a className="project-link" href={project.github} target="_blank" rel="noreferrer">View on GitHub <ArrowUpRight size={16}/></a>
            </div>
            <div className="project-graphic"><div className="graphic-window"><div className="graphic-bar"><i/><i/><i/></div><div className="graphic-content"><div className="graphic-sidebar"><b/><b/><b/><b/></div><div className="graphic-main"><span/><span/><div className="graphic-chart"><i/><i/><i/><i/><i/><i/></div><div className="graphic-lines"><i/><i/><i/></div></div></div></div><div className="graphic-orbit"/></div>
          </motion.article>)}
        </div>
      </section>

      <section id="contact" className="section-wrap contact-section">
        <div className="contact-card">
          <div className="contact-glow"/>
          <span className="eyebrow">04 / GET IN TOUCH</span>
          <h2>Have an opportunity<br/>or an idea? <span>Let's connect.</span></h2>
          <p>I'm actively looking for entry-level software developer opportunities. I'd love to hear from you.</p>
          <a className="button button-primary contact-button" href="mailto:nnagare2003@gmail.com?subject=Opportunity%20for%20Neha%20Nagare">Say hello <Send size={16}/></a>
          <div className="contact-details"><span><Mail size={15}/> nnagare2003@gmail.com</span><span><MapPin size={15}/> Pune, Maharashtra, India</span></div>
        </div>
      </section>
    </main>

    <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">N</span><span>Neha<span className="brand-dot">.</span></span></a><span>Designed & built with curiosity by Neha Nagare</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
  </div>;
}