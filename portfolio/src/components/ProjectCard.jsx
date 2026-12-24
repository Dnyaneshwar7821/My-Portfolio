import { Link } from "react-router-dom"
import { ArrowUpRight, ExternalLink } from "lucide-react"
import { FaGithub } from "react-icons/fa6"
import { ProjectVisual } from "./ProjectVisual"

export default function ProjectCard({ project }) {
  const { id, title, category, summary, github, live } = project
  const featured = id === "speakmate"
  return <article className={"project-card " + (featured ? "feature" : "")}>
    <Link className="cover" aria-label={"Explore " + title} to={"/projects/" + id}>
      <ProjectVisual project={project} />
    </Link>
    <div className="project-body">
      <span className="meta">{featured ? "Featured · RSL Solution" : category}</span>
      <h3>{title}</h3>
      <p>{summary}</p>
      {featured && <ul className="tags">{project.tech.map(tech => <li key={tech}>{tech}</li>)}</ul>}
      <div className="card-bottom">
        <Link className="text-link" to={"/projects/" + id}>Case study <ArrowUpRight size={17} /></Link>
        {github && <div className="project-links">
          <a className="icon-button" href={github} aria-label={title + " on GitHub"} target="_blank" rel="noreferrer"><FaGithub /></a>
          <a className="icon-button" href={live} aria-label={title + " live demo"} target="_blank" rel="noreferrer"><ExternalLink /></a>
        </div>}
      </div>
    </div>
  </article>
}
