import { useStudio } from "../store"
import { useRouter } from "next/router"
import { getImageProps } from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export default function ProjectCard({ project, index, compact }) {
  const engineer = useStudio(s=>s.mode==="Engineer")
  const router = useRouter()
  const path = "/projects/" + project.id
  // The covers never change after load. Use native lazy decoding with Next’s responsive URLs.
  const { props: cover } = getImageProps({
    src: "/projects/" + project.id + "-art.webp",
    width: 766, height: 493, alt: "",
    sizes: compact ? "90px" : "(max-width: 950px) 44vw, (max-width: 1440px) 21vw, 310px",
    loading: "lazy", fetchPriority: "low",
  })
  function open(event) {
    if (!document.startViewTransition || useStudio.getState().still) return
    event.preventDefault()
    document.startViewTransition(async () => {
      await router.push(path)
    })
  }
  return <Link prefetch={false} href={path} onNavigate={open} className={"project-card" + (compact ? " compact" : "")}
    style={{ "--i": index, "--case": "case-"+project.id }}>
    <div data-project={project.id}>
      <img {...cover} />
      <span>{project.action} <ArrowUpRight size={16}/></span>
    </div>
    <h3>{project.title} <ArrowUpRight size={20} /></h3>
    <p>{engineer ? project.tech.slice(0,3).join(" · ") : compact ? project.contribution : project.category}</p>
  </Link>
}
