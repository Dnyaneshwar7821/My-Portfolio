import { useRef, useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import { NextPage, PageHeading } from "./Common"
import ProjectCard from "./ProjectCard"
import projects from "../data/Projects"

const filters = ["All", "Full stack", "AI", "Mobile", "Frontend"]

function Showcase({ projects }) {
  const [index, setIndex] = useState(0)
  const start = useRef(null)
  const project = projects[index]
  const step = delta => setIndex(i => (i + delta + projects.length) % projects.length)
  function swipe(event) {
    if (!start.current) return
    const dx = event.changedTouches[0].clientX - start.current.clientX
    const dy = event.changedTouches[0].clientY - start.current.clientY
    if (Math.abs(dx) > Math.max(60, Math.abs(dy))) step(dx < 0 ? 1 : -1)
    start.current = null
  }
  return <section className="showcase" aria-roledescription="carousel" aria-label="Project showcase"
    onKeyDown={e => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault()
        step(e.key === "ArrowRight" ? 1 : -1)
      }
    }}>
    <div onTouchStart={e => { start.current = e.touches.length === 1 ? e.touches[0] : null }}
      onTouchEnd={swipe} onTouchCancel={() => { start.current = null }} aria-live="polite">
      <div className="spotlight" data-project={project.id} key={project.id}>
        <img width="1440" height="950" alt={project.title + " homepage"} src={"/projects/" + project.id + ".webp"} />
        <div>
          <p className="kicker">{project.category}</p>
          <h2>{project.title}</h2>
          <p>{project.summary}</p>
          <Link className="button primary" href={"/projects/" + project.id}>Explore project <ArrowUpRight size={18} /></Link>
        </div>
      </div>
    </div>
    {projects.length>1 && <div className="slides">
      <button className="icon-button" onClick={() => step(-1)} aria-label="Previous project"><ArrowLeft /></button>
      {projects.map((item, i) => <button className="slide-choice" key={item.id} onClick={() => setIndex(i)} aria-pressed={index === i} aria-label={"Show " + item.title}>
        <img width="76" height="49" alt="" src={"/projects/" + item.id + "-art.webp"} />
        <span>{item.title}</span>
      </button>)}
      <button className="icon-button" onClick={() => step(1)} aria-label="Next project"><ArrowRight /></button>
    </div>}
  </section>
}

export default function Projects() {
  const [active, setActive] = useState("All")
  const visible = projects.filter(p => active === "All" || p.filters.includes(active))

  return <div className="wrap subpage projects">
    <PageHeading label="Portfolio">Projects</PageHeading>
    <div className="switches filters" role="group" aria-label="Filter projects">
      {filters.map(name => <button key={name} aria-pressed={name === active} onClick={()=>setActive(name)}>{name}</button>)}
    </div>
    <Showcase projects={visible} key={active}/>
    <section>
      <div className="work-header">
        <h2>{active==="All" ? "All projects" : active + " projects"}<sup>{visible.length}</sup></h2>

      </div>
      <div className="project-grid" aria-live="polite" key={active}>
        {visible.map((p, i) => <ProjectCard project={p} key={p.id} index={i} compact />)}
      </div>
    </section>
    <NextPage to="/about">About me</NextPage>
  </div>
}
