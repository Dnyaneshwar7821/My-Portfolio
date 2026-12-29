import { useCallback, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import dynamic from "next/dynamic"
import { ArrowUpRight, ChevronRight, MapPin, Play, Rotate3d, X } from "lucide-react"
import { Socials } from "./Common"
import { useStudio } from "../store"

const Model = dynamic(()=>import("./Model"),{ssr:false})
const layers = [
  ["Frontend", "SprintBoard · Task views", "/projects/sprintboard?view=developer&step=4#example"],
  ["Mobile", "SpeakMate · Voice lessons", "/projects/speakmate?view=overview#example"],
  ["Backend", "Spring Boot · API design", "/skills?area=backend"],
  ["Security", "HireOrbit · Ownership checks", "/projects/hireorbit?view=developer&step=3#example"],
  ["Data", "Attendify · Attendance history", "/projects/attendify?view=developer&step=4#example"],
  ["Deployment", "SpeakMate · Delivery tools", "/projects/speakmate?view=developer#deployment"],
]

function Sculpture(){
  const mode = useStudio(s=>s.mode)
  const [interactive,setInteractive] = useState(mode==="Explorer")
  const still = useStudio(s=>interactive && s.still)
  const [failed,setFailed] = useState(false)
  const [layer,pick] = useState(0)
  const [expanded,expand] = useState(true)
  const [name, tools, path] = layers[layer]
  const [ready,setReady] = useState(false)
  const onReady=useCallback(()=>setReady(true),[])
  const onFailure=useCallback(()=>setFailed(true),[])
  const show = interactive && !failed
  function enter(value){
    setReady(false)
    if(value && !document.createElement("canvas").getContext("webgl2")) setFailed(true)
    setInteractive(value)
  }
  return <div className={"assembly" + (interactive ? " inspecting" : "")}>
    <div className="blueprint" aria-hidden="true"><i/><i/><i/><i/></div>
    <div className="model-stage">
      {(!show || !ready) && <Image
        className="artifact" src="/assembly.webp" width={1060} height={1060}
        sizes="(max-width: 760px) clamp(208px, 56vw, 270px), (max-width: 1440px) 37vw, 540px"
        alt="Exploded view of six layers of blue glass, circuits and machined metal"
        preload quality={68} fetchPriority="high"
      />}
      {show && <Model {...{layer,pick,expanded,still}} onReady={onReady} onFailure={onFailure}/>}
      {!interactive && <button className="surface" aria-label="Open the interactive engineering model" onClick={()=>enter(true)}/>}
    </div>
    {interactive ? <>
      <button className="close-model icon-button" aria-label="Close model" onClick={()=>enter(false)}><X/></button>
      <div className="layer-index" aria-label="Model layers" role="group">
        {layers.map(([title],i)=><button key={title} title={title} aria-label={title} aria-pressed={layer===i} onClick={()=>pick(i)}><span>0{i+1}</span>{title}</button>)}
      </div>
      <div className="model-caption">
        <Link prefetch={false} href={path}><span>{name}<small>{tools}</small></span><ChevronRight size={18}/></Link>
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
  const open = useStudio(s=>s.open)
  const mode = useStudio(s=>s.mode)
  const technical = mode==="Engineer"
  return <section className="wrap intro">
    <div className="identity">
      <div className="intro-byline">
        <Link prefetch={false} href="/about" aria-label="About Dnyaneshwar"><Image src="/portrait.webp" alt="" width={46} height={46} loading="eager" fetchPriority="low"/></Link>
        <Link prefetch={false} className="availability" href="/contact"><i/>Available for work <ArrowUpRight size={14}/></Link>
      </div>
      <h1><span className="name-line">Dnyaneshwar</span>{" "}<em className="name-line">Algule.</em></h1>
      <p className="role">Java Full Stack Developer</p>
      <p className="summary">{technical?"I design Spring Boot APIs, model relational data and connect web and mobile clients to AI services.":"I built SpeakMate AI’s web and mobile lessons and Spring Boot APIs at RSL Solution."}</p>
      <div className="actions">
        <Link prefetch={false} href={technical?"/lab":"/projects"} className="button primary">{technical?"Engineering Lab":"View projects"} <ArrowUpRight size={18}/></Link>
        <button className="button" onClick={()=>open("tour")}><Play size={15} fill="currentColor"/> Take a tour</button>
      </div>
      <div className="connections"><Socials/><span><MapPin size={16}/> Pune, India</span><Link prefetch={false} href="/contact" className="text-link">Contact <ArrowUpRight size={15}/></Link></div>
    </div>
    <Sculpture key={mode}/>
  </section>
}
