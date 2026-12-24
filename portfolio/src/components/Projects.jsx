import { useState } from "react"
import { SectionTitle } from "./Common"
import ProjectCard from "./ProjectCard"
import projects from "../data/Projects"

const filters = ["All", "Full stack", "AI", "Mobile", "Frontend"]

export default function Projects() {
  const [active, setActive] = useState("All")
  const visible = projects.filter(p => active === "All" || p.filters.includes(active))

  return <section className="section projects" id="projects" tabIndex={-1}>
    <div className="wrap">
      <div className="work-header">
        <SectionTitle tag="03 / Portfolio">Selected projects</SectionTitle>
        <div className="switches" role="group" aria-label="Filter projects">
          {filters.map(name => <button key={name} aria-pressed={name === active} onClick={() => setActive(name)}>{name}</button>)}
        </div>
      </div>
      <div className="project-grid" aria-live="polite">
        {visible.map(p => <ProjectCard project={p} key={p.id} />)}
      </div>
    </div>
  </section>
}
