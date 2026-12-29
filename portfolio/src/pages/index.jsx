import { Suspense } from "react"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { getImageProps } from "next/image"
import Hero from "../components/Hero"
import ProjectCard from "../components/ProjectCard"
import projects from "../data/Projects"

export default function Home() {
  return <div className="home">
    <Hero />
    <Suspense fallback={null}>
      <MoreWork />
    </Suspense>
  </div>
}

// Let React hydrate the project links independently from the first screen.
function MoreWork() {
  const { props: portrait } = getImageProps({
    src: "/portrait.webp", alt: "", width: 80, height: 80, loading: "lazy", fetchPriority: "low",
  })
  return <>
    <section className="wrap selected">
      <div className="selection-title">
        <h2>Selected work<sup>04</sup></h2>
        <Link prefetch={false} href="/projects" className="text-link">All projects <ArrowRight size={17} /></Link>
      </div>
      <div className="project-grid">
        {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
      </div>
    </section>
    <section className="wrap lab-banner reveal">
      <div><p className="kicker">Engineering Lab</p><h2>What happens after you click <em>Apply?</em></h2>
      <Link prefetch={false} href="/lab" className="button primary">Trace a request <ArrowRight size={17}/></Link></div>
      <div className="call-trace" aria-hidden="true">{["01   React", "02   Spring Boot", "03   Database"].map(item=><span key={item}>{item}</span>)}</div>
    </section>
    <section className="wrap home-end"><img {...portrait} />
      <div><h2>Behind the work</h2><p>From tracking my own interviews in Pune to helping students practise English on their phones.</p></div>
      <Link prefetch={false} className="text-link" href="/about">My story <ArrowRight size={17}/></Link>
      <Link prefetch={false} className="button" href="/contact">Let’s talk <ArrowRight size={17}/></Link>
    </section>
  </>
}
