import { useState, useRef } from "react"
import Link from "next/link"
import { useRouter } from "next/router"
import { ArrowLeft, ArrowRight, ArrowUpRight, Monitor, Tablet, Smartphone, Mic, ShieldCheck, AudioLines, Volume2, Database, Layers, FileText, ListChecks, CodeXml, PanelsTopLeft } from "lucide-react"
import { FaGithub } from "react-icons/fa6"
import projects from "../../data/Projects"
import { useStudio } from "../../store"
import { ProjectVisual } from "../../components/ProjectVisual"
import { NextPage } from "../../components/Common"
import ProjectDemos from "../../components/ProjectDemos"

function Architecture({ project, step, setStep, outage, setOutage }) {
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
      <p key={step+"-"+outage} aria-live="polite">{outage ? fallback[step] : flow[step][1]}</p>
      <button className="text-link" onClick={() => setStep((step + 1) % flow.length)}>
        {step === flow.length - 1 ? "Start again" : "Next step"} <ArrowRight size={17} />
      </button>
    </div>
    {project.source && <div className="source-links">
      <strong>In the code</strong>
      {project.source.map(([label,file])=><a key={file} className="text-link" target="_blank" rel="noreferrer"
        href={project.github+"/blob/main/"+file}>{label} <ArrowUpRight size={16}/></a>)}
    </div>}
  </section>
}

function Gallery({ project }) {
  const [device, setDevice] = useState("desktop")
  return <section className="gallery" aria-label="App preview" style={{"--case":"case-"+project.id}}>
    <div className="work-header">
      <span className="meta">Preview</span>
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
  const example=useRef(null)
  const [outage,setOutage]=useState(false)
  const [choice,select]=useState(null)
  const initial=Number(router.query.step)-1
  const step=choice ?? (project.flow[initial] ? initial : 0)
  function setView(view, jump=false) {
    const query = {id,view}
    if(view==="developer") query.step=step+1
    router.replace({pathname:router.pathname,query,hash:jump?"example":""},undefined,{shallow:true,scroll:false}).then(()=>{
      if(!jump)return
      example.current?.focus({preventScroll:true})
      example.current?.scrollIntoView({block:"start"})
    })
  }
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
        <p className="ownership">{project.contribution}</p>
        <ul className="tags">{project.tech.map(name => <li key={name}>{name}</li>)}</ul>
        {project.live && <div className="actions">
          <a className="button primary" href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={17} /></a>
          {project.github && <a className="button" href={project.github} target="_blank" rel="noreferrer"><FaGithub /> GitHub</a>}
          <a className="text-link" href="#example">{developer ? "View flow" : "Try example"} <ArrowRight size={16}/></a>
        </div>}
      </div>
      <Gallery project={project}/>
    </div>
    <div id="example" ref={example} tabIndex={-1} className="study-content">
      <div className="walkthrough">
        <div hidden={developer}>
          <ProjectDemos project={project} outage={outage} setOutage={setOutage} select={select}/>
        </div>
        {developer && <Architecture project={project} step={step} setStep={select} outage={outage} setOutage={setOutage}/>}
        <div className="walkthrough-toggle">
          <span>{developer ? "Return to your sample" : "Curious how it works?"}</span>
          <button className="text-link" onClick={()=>setView(developer?"overview":"developer",true)}>
            {developer ? <PanelsTopLeft size={18}/> : <CodeXml size={18}/>}
            {developer ? "Back to the demo" : "See inside"} <ArrowRight size={16}/>
          </button>
        </div>
      </div>
      <section className="study-copy" id="decisions">
        <h2>{developer ? "Engineering decisions" : "The challenge"}<span className="accent">.</span></h2>
        <p className="lead">{project.challenge}</p>
        {project.decisions.map(([label, copy]) =>
          <div key={label} id={label==="Working across the team"?"deployment":undefined}><h3>{label}</h3><p>{copy}</p></div>)}
        <Link className="text-link" href={"/projects/" + id + (developer ? "?view=overview#example" : "?view=developer#example")}
          onNavigate={event=>{event.preventDefault();setView(developer?"overview":"developer",true)}}>
          {developer ? "Try the example" : "Explore the architecture"} <ArrowRight size={18} />
        </Link>
      </section>
    </div>
    {developer && <Link className="lab-link" href="/lab"><CodeXml/> Try a working request in the Engineering Lab <ArrowRight/></Link>}
    <NextPage to={"/projects/" + next.id + (developer ? "?view=developer" : "?view=overview")}>{next.title}</NextPage>
  </article>
}
