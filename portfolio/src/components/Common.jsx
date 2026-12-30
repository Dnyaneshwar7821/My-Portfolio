import { useEffect, useRef } from "react"
import Link from "next/link"
import { ArrowRight, Mail, X } from "lucide-react"
import { FaGithub, FaLinkedin } from "react-icons/fa6"
import { github, person } from "../data/profile"

export function Monogram() {
  return <Link href="/" className="monogram" aria-label="Dnyaneshwar Algule home">
    <svg viewBox="0 0 76 40" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M1 3h16a17 17 0 0 1 0 34H1L7 12h8l-4 18h6a10 10 0 0 0 0-20H1z"/>
      <path d="M27 37 50 3h9l7 34h-8l-1.3-7H44l4.5-7h6.9L53 12 36 37z"/>
      <circle cx="71.5" cy="33" r="4" fill="var(--accent)"/>
    </svg>
  </Link>
}

export function Socials() {
  return <div className="socials">
    <a aria-label="GitHub" href={github} target="_blank" rel="noreferrer"><FaGithub /></a>
    <a aria-label="LinkedIn" href={person.linkedin} target="_blank" rel="noreferrer"><FaLinkedin /></a>
    <a aria-label="Email Dnyaneshwar" href={"mailto:" + person.email}><Mail /></a>
  </div>
}

export function PageHeading({ label, children }) {
  return <div className="page-heading">
    <p className="kicker">{label}</p>
    <h1>{children}<span className="accent">.</span></h1>
  </div>
}

export function NextPage({ to, children }) {
  return <Link className="next-page reveal" href={to}>
    <span className="meta">Up next</span> {children} <ArrowRight />
  </Link>
}

export function Dialog({ title, close, children }) {
  const dialog = useRef(null)
  useEffect(() => {
    const node = dialog.current
    node.showModal()
    return () => node.close()
  }, [])
  return <dialog ref={dialog} aria-label={title} onCancel={close}
    onClick={event => { if (event.target === event.currentTarget) close() }}>
    <div className="dialog-inner">
      <div className="dialog-head"><strong>{title}</strong>
        <button className="icon-button" aria-label="Close" onClick={close}><X /></button>
      </div>
      {children}
    </div>
  </dialog>
}
