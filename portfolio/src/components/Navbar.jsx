import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/router"
import dynamic from "next/dynamic"
import { ArrowUpRight, Menu, Moon, Sun, Search, ChevronDown, Sparkles, BriefcaseBusiness, Code2, Orbit, Check, Play, Download, Mail } from "lucide-react"
import { motion } from "motion/react"
import { Dialog, Monogram } from "./Common"
import { person, pages } from "../data/profile"
import projects from "../data/Projects"
import { modes, useStudio } from "../store"
const Assistant = dynamic(() => import("./Assistant"), { ssr:false })

function Commands({ close, toggleTheme, toggleMotion, still }) {
  const [query, setQuery] = useState("")
  const [index, setIndex] = useState(0)
  const field = useRef(null)
  const router = useRouter()
  const navigate = path => router.push(path)
  const commands = [
    ...pages.map(page => [page.name, () => navigate(page.path)]),
    ...projects.map(p => [p.title + " case study", () => navigate("/projects/" + p.id)]),
    ["Ask DA", () => useStudio.getState().open("ask")],
    ["Guided tour", () => useStudio.getState().open("tour")],
    ["View résumé PDF", () => window.open(person.resume, "_blank", "noopener")],
    ["Switch theme", toggleTheme],
    [still ? "Enable animations" : "Reduce motion", toggleMotion],
  ].filter(([name]) => name.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().includes(query.trim().toLowerCase()))
  useEffect(() => { field.current.focus() }, [])
  const run = action => { close(); action() }
  function handleKey(event) {
    if (!commands.length) return
    if (event.key === "Enter") run(commands[index][1])
    if (["ArrowDown", "ArrowUp"].includes(event.key)) {
      event.preventDefault()
      const next = (index + (event.key === "ArrowDown" ? 1 : -1) + commands.length) % commands.length
      setIndex(next)
      document.getElementById("command-" + next)?.scrollIntoView({ block: "nearest" })
    }
  }

  return <Dialog title="Quick navigation" close={close}>
    <label className="command-input"><Search size={20} />
      <input ref={field} type="search" value={query} placeholder="Find a page or project…"
        aria-label="Search commands" onChange={e => { setIndex(0); setQuery(e.target.value) }}
        onKeyDown={handleKey} />
    </label>
    <div className="commands">
      {commands.map(([name, action], i) =>
        <button key={name} id={"command-" + i} data-picked={i === index} onClick={() => run(action)}>
          {name}<ArrowUpRight size={16} />
        </button>)}
      {!commands.length && <p>No matching pages or projects.</p>}
    </div>
  </Dialog>
}


const tours = [
  ["Meet Dnyaneshwar", "I’m a Java full stack developer in Pune. I build Spring Boot services and the web and mobile interfaces that use them.", "/about", "About me"],
  ["A conversation in two clients", "At RSL Solution I built learner experiences for SpeakMate AI on the web and on mobile. Try the sample English lesson.", "/projects/speakmate", "Try the lesson"],
  ["From interview to dashboard", "In HireOrbit I built more than 15 endpoints for applications and interviews. Explore how a new round changes the dashboard.", "/projects/hireorbit?view=developer", "Explore the architecture"],
  ["Follow a request", "In my Engineering Lab, send a sample application through a Java service and see the database record and response.", "/lab", "Open the lab"],
  ["Get in touch", "See my complete résumé or reach me at " + person.email, "/resume", "View résumé"],
]

function Tour({ close, still }) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(!still)
  const [title, body, path, action] = tours[index]
  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => {
      if (index < tours.length - 1) setIndex(index+1)
      else setPlaying(false)
    },12000)
    return () => clearTimeout(timer)
  },[index,playing])
  return <Dialog title="60-second tour" close={close}>
    <div className="tour" aria-live="polite">
      <div key={index}>
        <img src={["/assembly.webp","/projects/speakmate.webp","/projects/hireorbit.webp","/assembly.webp","/portrait.webp"][index]} alt="" />
        <p className="kicker">0{index+1} / 05</p>
        <h2>{title}</h2><p>{body}</p>
        <Link href={path} onClick={close} className="text-link">{action} <ArrowUpRight size={16}/></Link>
      </div>
      <div className="tour-buttons">
        <button disabled={index===0} onClick={()=>setIndex(index-1)}>Previous</button>
        <button onClick={()=>setPlaying(!playing)}>{playing?"Pause":"Play"}</button>
        {index<4?<button onClick={()=>setIndex(index+1)}>Next</button>:<button onClick={close}>Finish</button>}
      </div>
    </div>
  </Dialog>
}

