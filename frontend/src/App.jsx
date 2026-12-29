import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight, ArrowRight, Database, Cloud, Code2, Workflow,
  RadioTower, Layers3, BrainCircuit, Download, Linkedin, Github,
  Mail, MessageCircle, Send, X, Menu, ChevronRight, Award, BriefcaseBusiness
} from 'lucide-react'

const skills = [
  { name: 'Databricks', group: 'Lakehouse & Data Engineering', icon: Database,
    tools: ['Delta Lake', 'Unity Catalog', 'Auto Loader', 'Workflows', 'Liquid Clustering', 'Lakehouse'],
    projects: ['AWS to Databricks modernization', 'Large-scale XML ingestion', 'Enterprise Lakehouse architecture'],
    detail: 'Designing and implementing Lakehouse solutions, batch ingestion, orchestration, governance and performance optimization.' },
  { name: 'PySpark & Python', group: 'Programming & Processing', icon: Code2,
    tools: ['PySpark', 'Python', 'Spark SQL', 'ETL', 'Data quality'],
    projects: ['Large-scale XML ingestion', 'Metadata-driven ingestion framework'],
    detail: 'Building scalable transformations, reusable ingestion components and data processing pipelines.' },
  { name: 'AWS', group: 'Cloud Platform', icon: Cloud,
    tools: ['S3', 'AWS Glue', 'Lambda', 'Redshift'],
    projects: ['AWS to Databricks modernization'],
    detail: 'Working with AWS data services and modernizing legacy data platforms towards Databricks.' },
  { name: 'Azure', group: 'Cloud Platform', icon: Cloud,
    tools: ['Azure Data Factory', 'ADLS', 'Synapse Analytics', 'Azure Functions'],
    projects: ['Metadata-driven ingestion framework', 'Enterprise Lakehouse architecture'],
    detail: 'Building cloud data pipelines and analytics platforms using Azure data services.' },
  { name: 'Snowflake', group: 'Cloud Data Warehouse', icon: Database,
    tools: ['Streams', 'Tasks', 'Iceberg', 'External Stages'],
    projects: ['Cloud data platform engineering'],
    detail: 'Experience with Snowflake data engineering capabilities and integrations.' },
  { name: 'Kafka', group: 'Streaming & Integration', icon: RadioTower,
    tools: ['Avro', 'Schema Registry', 'Streaming ingestion'],
    projects: ['Kafka and Avro integration'],
    detail: 'Integrating Kafka streams, decoding Avro payloads and working with Schema Registry.' },
  { name: 'SQL', group: 'Query & Data Modelling', icon: Layers3,
    tools: ['SQL', 'Spark SQL', 'Data modelling', 'Query optimization'],
    projects: ['Enterprise Lakehouse architecture', 'Cloud data platform engineering'],
    detail: 'Developing data transformations, analytical models and optimized queries across data platforms.' },
  { name: 'Power BI', group: 'Analytics & BI', icon: BrainCircuit,
    tools: ['Data modelling', 'DAX', 'Dashboards'],
    projects: ['Container and voyage performance reporting'],
    detail: 'Building analytical reporting experiences and business-facing dashboards.' }
]

