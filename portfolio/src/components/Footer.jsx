import { ArrowUp } from "lucide-react"
import { Link } from "react-router-dom"
import { Monogram } from "./Common"
import { person } from "../data/profile"

export default function Footer() {
  return <footer>
    <div className="wrap foot">
      <Monogram />
      <small>© {new Date().getFullYear()} {person.name}</small>
      <button className="shortcut" onClick={() => window.dispatchEvent(new CustomEvent("open-commands"))}>Quick navigation <kbd>Ctrl K</kbd></button>
      <Link className="icon-button" to="/#home" aria-label="Back to home"><ArrowUp /></Link>
    </div>
  </footer>
}
