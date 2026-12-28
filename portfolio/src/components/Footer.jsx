import { ArrowUp, Pause, Play } from "lucide-react"
import { Monogram } from "./Common"
import { person } from "../data/profile"

export default function Footer({ toggleMotion, still }) {
  return <footer>
    <div className="wrap foot">
      <Monogram />
      <small>© {new Date().getFullYear()} {person.name}</small>
      <button className="motion-control" onClick={toggleMotion} aria-pressed={still}
        aria-label="Reduce motion" title={still ? "Enable animations" : "Reduce motion"}>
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
