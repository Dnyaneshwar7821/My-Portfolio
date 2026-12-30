import { ArrowUp, Pause, Play } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/router"
import { Monogram } from "./Common"
import { useStudio } from "../store"
import { person } from "../data/profile"

export default function Footer() {
  const still = useStudio(s => s.still)
  const toggleMotion = useStudio(s => s.toggleMotion)
  const {pathname}=useRouter()
  return <footer>
    {!["/","/resume","/contact","/certifications"].includes(pathname) && <div className="wrap footer-cta">
      <span>Have a project in mind?</span><Link href="/contact">Let’s talk ↗</Link>
    </div>}
    <div className="wrap foot">
      <Monogram />
      <small>© {new Date().getFullYear()} {person.name}</small>
      <button className="motion-control" onClick={toggleMotion} aria-pressed={still}
        aria-label={still ? "Reduce motion · Motion off" : "Reduce motion · Motion on"} title={still ? "Enable animations" : "Reduce motion"}>
        {still ? <Play size={15} /> : <Pause size={15} />}<span>{still ? "Motion off" : "Motion on"}</span>
      </button>
      <button className="shortcut" onClick={() => window.dispatchEvent(new CustomEvent("open-commands"))}>Quick navigation <kbd>Ctrl K</kbd></button>
      <button className="icon-button" onClick={() => {
        window.scrollTo({ top: 0 })
        document.getElementById("main").focus({ preventScroll: true })
      }} aria-label="Back to top"><ArrowUp /></button>
    </div>
  </footer>
}
