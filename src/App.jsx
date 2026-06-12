import React, { useEffect, useState } from 'react';
import './App.css';

/* ── Data ── */
const data = {
  name: 'Ben Kennard A. Ong',
  title: 'Software Engineer · Junior Developer · Technology Analyst',
  location: 'Manila, Philippines',
  phone: '+63 976 242 7665',
  email: 'benkennardong@proton.me',
  github: 'https://github.com/OngBen',
  githubLabel: 'github.com/OngBen',
  summary:
    'BS–MS Computer Science graduate from De La Salle University. Equipped with theoretical foundations and hands-on project experience in software development, equivalent to early-career technical roles. Seeking to contribute strong technical aptitude, problem-solving ability, and fast learning capacity in a high-performance software environment.',
  skills: {
    'Technical': ['Python', 'Java', 'SQL', 'Spring Boot', 'ANTLR4', 'PostgreSQL', 'Git'],
    'Analytical': ['Algorithm Design', 'Data Modeling', 'Problem Decomposition', 'Performance Analysis', 'Logical Reasoning'],
    'Professional': ['Team Collaboration', 'Technical Documentation', 'Structured Communication', 'Rapid Skill Acquisition'],
  },
    projects: [
    {
      title: 'Comparative Analysis of Single-Dimensional and Multi-Dimensional Dialogue Act Classification Models Based on Dimensionality and Task Independence (Thesis Project)',
      type: 'Individual Project',
      tech: ['Python', 'BERT', 'NLP', 'ISO 24617-2'],
      // summary segments: { text, bold }
      summary: [
        { text: 'Individual Project.', bold: true },
        { text: ' Thesis research that aimed to investigate the impacts of dimensionality and task independence on dialogue act (DA) classification. For the project, ', bold: false },
        { text: 'four distinct model configurations', bold: true },
        { text: ' of a DA classifier were developed and evaluated on the axes of dimensionality (i.e., single-dimensional and multidimensional) and training strategy (i.e., independently trained or jointly trained with downstream task).', bold: false },
      ],
      bullets: [
        [
          { text: 'Re-annotated a professional meeting dataset (AMI corpus) ', bold: true },
          { text: 'using a BERT-based model that was fine-tuned for the international standard (ISO 24617-2) for multidimensional dialogue act annotation.', bold: false },
        ],
        [
          { text: 'Developed four distinct configurations of a DA classifier model by adapting a modular, pre-existing code. ', bold: true },
          { text: 'Pre-existing code had the output layer, loss computation, and gradient updates modified to allow for easy switching between configurations while retaining architectural consistency.', bold: false },
        ],
        [
          { text: 'Comparatively evaluated the DA classifier configurations according to multiple metrics. ', bold: true },
          { text: 'Discovered that increased granularity in multidimensional classification benefitted independently trained models but negatively impacted jointly trained ones. Also discovered the central role of lexical clarity in increasing classification accuracy.', bold: false },
        ],
      ],
    },
    {
      title: 'Optimizing Semantic Segmentation with NAS-BNN and Weight Flip Frequency Pruning',
      type: 'Collaborative Project',
      tech: ['Python', 'DeepLabV3+', 'BNN', 'NAS'],
      summary: [
        { text: 'Collaborative Project.', bold: true },
        { text: ' Academic research that aimed to combine NAS-BNN with BNN pruning and adapt them for DeepLabV3+, the gold-standard model for semantic segmentation.', bold: false },
      ],
      bullets: [
        [
          { text: 'Oversaw the adapting of BNN pruning from a 9-layer NIN model to a model with multiple stages with dynamically selected subnetworks in each stage with multiple constraints. ', bold: true },
          { text: 'Succeeded in adapting a compromised version that preserves the original BNN pruning method but only executes it when not violating the constraints.', bold: false },
        ],
        [
          { text: 'Resulting NAS-BNN with BNN pruning showed 54.3x reduction in computational cost with only ~1.5% drop in accuracy compared to the baseline models. ', bold: true },
          { text: 'BNN pruning proved that the NAS-BNN possessed minimal redundancy with nearly all weights contributing meaningfully to the final performance.', bold: false },
        ],
      ],
    },
    {
      title: 'Design and Implementation of Programming Language for Storytelling',
      type: 'Collaborative Project',
      tech: ['ANTLR4', 'Interpreter Design', 'Lexer/Parser'],
      summary: [
        { text: 'Collaborative project.', bold: true },
        { text: ' Academic project that aimed to create a domain-specific programming language for creating interactive narratives with minimal coding. Engineered a custom lexer and parser with ANTLR4, designed for tokenizing and parsing indentation-based blocks and complex language constructs.', bold: false },
      ],
      bullets: [
        [
          { text: 'Assisted with the development of the interpreter. ', bold: true },
          { text: 'Interpreter was designed to support built-in narrative functions (narrate, dialogue, animate), array operations, conditional & iterative statements, and variable scoping.', bold: false },
        ],
        [
          { text: 'Assisted with the lexical definition and syntax definitions of the language. ', bold: true },
          { text: 'Assisted with the creation of the token-pattern-lexeme table and deciding the rules for the language syntax.', bold: false },
        ],
        [
          { text: 'Assisted with quality assurance ', bold: true },
          { text: 'by creating multiple test cases that used various combinations of the language features and then providing feedback to the group.', bold: false },
        ],
      ],
    },
    {
      title: 'Implementation of Student Course Enlistment System',
      type: 'Collaborative Project',
      tech: ['Java', 'Spring Boot', 'PostgreSQL', 'Gradle'],
      summary: [
        { text: 'Collaborative project.', bold: true },
        { text: ' Academic project that aimed to implement a Spring Boot Gradle project that simulates a student course enlistment website. Website was designed so that individual students can easily add courses to their list while administrators can freely create new courses so long as they do not conflict with each other. PostgreSQL was used for the database.', bold: false },
      ],
      bullets: [
        [
          { text: 'Assisted with coding several Java classes to meet requirements. ', bold: true },
          { text: 'Helped in coding the logic for the Student, Section, Room, and Controller classes in accordance to professional standards.', bold: false },
        ],
      ],
    },
  ],
  education: [
    {
      degree: 'BS (Honors) & MS (Honors) in Computer Science',
      school: 'De La Salle University',
      location: 'Manila, Philippines',
      years: '2020 – 2025',
    },
    {
      degree: 'General Education',
      school: "St. Stephen's High School",
      location: 'Philippines',
      years: '2006 – 2020',
    },
  ],
};

