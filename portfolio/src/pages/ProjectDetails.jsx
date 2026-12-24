import { useState } from "react"
import { Link } from "react-router-dom"
import { ArrowLeft, ArrowRight, ArrowUpRight, Monitor, Smartphone, Mic, ShieldCheck, AudioLines, Volume2, Database, Layers } from "lucide-react"
import { FaGithub } from "react-icons/fa6"
import projects from "../data/Projects"
import { ProjectVisual } from "../components/ProjectVisual"

function Architecture({ project }) {
  const [step, setStep] = useState(0)
  const [outage, setOutage] = useState(false)
  const tutor = project.id === "speakmate"
  const icons = tutor ? [Mic, ShieldCheck, AudioLines, Volume2] : [Monitor, ShieldCheck, Layers, Database]
  const flow = project.flow
  const fallback = [
    "Speech recognition captures the learner’s question as usual.",
    "The same JWT and school checks still apply before the request reaches the tutor.",
    "The primary model is unavailable. The tutor tries another model. If that fails too, it selects a rule-based response.",
    "The app can still play the reply aloud. The learner keeps practising, even when the response is less personalised.",
  ]
  return <section className="architecture">
    <p className="kicker">Architecture</p>
    <h2>{tutor ? "Inside a voice lesson" : "Recording an interview"}<span className="accent">.</span></h2>
    {tutor && <div className="switches simulation" role="group" aria-label="Request simulation">
      <button aria-pressed={!outage} onClick={() => { setOutage(false); setStep(0) }}>Normal request</button>
      <button aria-pressed={outage} onClick={() => { setOutage(true); setStep(2) }}>Simulate a model outage</button>
    </div>}
    <div className="flow" aria-label="Request steps" role="group">
      {flow.map(([label], i) => {
        const Icon = icons[i]
        return <button key={label} aria-pressed={step === i} data-reached={i < step}
          onClick={() => setStep(i)}><Icon size={22} /><span>0{i + 1}</span> {label}</button>
      })}
    </div>
    <div className="step">
      <p aria-live="polite">{outage ? fallback[step] : flow[step][1]}</p>
      <button className="text-link" onClick={() => setStep((step + 1) % flow.length)}>
        {step === flow.length - 1 ? "Start again" : "Next step"} <ArrowRight size={17} />
      </button>
    </div>
  </section>
}

export default function ProjectDetails({ project }) {
  const [mobile, setMobile] = useState(false)
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return <article className="wrap study">
    <Link to="/#projects" className="text-link"><ArrowLeft size={17} /> All projects</Link>
    <div className="study-head">
      <p className="meta">{project.role} &nbsp; / &nbsp; {project.period}</p>
      <h1>{project.title}<span className="accent">.</span></h1>
      <p className="lead">{project.summary}</p>
      <ul className="tags">{project.tech.map(name => <li key={name}>{name}</li>)}</ul>
    </div>
    {project.live && <div className="study-tools">
      <div className="actions">
        <a className="button primary" href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={17} /></a>
        <a className="button" href={project.github} target="_blank" rel="noreferrer"><FaGithub /> GitHub</a>
      </div>
      <div className="switches" role="group" aria-label="Preview size">
        <button aria-pressed={!mobile} onClick={() => setMobile(false)}><Monitor size={16} /> Desktop</button>
        <button aria-pressed={mobile} onClick={() => setMobile(true)}><Smartphone size={16} /> Mobile</button>
      </div>
    </div>}
    <ProjectVisual project={project} mobile={mobile} expandable />
    <section className="study-copy">
      <h2>The challenge<span className="accent">.</span></h2>
      <p className="lead">{project.challenge}</p>
      {project.decisions.map(([label, copy]) => <div key={label}><h3>{label}</h3><p>{copy}</p></div>)}
    </section>
    {project.flow && <Architecture project={project} />}
    <Link to={"/projects/" + next.id} className="next-project"><span className="meta">Next project</span> {next.title} <ArrowRight /></Link>
  </article>
}
