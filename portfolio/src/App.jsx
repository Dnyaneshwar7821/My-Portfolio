import { useLayoutEffect } from "react"
import { Link, Route, Routes, useLocation } from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import ProjectDetails from "./pages/ProjectDetails"
import projects from "./data/Projects"
import { person } from "./data/profile"

function MissingPage() {
  return <section className="wrap missing">
    <span className="kicker">404</span>
    <h1>Page not found.</h1>
    <Link className="button primary" to="/">Back to the portfolio</Link>
  </section>
}

export default function App() {
  const { pathname, hash, key } = useLocation()
  const project = projects.find(p => pathname === "/projects/" + p.id)

  useLayoutEffect(() => {
    document.title = project ? project.title + " — " + person.name :
      pathname === "/" ? person.name + " | " + person.role + " in Pune" : "Page not found"
    const target = document.getElementById(hash.slice(1))
    if (target) {
      target.scrollIntoView()
      target.focus({ preventScroll: true })
    } else {
      window.scrollTo({ top: 0, behavior: "instant" })
      document.getElementById("main").focus({ preventScroll: true })
    }
  }, [key, pathname, hash, project])

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navbar />
    <main id="main" tabIndex={-1}>
      <Routes>
        <Route path="/" element={<Home />} />
        {project && <Route path="/projects/:id" element={<ProjectDetails key={project.id} project={project} />} />}
        <Route path="*" element={<MissingPage />} />
      </Routes>
    </main>
    <Footer />
  </>
}
