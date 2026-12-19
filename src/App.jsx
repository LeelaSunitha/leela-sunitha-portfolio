import React from 'react'
import {
  ArrowUpRight, Github, Linkedin, Mail, MapPin, Code2, Database,
  Workflow, Award, GraduationCap, ExternalLink, Server, GitBranch,
  CheckCircle2, BriefcaseBusiness, Terminal, FileText, Bell, Layers,
  ClipboardCheck, Gauge, Menu
} from 'lucide-react'
import {
  SiPython, SiJavascript, SiHtml5, SiDjango, SiPostgresql,
  SiGit, SiGithub, SiPostman, SiApache, SiReact, SiBootstrap,
  SiDocker, SiKubernetes
} from 'react-icons/si'

const github = 'https://github.com/LeelaSunitha'
const linkedin = 'https://www.linkedin.com/in/leela-sunitha-malireddy-317666252'
const email = 'mailto:leelasunithamalireddy@gmail.com'

const skills = [
  { title: 'Languages', items: [
    { name: 'Python', Icon: SiPython, color: '#3776ab' },
    { name: 'JavaScript', Icon: SiJavascript, color: '#f7df1e' },
    { name: 'HTML5', Icon: SiHtml5, color: '#e34f26' },
    { name: 'CSS3', short: 'CSS', color: '#1572b6' }
  ]},
  { title: 'Backend & APIs', items: [
    { name: 'Django', Icon: SiDjango, color: '#44b78b' },
    { name: 'Django REST Framework', short: 'DRF', color: '#e05d44' },
    { name: 'REST APIs', short: 'API', color: '#64dfc5' },
    { name: 'API Integration', short: '↔', color: '#64dfc5' }
  ]},
  { title: 'Data & Databases', items: [
    { name: 'PostgreSQL', Icon: SiPostgresql, color: '#6699c8' },
    { name: 'Data Retrieval', Icon: Database, color: '#a78bfa' },
    { name: 'Operational Reporting', Icon: FileText, color: '#64dfc5' }
  ]},
  { title: 'Platforms & Integration', items: [
    { name: 'Apache NiFi (Fabric)', Icon: SiApache, color: '#e5e7eb' },
    { name: 'Engage (Joget DX9)', Icon: Layers, color: '#64dfc5' },
    { name: 'OSM', Icon: Workflow, color: '#64dfc5' },
    { name: 'BeanShell', short: 'BS', color: '#64dfc5' }
  ]},
  { title: 'Tools & Development', items: [
    { name: 'Git', Icon: SiGit, color: '#f05032' },
    { name: 'GitHub', Icon: SiGithub, color: '#e5e7eb' },
    { name: 'Postman', Icon: SiPostman, color: '#ff6c37' },
    { name: 'React', Icon: SiReact, color: '#61dafb' },
    { name: 'Bootstrap', Icon: SiBootstrap, color: '#7952b3' }
  ]},
  { title: 'Containerization & Orchestration', items: [
    { name: 'Docker', Icon: SiDocker, color: '#2496ed' },
    { name: 'Kubernetes', Icon: SiKubernetes, color: '#326ce5' }
  ]},
  { title: 'Engineering', items: [
    { name: 'Workflow configuration', Icon: Workflow, color: '#64dfc5' },
    { name: 'Form validation', Icon: ClipboardCheck, color: '#64dfc5' },
    { name: 'REST API integration', Icon: Server, color: '#64dfc5' },
    { name: 'Debugging & testing', Icon: CheckCircle2, color: '#64dfc5' },
    { name: 'Reporting scripts', Icon: Terminal, color: '#64dfc5' }
  ]}
]

const projects = [
  {
    date: 'Completed', name: 'Online Polling Application', subtitle: 'Full-stack web application',
    description: 'Built a polling application with user registration, authentication, question and choice management, voting, and results. The React frontend communicates with Django REST APIs, with PostgreSQL used for persistent data storage.',
    bullets: ['Implemented REST API endpoints for questions, choices, voting, and results.', 'Added a database constraint to prevent a user from voting more than once on the same question.'],
    stack: ['Python', 'Django REST Framework', 'PostgreSQL', 'React', 'JavaScript']
  },
  {
    date: 'Academic project', name: 'CMOS Ring Oscillator Design for 5G Communication', subtitle: 'VLSI design project',
    description: 'Worked on the design and enhancement of a CMOS ring oscillator using current-starved and negatively skewed techniques for 5G communication.',
    bullets: ['Studied oscillator performance and design considerations for high-frequency communication.', 'Explored the proposed design approach as part of the final-year project.'],
    stack: ['VLSI', 'CMOS', '5G Communication']
  },
  {
    date: 'Team project', name: 'Visitor & Employee Tracking Application', subtitle: 'Web application · Frontend Developer',
    description: 'Contributed to the frontend of an application for visitor and employee registration and tracking, focusing on user-facing pages and interface implementation.',
    bullets: ['Developed responsive user interface components.', 'Worked with the team to connect the frontend experience with application requirements.'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'React', 'MongoDB']
  }
]

