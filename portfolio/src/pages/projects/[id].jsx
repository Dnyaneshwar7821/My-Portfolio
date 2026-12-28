import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/router"
import { ArrowLeft, ArrowRight, ArrowUpRight, Monitor, Tablet, Smartphone, Mic, ShieldCheck, AudioLines, Volume2, Database, Layers, FileText, ListChecks, CodeXml, PanelsTopLeft } from "lucide-react"
import { FaGithub } from "react-icons/fa6"
import projects from "../../data/Projects"
import { useStudio } from "../../store"
import { ProjectVisual } from "../../components/ProjectVisual"
import { NextPage } from "../../components/Common"
import ProjectDemos from "../../components/ProjectDemos"

function Architecture({ project }) {
  const [step, setStep] = useState(0)
  const [outage, setOutage] = useState(false)
  const tutor = project.id === "speakmate"
  const icons = tutor ? [Mic, ShieldCheck, AudioLines, Volume2] : {
    hireorbit: [Monitor, ShieldCheck, Layers, Database],
    attendify: [Monitor, ShieldCheck, Database, FileText],
    sprintboard: [ListChecks, Layers, Database, Monitor],
  }[project.id]
  const flow = project.flow
  const fallback = [
    "Speech recognition captures the learner’s question as usual.",
    "The same JWT and school checks still apply before the request reaches the tutor.",
    "The primary model is unavailable. The tutor tries another model. If that fails too, it selects a rule-based response.",
    "The app can still play the reply aloud. The learner keeps practising, even when the response is less personalised.",
  ]
  return <section className="architecture">
    <p className="kicker">Architecture</p>
    <h2>{{
      speakmate: "Inside a voice lesson", hireorbit: "Recording an interview",
      attendify: "From roll call to report", sprintboard: "Moving a task",
    }[project.id]}<span className="accent">.</span></h2>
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
      <p key={step} aria-live="polite">{outage ? fallback[step] : flow[step][1]}</p>
      <button className="text-link" onClick={() => setStep((step + 1) % flow.length)}>
        {step === flow.length - 1 ? "Start again" : "Next step"} <ArrowRight size={17} />
      </button>
    </div>
  </section>
}

function Gallery({ project }) {
  const [device, setDevice] = useState("desktop")
  return <section className="gallery reveal">
    <div className="work-header">
      <h2>App preview</h2>
      <div className="switches" role="group" aria-label="Preview size">
        {[[Monitor,"Desktop"],[Tablet,"Tablet"],[Smartphone,"Mobile"]].map(([Icon,title])=>
          <button key={title} aria-pressed={device===title.toLowerCase()} onClick={()=>setDevice(title.toLowerCase())}><Icon size={16} /> {title}</button>)}
      </div>
    </div>
    <ProjectVisual key={device} project={project} device={device} />
  </section>
}

export function getStaticPaths() {
  return { paths: projects.map(({id})=>({params:{id}})), fallback: false }
}
export function getStaticProps({params}) {
  return { props:{id:params.id} }
}
export default function ProjectDetails({id}) {
  const project = projects.find(p=>p.id===id)
  const router = useRouter()
  const mode = useStudio(s=>s.mode)
  const developer = (router.query.view || (mode==="Engineer"?"developer":"overview")) === "developer"
  const setView = view => router.replace("/projects/" + id + "?view=" + view, undefined, {shallow:true,scroll:false})
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return <article className="wrap study" data-project={project.id}>
    <div className="study-tools">
      <Link href="/projects" className="text-link"><ArrowLeft size={17} /> All projects</Link>
      <div className="switches" role="group" aria-label="Project view">
        <button aria-pressed={!developer} onClick={() => setView("overview")}><PanelsTopLeft size={16} /> Overview</button>
        <button aria-pressed={developer} onClick={() => setView("developer")}><CodeXml size={16} /> Developer</button>
      </div>
    </div>
    <div className="study-head">
      <div>
        <p className="meta">{project.role} · {project.period}</p>
        <h1>{project.title}<span className="accent">.</span></h1>
        <p>{project.summary}</p>
        <ul className="tags">{project.tech.map(name => <li key={name}>{name}</li>)}</ul>
        {project.live && <div className="actions">
          <a className="button primary" href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={17} /></a>
          {project.github && <a className="button" href={project.github} target="_blank" rel="noreferrer"><FaGithub /> GitHub</a>}
          <a className="text-link" href="#example">{developer ? "View flow" : "Try example"} <ArrowRight size={16}/></a>
        </div>}
      </div>
      <img src={"/projects/" + project.id + "-art.webp"} alt="" width="766" height="493" />
    </div>
    <div id="example" key={String(developer)} className="study-content">
      {developer ? <Architecture project={project} /> : <ProjectDemos project={project} />}
      {!developer && project.live && <Gallery project={project} />}
      <section className="study-copy">
        <h2>{developer ? "Engineering decisions" : "The challenge"}<span className="accent">.</span></h2>
        <p className="lead">{project.challenge}</p>
        {project.decisions.slice(0, developer ? undefined : 2).map(([label, copy]) =>
          <div key={label}><h3>{label}</h3><p>{copy}</p></div>)}
        <Link className="text-link" href={"/projects/" + id + (developer ? "?view=overview" : "?view=developer")}
          onClick={() => window.scrollTo({ top: 0 })}>
          {developer ? "Try the example" : "Explore the architecture"} <ArrowRight size={18} />
        </Link>
      </section>
    </div>
    {developer && <Link className="lab-link" href="/lab"><CodeXml/> Try a working request in the Engineering Lab <ArrowRight/></Link>}
    <NextPage to={"/projects/" + next.id + (developer ? "?view=developer" : "?view=overview")}>{next.title}</NextPage>
  </article>
}
