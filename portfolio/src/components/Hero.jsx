import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import dynamic from "next/dynamic"
import { ArrowUpRight, ChevronRight, MapPin, Play, Rotate3d, X } from "lucide-react"
import { Socials } from "./Common"
import { useStudio } from "../store"

const Model = dynamic(()=>import("./Model"),{ssr:false})
const layers = [
  ["Interface", "React & React Native", "web"],
  ["Security", "Spring Security & JWT", "backend"],
  ["Backend", "Java & Spring Boot", "backend"],
  ["Intelligence", "Groq & Gemini", "ai"],
  ["Data", "PostgreSQL & MySQL", "data"],
  ["Deployment", "Docker & Vercel", "data"],
]

function Sculpture(){
  const { mode, still } = useStudio()
  const [interactive,setInteractive] = useState(mode==="Explorer")
  const [failed,setFailed] = useState(false)
  const [layer,pick] = useState(0)
  const [expanded,expand] = useState(true)
  const [name, tools, area] = layers[layer]
  const [ready,setReady] = useState(false)
  const show = interactive && !failed
  function enter(value){
    setReady(false)
    if(value && !document.createElement("canvas").getContext("webgl2")) setFailed(true)
    setInteractive(value)
  }
  return <div className={"assembly" + (interactive ? " inspecting" : "")}>
    <div className="blueprint" aria-hidden="true"><i/><i/><i/><i/></div>
    <div className="model-stage">
      {(!show || !ready) && <img className="artifact" alt="Exploded view of six layers of blue glass, circuits and machined metal" src="/assembly.webp" width="1060" height="1060" fetchPriority="high"/>}
      {show && <Model {...{layer,pick,expanded,still}} onReady={()=>setReady(true)} onFailure={()=>setFailed(true)}/>}
      {!interactive && <button className="surface" aria-label="Open the interactive engineering model" onClick={()=>enter(true)}/>}
    </div>
    {interactive ? <>
      <button className="close-model icon-button" aria-label="Close model" onClick={()=>enter(false)}><X/></button>
      <div className="layer-index" aria-label="Model layers" role="group">
        {layers.map(([title],i)=><button key={title} title={title} aria-label={title} aria-pressed={layer===i} onClick={()=>pick(i)}>0{i+1}</button>)}
      </div>
      <div className="model-caption">
        <Link href={"/skills?area="+area}><span>{name}<small>{tools}</small></span><ChevronRight size={18}/></Link>
        {!failed && <button onClick={()=>expand(!expanded)}>{expanded?"Assemble":"Separate"}</button>}
        {failed && <small>Static view</small>}
      </div>
      <span className="rotor">{failed?"Select a layer":ready?"Drag to rotate":"Loading 3D…"}</span>
    </> : <>
      <span className="figure-id">FIG 01<span/>FULL STACK</span>
      <button className="model-button" onClick={()=>enter(true)}><Rotate3d size={18}/> Explore in 3D</button>
    </>}
  </div>
}

export default function Hero(){
  const {open,mode,still} = useStudio()
  const intro = useRef(null)
  useEffect(()=>{
    if(still)return
    let active=true, ctx
    import("gsap").then(({gsap})=>{
      if(active)ctx=gsap.context(()=>{
        gsap.from(".name-line",{ y:22, opacity:.55, stagger:.095, duration:.78, ease:"power3.out" })
        gsap.from(".blueprint i",{scale:0,rotation:90,stagger:.08,duration:.7})
      },intro)
    })
    return ()=>{active=false;ctx?.revert()}
  },[still])
  const technical = mode==="Engineer"
  return <section ref={intro} className="wrap intro">
    <div className="identity">
      <Link className="availability" href="/contact"><i/>Available for work</Link>
      <h1><span className="name-line">Dnyaneshwar</span>{" "}<em className="name-line">Algule.</em></h1>
      <p className="role">Java Full Stack Developer</p>
      <p className="summary">{technical?"I design Spring Boot APIs, model relational data and connect web and mobile clients to AI services.":"I build web and mobile apps with Java, Spring Boot and React, from job trackers to AI speaking tutors."}</p>
      <div className="actions">
        <Link href={technical?"/lab":"/projects"} className="button primary">{technical?"Engineering Lab":"View projects"} <ArrowUpRight size={18}/></Link>
        <button className="button" onClick={()=>open("tour")}><Play size={15} fill="currentColor"/> Take a tour</button>
      </div>
      <div className="connections"><Socials/><span><MapPin size={16}/> Pune, India</span></div>
    </div>
    <Sculpture key={mode}/>
  </section>
}