const descriptions = [
  "Browse my work and résumé at a glance.",
  "See technical decisions, APIs and architecture first.",
  "Start with the interactive model and visual walkthroughs.",
]
const symbols = [BriefcaseBusiness,Code2,Orbit]
export default function Navbar() {
  const {mode, panel, dark, still, toggleTheme, toggleMotion, choose, open} = useStudio()
  const { pathname } = useRouter()
  const close = () => open(null)
  const bar = useRef(null)
  useEffect(()=>{
    const onKey = e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase()==="k") {
        e.preventDefault()
        open(useStudio.getState().panel === "search" ? null : "search")
      }
    }
    const search = () => open("search")
    function update(){
      const height = document.documentElement.scrollHeight - innerHeight
      bar.current.style.transform = "scaleX(" + (height>0 ? Math.max(0,scrollY/height) : 0) + ")"
    }
    const resize = new ResizeObserver(update)
    resize.observe(document.body)
    addEventListener("keydown",onKey)
    addEventListener("open-commands",search)
    addEventListener("scroll",update,{passive:true})
    return ()=>{
      resize.disconnect()
      removeEventListener("keydown",onKey)
      removeEventListener("open-commands",search)
      removeEventListener("scroll",update)
    }
  },[open])
  const active = pathname.startsWith("/projects/") ? "/projects" : pathname
  function navlink({name,path},i) {
    return <Link href={path} key={path} aria-current={active===path?"page":undefined} onClick={close} style={{"--i":i}}>
      {name}{active===path && <motion.span layoutId="current" className="current" transition={{duration:still?0:.35}}/>}
    </Link>
  }
  const ModeIcon = symbols[modes.indexOf(mode)]
  return <>
    <header className="masthead">
      <div className="wrap nav-inner">
        <Monogram/>
        <nav aria-label="Main" className="desktop-nav">
          {[...pages.slice(0,5),pages.find(page=>page.path==="/lab")].map(navlink)}
          <button onClick={()=>open("menu")}>More <ChevronDown size={15}/></button>
        </nav>
        <div className="nav-actions">
          <button className="mode-btn" aria-label={"Viewing mode, " + mode} onClick={()=>open("modes")}><ModeIcon size={16}/><span>{mode}</span><ChevronDown size={14}/></button>
          <button className="icon-button theme" onClick={toggleTheme} aria-label={"Switch to " + (dark?"light":"dark") + " theme"}>{dark?<Sun/>:<Moon/>}</button>
          <Link href="/resume" className="button resume">Résumé <ArrowUpRight size={17}/></Link>
          <button className="icon-button hamburger" onClick={()=>open("menu")} aria-label="Open navigation"><Menu/></button>
        </div>
      </div>
      <div className="progress" ref={bar}/>
    </header>
    <button className="ask-button" aria-label="Ask DA" onClick={()=>open("ask")}><Sparkles size={17}/><span>Ask DA</span></button>
    {panel==="menu" && <Dialog title="Navigation" close={close}>
      <nav className="mobile-nav" aria-label="Menu">
        {pages.map(navlink)}
        <button onClick={()=>open("tour")}><Play size={16}/> Take a tour</button>
        <button onClick={()=>open("search")}><Search size={16}/> Quick navigation</button>
        <button onClick={()=>open("modes")}><ModeIcon size={16}/> {mode} mode</button>
        <button onClick={toggleMotion}>{still?"Enable animations":"Reduce motion"}</button>
      </nav>
      <div className="menu-end">
        <a href={person.resume} download={person.download}><Download size={16}/> Download CV</a>
        <Link href="/contact" onClick={close}><Mail size={16}/> Contact</Link>
      </div>
    </Dialog>}
    {panel==="modes" && <Dialog title="Choose a viewing mode" close={close}>
      {modes.map((name,i)=>{
        const Icon = symbols[i]
        return <button key={name} className="mode-choice" onClick={()=>choose(name)} aria-pressed={name===mode}>
          <Icon/><span>{name}<small>{descriptions[i]}</small></span>{name===mode && <Check size={18}/>}
        </button>
      })}
    </Dialog>}
    {panel==="tour" && <Tour close={close} still={still}/>}
    {panel==="search" && <Commands {...{close,toggleTheme,toggleMotion,still}}/>}
    {panel==="ask" && <Assistant close={close}/>}
  </>
}