/* ── Sub-components ── */
function NavBar({ active }) {
  const links = ['About', 'Skills', 'Projects', 'Education'];
  return (
    <nav className="nav">
      <span className="navLogo">Ben O.</span>
      <ul className="navLinks">
        {links.map((l) => (
          <li key={l}>
            <a
              href={`#${l.toLowerCase()}`}
              className={active === l.toLowerCase() ? "navLinkActive" : "navLink"}
            >
              {l}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Hero() {
  const [typed, setTyped] = useState('');
  const full = `> ${data.title}`;
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i++;
      setTyped(full.slice(0, i));
      if (i === full.length) clearInterval(id);
    }, 55);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hero" id="about">
      <div className="heroBadge">
        <span className="dot" />
        Open to opportunities
      </div>
      <h1 className="heroName">{data.name}</h1>
      <p className="heroTyped">
        <span className="monoText">{typed}</span>
        <span className="cursor">|</span>
      </p>
      <p className="heroSummary">{data.summary}</p>
      <div className="heroContacts">
        <ContactChip icon="📍" label={data.location} />
        <ContactChip icon="✉️" label={data.email} href={`mailto:${data.email}`} />
        <ContactChip icon="🐙" label={data.githubLabel} href={data.github} />
        <ContactChip icon="📞" label={data.phone} href={`tel:${data.phone.replace(/\s/g, '')}`} />
      </div>
    </section>
  );
}

function ContactChip({ icon, label, href }) {
  const inner = (
    <span className="chip">
      <span>{icon}</span>
      <span>{label}</span>
    </span>
  );
  return href ? <a href={href} target="_blank" rel="noreferrer">{inner}</a> : inner;
}

function Skills() {
  return (
    <section className="section" id="skills">
      <SectionLabel>Skills</SectionLabel>
      <div className="skillsGrid">
        {Object.entries(data.skills).map(([cat, items]) => (
          <div key={cat} className="skillCard">
            <h3 className="skillCat">{cat}</h3>
            <div className="skillTags">
              {items.map((s) => (
                <span key={s} className="tag">{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  const [open, setOpen] = useState(null);
  return (
    <section className="section" id="projects">
      <SectionLabel>Projects</SectionLabel>
      <div className="projectList">
        {data.projects.map((p, i) => (
          <div key={i} className="projectCard">
            <button
              className="projectHeader"
              onClick={() => setOpen(open === i ? null : i)}
              aria-expanded={open === i}
            >
              <div className="projectHeaderLeft">
                <span className="projectType">{p.type}</span>
                <h3 className="projectTitle">{p.title}</h3>
                <div className="techTags">
                  {p.tech.map((t) => (
                    <span key={t} className="techTag">{t}</span>
                  ))}
                </div>
              </div>
              <span className={`chevron ${open === i ? 'chevronOpen' : ''}`}>▾</span>
            </button>
            {open === i && (
              <div className="projectBody">
                <p className="projectSummary">
                  {p.summary.map((seg, si) =>
                    seg.bold ? <strong key={si}>{seg.text}</strong> : <span key={si}>{seg.text}</span>
                  )}
                </p>
                <ul className="projectBullets">
                  {p.bullets.map((segs, bi) => (
                    <li key={bi}>
                      {segs.map((seg, si) =>
                        seg.bold ? <strong key={si}>{seg.text}</strong> : <span key={si}>{seg.text}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section" id="education">
      <SectionLabel>Education</SectionLabel>
      <div className="eduList">
        {data.education.map((e, i) => (
          <div key={i} className="eduCard">
            <div className="eduLeft">
              <span className="eduYears">{e.years}</span>
            </div>
            <div className="eduRight">
              <h3 className="eduDegree">{e.degree}</h3>
              <p className="eduSchool">{e.school} · {e.location}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionLabel({ children }) {
  return (
    <div className="sectionLabel">
      <span className="monoText"># </span>
      {children}
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <span className="monoText">Ben Kennard A. Ong · {new Date().getFullYear()}</span>
    </footer>
  );
}

/* ── Active section tracking ── */
function useActiveSection() {
  const [active, setActive] = useState('about');
  useEffect(() => {
    const ids = ['about', 'skills', 'projects', 'education'];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);
  return active;
}

/* ── App ── */
export default function App() {
  const active = useActiveSection();
  return (
    <div className="app">
      <NavBar active={active} />
      <main className="main">
        <Hero />
        <Skills />
        <Projects />
        <Education />
      </main>
      <Footer />
    </div>
  );
}