const projects = [
  { id: '01', title: 'AWS to Databricks Modernization', type: 'CLOUD MIGRATION',
    stack: ['AWS S3', 'Lambda', 'Databricks', 'Unity Catalog'],
    summary: 'Modernization of a legacy data platform using Databricks, with data landing in cloud storage and ingestion into governed Lakehouse tables.',
    contribution: 'Worked on the target architecture and migration approach to reduce dependency on legacy AWS Glue, Informatica and Redshift components.' },
  { id: '02', title: 'Large-Scale XML Ingestion', type: 'DATA ENGINEERING',
    stack: ['Databricks', 'Auto Loader', 'S3', 'XML'],
    summary: 'Designed ingestion patterns for high-volume XML files arriving continuously in cloud object storage.',
    contribution: 'Worked on Auto Loader configuration, file processing throughput, schema handling and performance considerations for large numbers of small files.' },
  { id: '03', title: 'Metadata-Driven Ingestion Framework', type: 'DATA PLATFORM',
    stack: ['Azure Data Factory', 'Databricks', 'YAML', 'Python'],
    summary: 'A reusable ingestion framework supporting multiple file formats and source systems through configuration-driven processing.',
    contribution: 'Worked on YAML-driven ingestion patterns for CSV, ZIP, fixed-width files and relational/source platforms.' },
  { id: '04', title: 'Kafka and Avro Integration', type: 'STREAMING',
    stack: ['Kafka', 'Avro', 'Schema Registry', 'Databricks'],
    summary: 'Streaming data integration involving Avro payload decoding and schema management.',
    contribution: 'Worked on consuming Kafka streams, integrating Schema Registry and handling Avro message decoding.' },
  { id: '05', title: 'Enterprise Lakehouse Architecture', type: 'DATA ARCHITECTURE',
    stack: ['Bronze', 'Silver', 'Gold', 'Delta Lake'],
    summary: 'A medallion architecture for ingesting, transforming and serving data for analytics.',
    contribution: 'Designed an approach using ingestion pipelines, Spark transformations and curated analytical layers.' },
  { id: '06', title: 'Informatica to Databricks Migration', type: 'PLATFORM MODERNIZATION',
    stack: ['PowerCenter', 'Databricks', 'AWS', 'ETL'],
    summary: 'Migration planning for legacy Informatica PowerCenter workflows and mappings to Databricks on AWS.',
    contribution: 'Focused on migration assessment across workflows, mappings, source systems and scheduling.' }
]

const experience = [
  { role: 'Data Architect / Lead Data Engineer', company: 'NTT', period: 'Current', description: 'Data architecture and engineering initiatives across modern data platforms.' },
  { role: 'Data Architect / Lead Data Engineer', company: 'Fractal Analytics', period: 'Previous', description: 'Enterprise data engineering, Databricks, cloud migration and insurance-domain data solutions.' }
]

const certifications = [
  'Databricks Certified Generative AI Developer',
  'Databricks Certified Data Engineer Associate',
  'Microsoft Certified: Azure Data Engineer Associate',
  'Microsoft Certified: Fabric Data Engineer Associate'
]

