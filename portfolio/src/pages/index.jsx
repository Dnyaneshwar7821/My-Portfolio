import { ArrowRight } from "lucide-react"
import Link from "next/link"
import Hero from "../components/Hero"
import ProjectCard from "../components/ProjectCard"
import projects from "../data/Projects"

export default function Home() {
  return <>
    <Hero />
    <section className="wrap selected">
      <div className="selection-title">
        <h2>Selected work<sup>04</sup></h2>
        <Link href="/projects" className="text-link">All projects <ArrowRight size={17} /></Link>
      </div>
      <div className="project-grid">
        {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
      </div>
    </section>
    <section className="wrap lab-banner reveal">
      <div><p className="kicker">Engineering Lab</p><h2>What happens after you click <em>Apply?</em></h2>
      <Link href="/lab" className="button primary">Trace a request <ArrowRight size={17}/></Link></div>
      <div className="call-trace" aria-hidden="true">{["01   React", "02   Spring Boot", "03   PostgreSQL"].map(item=><span key={item}>{item}</span>)}</div>
    </section>
    <section className="wrap home-end"><img src="/portrait.webp" alt="" width="80" height="80" />
      <div><h2>More about me</h2><p>Computer engineering graduate and former software developer intern at RSL Solution.</p></div>
      <Link className="text-link" href="/about">My story <ArrowRight size={17}/></Link>
      <Link className="button" href="/contact">Let’s talk <ArrowRight size={17}/></Link>
    </section>
  </>
}
