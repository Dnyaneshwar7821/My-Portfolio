import { useStudio } from "../store"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export default function ProjectCard({ project, index }) {
  const engineer = useStudio(s=>s.mode==="Engineer")
  return <Link href={"/projects/" + project.id} className="project-card" style={{ "--i": index }}>
    <div data-project={project.id}><img src={"/projects/" + project.id + "-art.webp"} alt="" width="766" height="493" /></div>
    <h3>{project.title} <ArrowUpRight size={20} /></h3>
    <p>{engineer ? project.tech.slice(0,3).join(" · ") : project.category}</p>
  </Link>
}