function SectionTitle({ number, children }) {
  return <div className="section-title"><span>{number}.</span><h2>{children}</h2><i /></div>
}

function App() {
  return <div className="site-shell">
    <header className="topbar">
      <a className="brand" href="#home"><span className="brand-mark">LS</span><b>Leela Sunitha</b></a>
      <nav aria-label="Main navigation">
        <a href="#about">About</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#education">Education</a><a href="#contact">Contact</a>
      </nav>
      <a className="mobile-contact" href="#contact" aria-label="Contact"><Menu size={20}/></a>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <p className="eyebrow">PYTHON · DJANGO · REST APIs</p>
          <h1>Malireddy<br className="desktop-break"/> Leela Sunitha</h1>
          <h2>Software Developer · Python & Django</h2>
          <p className="hero-description">I work on backend applications, REST API integrations, and enterprise workflows. I enjoy building practical software and continuously improving my skills in Python and Django.</p>
          <div className="hero-actions"><a className="primary-btn" href="#contact">Get in touch <ArrowUpRight size={17}/></a><a className="text-link" href={github} target="_blank" rel="noreferrer"><Github size={18}/> GitHub</a></div>
          <p className="location"><MapPin size={16}/> India</p>
        </div>
        <div className="hero-visual">
          <div className="portrait-card">
            <img src="/leela-photo.jpg" alt="Leela Sunitha" onError={e => { e.currentTarget.style.display = 'none' }}/> 
            <div className="portrait-fallback">LS</div><span>PYTHON & DJANGO DEVELOPER</span>
          </div>
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="floating-tag">Building · Learning · Improving</div>
        </div>
      </section>

      <section className="stats section-wrap" aria-label="Core technologies">
        <div className="stat-card"><strong>Python</strong><span>Backend programming</span></div><div className="stat-card"><strong>Django</strong><span>REST API development</span></div><div className="stat-card"><strong>PostgreSQL</strong><span>Relational database</span></div><div className="stat-card"><strong>React</strong><span>Frontend integration</span></div>
      </section>

      <section className="content-section section-wrap" id="about">
        <SectionTitle number="01">About me</SectionTitle>
        <div className="about-grid">
          <div className="about-text"><p>I’m a Product Integration Engineer at EdgeVerve Systems, contributing to enterprise application workflows, integrations, and reporting. My work includes configuring business processes, integrating services through REST APIs, troubleshooting data flows, and supporting end-to-end testing.</p><p>Alongside my professional experience, I have completed an Online Polling Application using Django REST Framework, PostgreSQL, and React. I’m focused on growing as a backend developer and enjoy learning by building practical applications.</p></div>
          <aside className="side-card"><label>CURRENT ROLE</label><p>Product Integration Engineer<br/>EdgeVerve Systems</p><label>EDUCATION</label><p>B.Tech · Electronics & Communication Engineering<br/>Aditya College of Engineering and Technology</p><label>FOCUS</label><p>Python · Django · REST APIs</p></aside>
        </div>
        <h3 className="subheading">What I work on</h3>
        <div className="service-grid"><article className="service-card"><Code2/><h3>Backend & APIs</h3><p>Developing API-driven applications with Python, Django and Django REST Framework.</p></article><article className="service-card"><Workflow/><h3>Workflow integration</h3><p>Configuring enterprise workflows and connecting systems through REST API integrations.</p></article><article className="service-card"><Database/><h3>Data & reporting</h3><p>Using PostgreSQL queries and Python scripts to retrieve data and support operational reporting.</p></article></div>
      </section>

      <section className="content-section section-wrap" id="experience">
        <SectionTitle number="02">Experience</SectionTitle>
        <div className="experience-card">
          <div className="experience-heading"><div><h3>Product Integration Engineer <em>@ EdgeVerve Systems</em></h3><p>Enterprise application development, workflow configuration and integration support.</p></div><time>June 2025 – Present</time></div>
          <ul><li>Build maker-facing ticket creation workflows in Engage (Joget DX9) for complaints, inquiries and customer service requests.</li><li>Configure ticket classification and routing through Operational System Management (OSM), based on task type and ticket categories.</li><li>Support REST API integrations and Fabric data flows (built on Apache NiFi) to retrieve and populate loan account details.</li><li>Customize form behavior using HTML, CSS, JavaScript and BeanShell, including required-field and format validations, preview screens and navigation.</li><li>Configure persona-based workflows for processors, checkers and approvers, including on-screen and email notifications.</li><li>Support SLA and turnaround-time breach notifications, Python-based reporting scripts, PostgreSQL queries and end-to-end testing.</li><li>Prepare business requirement documentation and client training materials, and troubleshoot integration and workflow issues.</li></ul>
          <div className="environment"><b>Environment:</b> Python, PostgreSQL, REST APIs, Apache NiFi (Fabric), Engage (Joget DX9), OSM, HTML, CSS, JavaScript, BeanShell, Postman.</div>
        </div>
        <div className="internship-grid"><article className="mini-card"><h3>Frontend Developer Intern <em>@ Datavalley</em></h3><time>Aug 2024 – Jan 2025</time><p>Developed responsive web pages using HTML, CSS, JavaScript and Bootstrap, translating design references into functional user interfaces.</p></article><article className="mini-card"><h3>Python Programming Intern <em>@ Technical Hub Pvt. Ltd.</em></h3><time>May 2023 – Jul 2023</time><p>Applied Python fundamentals and problem-solving techniques through coding exercises and development tasks.</p></article></div>
      </section>

      <section className="content-section section-wrap" id="skills"><SectionTitle number="03">Skills</SectionTitle>
        <div className="skills-grid">{skills.map(group => <article className="skill-group" key={group.title}><h3>{group.title}</h3><div className="skill-tiles">{group.items.map(item => {const Icon = item.Icon; return <div className="skill-tile" key={item.name}><span className="skill-symbol" style={{color:item.color}}>{Icon ? <Icon/> : item.short}</span><span>{item.name}</span></div>})}</div></article>)}</div>
      </section>

      <section className="content-section section-wrap" id="projects"><SectionTitle number="04">Projects</SectionTitle>
        <div className="project-grid">{projects.map(project => <article className="project-card" key={project.name}><p className="project-date">{project.date}</p><h3>{project.name}</h3><p className="project-subtitle">{project.subtitle}</p><p className="project-description">{project.description}</p><ul className="project-bullets">{project.bullets.map(item => <li key={item}>{item}</li>)}</ul><div className="tag-row">{project.stack.map(item => <span key={item}>{item}</span>)}</div><a className="project-link" href={github} target="_blank" rel="noreferrer">GitHub profile <ExternalLink size={15}/></a></article>)}</div>
        <p className="github-more">More on <a href={github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a></p>
      </section>

      <section className="content-section section-wrap" id="education"><SectionTitle number="05">Education</SectionTitle><article className="education-card"><div className="education-icon"><GraduationCap size={26}/></div><div className="education-content"><p className="education-period">2021 – 2025</p><h3>B.Tech, Electronics and Communication Engineering</h3><p className="college-name">Aditya College of Engineering and Technology</p><p className="university-name">Jawaharlal Nehru Technological University, Kakinada</p><div className="education-result"><span>CGPA</span><strong>8.66</strong></div></div></article></section>

      <section className="content-section section-wrap" id="highlights"><SectionTitle number="06">Certifications & achievements</SectionTitle><div className="highlights-grid"><article className="highlight-card"><Award/><div><h3>Stellar Award</h3><p>Recognized by the organization for contribution to an enterprise CRM and case-management project.</p></div></article><article className="highlight-card"><GraduationCap/><div><h3>IT Specialist – Python</h3><p>Pearson VUE</p></div></article><article className="highlight-card"><GraduationCap/><div><h3>IT Specialist – JavaScript, HTML & CSS</h3><p>Pearson VUE</p></div></article><article className="highlight-card"><GraduationCap/><div><h3>AI Next Data Engineer Certified</h3><p>EdgeVerve Systems</p></div></article><article className="highlight-card"><Code2/><div><h3>Online coding platforms</h3><p>CodeChef Bronze Badge · HackerRank 2-star Python badge · 100+ Codemind problem resolutions</p></div></article></div></section>

      <section className="content-section section-wrap contact-section" id="contact"><SectionTitle number="07">Contact</SectionTitle><div className="contact-intro"><h2>Get in touch</h2><p>I’m open to connecting about Python, Django, backend development and software opportunities.</p><a className="primary-btn" href={email}>Say hello <ArrowUpRight size={17}/></a></div><div className="contact-grid"><a className="contact-card" href={email}><span>EMAIL</span><strong>leelasunithamalireddy@gmail.com</strong><Mail/></a><a className="contact-card" href={linkedin} target="_blank" rel="noreferrer"><span>LINKEDIN</span><strong>Leela Sunitha Malireddy</strong><Linkedin/></a><a className="contact-card" href={github} target="_blank" rel="noreferrer"><span>GITHUB</span><strong>LeelaSunitha</strong><Github/></a><div className="contact-card"><span>LOCATION</span><strong>India</strong><MapPin/></div></div></section>
    </main>
    <footer><span>© {new Date().getFullYear()} Malireddy Leela Sunitha</span><span>Designed & built with React</span></footer>
  </div>
}

export default App
