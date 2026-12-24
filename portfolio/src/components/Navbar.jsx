import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { ArrowUpRight, Download, Menu, Moon, Search, Sun } from "lucide-react"
import { Dialog, Monogram } from "./Common"
import { person, sections } from "../data/profile"
import projects from "../data/Projects"

function Commands({ close, toggleTheme }) {
  const [query, setQuery] = useState("")
  const [index, setIndex] = useState(0)
  const field = useRef(null)
  const navigate = useNavigate()
  const commands = [
    ...sections.map(name => [name, () => navigate("/#" + name.toLowerCase())]),
    ...projects.map(p => [p.title + " case study", () => navigate("/projects/" + p.id)]),
    ["View résumé", () => window.open(person.resume, "_blank", "noopener")],
    ["Switch theme", toggleTheme],
  ].filter(([name]) => name.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().includes(query.trim().toLowerCase()))
  useEffect(() => { field.current.focus() }, [])
  const run = action => { close(); action() }
  function handleKey(event) {
    if (!commands.length) return
    if (event.key === "Enter") run(commands[index][1])
    if (["ArrowDown", "ArrowUp"].includes(event.key)) {
      event.preventDefault()
      const next = (index + (event.key === "ArrowDown" ? 1 : -1) + commands.length) % commands.length
      setIndex(next)
      document.getElementById("command-" + next)?.scrollIntoView({ block: "nearest" })
    }
  }

  return <Dialog title="Quick navigation" close={close}>
    <label className="command-input"><Search size={20} />
      <input ref={field} type="search" value={query} placeholder="Find a section or project…"
        aria-label="Search commands" onChange={e => { setIndex(0); setQuery(e.target.value) }}
        onKeyDown={handleKey} />
    </label>
    <div className="commands">
      {commands.map(([name, action], i) =>
        <button key={name} id={"command-" + i} data-picked={i === index} onClick={() => run(action)}>
          {name}<ArrowUpRight size={16} />
        </button>)}
      {!commands.length && <p>No matching sections or projects.</p>}
    </div>
  </Dialog>
}

export default function Navbar() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || "dark")
  const [menu, setMenu] = useState(null)
  const [active, setActive] = useState("Home")
  const { pathname } = useLocation()
  const bar = useRef(null)

  function toggleTheme() {
    const value = theme === "dark" ? "light" : "dark"
    document.documentElement.dataset.theme = value
    setTheme(value)
    try { localStorage.setItem("theme", value) } catch { /* Storage is optional. */ }
  }

  useLayoutEffect(() => {
    const elements = sections.map(label => [label, document.getElementById(label.toLowerCase())])
    function update() {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const current = elements.filter(([, el]) => el && el.getBoundingClientRect().top <= window.innerHeight * .33)
      setActive(window.scrollY >= max - 2 ? "Contact" : current.at(-1)?.[0] || "Home")
      bar.current.style.transform = "scaleX(" + (max > 0 ? window.scrollY / max : 0) + ")"
    }
    function shortcut(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setMenu(prev => prev === "search" ? null : "search")
      }
    }
    function openCommands() { setMenu("search") }
    update()
    window.addEventListener("open-commands", openCommands)
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    window.addEventListener("keydown", shortcut)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
      window.removeEventListener("keydown", shortcut)
      window.removeEventListener("open-commands", openCommands)
    }
  }, [pathname])

  const close = () => setMenu(null)
  const links = sections.map(name =>
    <Link key={name} to={"/#" + name.toLowerCase()} onClick={close}
      aria-current={(pathname === "/" ? active : "Projects") === name ? "location" : undefined}>
      {name}
    </Link>
  )
  return <header className="masthead">
    <div className="wrap nav-inner">
      <Monogram />
      <nav aria-label="Main" className="desktop-nav">{links}</nav>
      <div className="nav-actions">
        <button className="icon-button theme" onClick={toggleTheme} aria-label={"Switch to " + (theme === "dark" ? "light" : "dark") + " theme"}>
          {theme === "dark" ? <Sun /> : <Moon />}
        </button>
        <a className="button resume" href={person.resume} download={person.download}>Resume <Download size={17} /></a>
        <button className="icon-button hamburger" aria-label="Open navigation" onClick={() => setMenu("nav")}><Menu /></button>
      </div>
    </div>
    <div className="progress" ref={bar} />
    {menu === "nav" && <Dialog title="Navigation" close={close}>
      <nav className="mobile-nav" aria-label="Mobile">{links}
        <button onClick={() => setMenu("search")}><Search size={17} /> Quick navigation</button>
      </nav>
    </Dialog>}
    {menu === "search" && <Commands toggleTheme={toggleTheme} close={close} />}
  </header>
}