function App() {
  const [selectedSkill, setSelectedSkill] = useState(skills[0])
  const [selectedProject, setSelectedProject] = useState(null)
  const [chatOpen, setChatOpen] = useState(false)
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hi! I'm the portfolio assistant. Ask me about professional experience, technical skills, projects or certifications." }
  ])
  const [busy, setBusy] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  async function sendMessage(text = question) {
    const q = text.trim()
    if (!q || busy) return
    setMessages(prev => [...prev, { role: 'user', content: q }])
    setQuestion('')
    setBusy(true)
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q })
      })
      if (!response.ok) throw new Error('API unavailable')
      const data = await response.json()
      setMessages(prev => [...prev, { role: 'assistant', content: data.answer }])
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: 'The AI service is not connected yet. Once the backend is deployed and configured, I can answer using the portfolio knowledge base. You can explore the skills and projects above in the meantime.' }])
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="page-shell">
      <header className="topbar">
        <a className="brand" href="#home"><span className="brand-mark">SD</span><span>DATA<span className="accent">.</span>ARCHITECT</span></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation"><Menu size={19}/></button>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          <a href="#home" onClick={() => setMenuOpen(false)}>HOME</a>
          <a href="#skills" onClick={() => setMenuOpen(false)}>SKILLS</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>PROJECTS</a>
          <a href="#experience" onClick={() => setMenuOpen(false)}>EXPERIENCE</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>CONTACT</a>
        </nav>
        <a className="availability" href="#contact"><span/> OPEN TO OPPORTUNITIES</a>
      </header>

      <main>
        <section className="hero panel" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line"/> DATA ENGINEERING / ARCHITECTURE</div>
            <h1>Building systems<br/>behind the <em>data.</em></h1>
            <p className="hero-lead">Data Architect & Lead Data Engineer focused on building scalable data platforms, modern Lakehouse architectures and enterprise data solutions.</p>
            <div className="hero-actions">
              <a className="button-primary" href="#projects">EXPLORE PROJECTS <ArrowUpRight size={15}/></a>
              <a className="button-secondary" href="#contact">LET'S CONNECT <ArrowRight size={15}/></a>
            </div>
            <div className="hero-stats">
              <div><strong>11+</strong><span>YEARS EXPERIENCE</span></div>
              <div><strong>7+</strong><span>YEARS P&C INSURANCE</span></div>
              <div><strong>DATA</strong><span>ARCHITECTURE & AI</span></div>
            </div>
          </div>
          <div className="hero-aside">
            <div className="aside-index">PROFILE / 001</div>
            <div className="monogram">SD<span>.</span></div>
            <div className="aside-name">DATA ARCHITECT</div>
            <div className="aside-line"/>
            <div className="aside-detail"><span>FOCUS</span><b>Cloud & Lakehouse</b></div>
            <div className="aside-detail"><span>CORE STACK</span><b>Databricks · AWS · Azure</b></div>
            <div className="aside-detail"><span>DOMAIN</span><b>Insurance · Enterprise Data</b></div>
            <div className="aside-footer">DELHI NCR, INDIA</div>
          </div>
          <div className="hero-index">01 / 05</div>
        </section>

        <section className="section" id="skills">
          <div className="section-heading"><div><div className="eyebrow">02 / CAPABILITIES</div><h2>Technical <em>expertise.</em></h2></div><span className="section-note">SELECT A SKILL TO EXPLORE</span></div>
          <div className="skills-layout">
            <div className="skills-grid">
              {skills.map((skill) => {
                const Icon = skill.icon
                return <button key={skill.name} className={`skill-card ${selectedSkill.name === skill.name ? 'selected' : ''}`} onClick={() => setSelectedSkill(skill)}>
                  <div className="skill-card-top"><Icon size={19}/><span>↗</span></div>
                  <h3>{skill.name}</h3><p>{skill.group}</p>
                  <div className="skill-indicator"><span/></div>
                </button>
              })}
            </div>
            <motion.div key={selectedSkill.name} initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} className="skill-detail panel">
              <div className="detail-kicker">SELECTED SKILL / {selectedSkill.name.toUpperCase()}</div>
              <h3>{selectedSkill.name}<span>.</span></h3>
              <p>{selectedSkill.detail}</p>
              <div className="detail-label">TOOLS & CONCEPTS</div>
              <div className="tag-list">{selectedSkill.tools.map(t => <span className="tag" key={t}>{t}</span>)}</div>
              <div className="detail-label">RELATED PROJECTS</div>
              <ul className="related-list">{selectedSkill.projects.map(p => <li key={p}><ChevronRight size={14}/>{p}</li>)}</ul>
            </motion.div>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-heading"><div><div className="eyebrow">03 / SELECTED WORK</div><h2>Projects & <em>case studies.</em></h2></div><span className="section-note">PRACTICAL EXPERIENCE</span></div>
          <div className="projects-grid">
            {projects.map(p => <button className="project-card panel" key={p.id} onClick={() => setSelectedProject(p)}>
              <div className="project-top"><span>{p.id} / {p.type}</span><ArrowUpRight size={17}/></div>
              <h3>{p.title}</h3><p>{p.summary}</p>
              <div className="tag-list">{p.stack.map(t => <span className="tag" key={t}>{t}</span>)}</div>
              <div className="project-bottom">VIEW CASE STUDY <ArrowRight size={14}/></div>
            </button>)}
          </div>
        </section>

        <section className="section split-section" id="experience">
          <div>
            <div className="eyebrow">04 / CAREER</div><h2>Professional <em>journey.</em></h2>
            <div className="timeline">{experience.map((e,i) => <div className="timeline-item" key={e.company}><span className="timeline-dot"/><div className="timeline-meta">{e.period} / 0{i+1}</div><h3>{e.role}</h3><h4>{e.company}</h4><p>{e.description}</p></div>)}</div>
          </div>
          <div className="cert-panel panel">
            <div className="eyebrow"><Award size={14}/> CREDENTIALS</div><h2>Certifications<span>.</span></h2>
            {certifications.map((c,i) => <div className="cert-item" key={c}><span>0{i+1}</span><p>{c}</p><ArrowUpRight size={14}/></div>)}
          </div>
        </section>

        <section className="contact panel" id="contact">
          <div><div className="eyebrow">05 / NEXT STEP</div><h2>Let's build something<br/><em>that matters.</em></h2><p>Interested in discussing data architecture, engineering leadership or a new opportunity? Let's connect.</p></div>
          <div className="contact-links">
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LINKEDIN <ArrowUpRight size={14}/></a>
            <a href="mailto:your.email@example.com"><Mail size={17}/> EMAIL <ArrowUpRight size={14}/></a>
            <a href="https://github.com/Suryadev212/interactive_ai_portfolio" target="_blank" rel="noreferrer"><Github size={17}/> GITHUB <ArrowUpRight size={14}/></a>
          </div>
        </section>
      </main>

      <footer><span>© {new Date().getFullYear()} / DATA ARCHITECT PORTFOLIO</span><span>DESIGNED FOR DATA & AI</span><a href="#home">BACK TO TOP ↑</a></footer>

      <button className="chat-launcher" onClick={() => setChatOpen(!chatOpen)}><MessageCircle size={17}/>{chatOpen ? 'CLOSE ASSISTANT' : 'ASK MY AI ASSISTANT'} <span className="online-dot"/></button>
      {chatOpen && <div className="chat-window panel">
        <div className="chat-header"><div><span className="online-dot"/> AI RECRUITER ASSISTANT <small>ASK ABOUT EXPERIENCE, SKILLS & PROJECTS</small></div><button onClick={() => setChatOpen(false)}><X size={17}/></button></div>
        <div className="chat-messages">{messages.map((m,i) => <div className={`chat-message ${m.role}`} key={i}>{m.content}</div>)}{busy && <div className="chat-message assistant">Thinking…</div>}</div>
        <div className="suggestions">{['Databricks experience','AWS migration project','Kafka and Avro skills'].map(q => <button key={q} onClick={() => sendMessage(q)}>{q}</button>)}</div>
        <form className="chat-input" onSubmit={e => {e.preventDefault(); sendMessage()}}><input value={question} onChange={e => setQuestion(e.target.value)} placeholder="Ask a question about this profile…"/><button disabled={busy || !question.trim()}><Send size={16}/></button></form>
      </div>}

      {selectedProject && <div className="modal-backdrop" onClick={() => setSelectedProject(null)}><motion.div className="project-modal panel" initial={{opacity:0, y:18}} animate={{opacity:1, y:0}} onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={() => setSelectedProject(null)}><X size={18}/></button>
        <div className="eyebrow">CASE STUDY / {selectedProject.id}</div><h2>{selectedProject.title}</h2><p>{selectedProject.summary}</p><div className="detail-label">TECHNOLOGY STACK</div><div className="tag-list">{selectedProject.stack.map(t => <span className="tag" key={t}>{t}</span>)}</div><div className="detail-label">CONTRIBUTION</div><p>{selectedProject.contribution}</p><div className="disclaimer">Project descriptions are a starting draft. Review and adjust them to match your exact responsibilities before sharing publicly.</div>
      </motion.div></div>}
    </div>
  )
}

export default App
