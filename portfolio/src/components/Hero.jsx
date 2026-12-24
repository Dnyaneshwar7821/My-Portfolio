import { ArrowDownRight, Mail, MapPin } from "lucide-react"
import { FaJava } from "react-icons/fa6"
import { SiReact, SiSpringboot, SiDocker, SiPostgresql, SiTypescript, SiSpring } from "react-icons/si"
import portrait from "../assets/black-suit.webp"
import { person } from "../data/profile"
import { Socials } from "./Common"

const stack = [
  [FaJava, "Java"], [SiSpringboot, "Spring Boot"], [SiReact, "React"],
  [SiTypescript, "TypeScript"], [SiPostgresql, "PostgreSQL"], [SiDocker, "Docker"],
]

function Portrait() {
  return <div className="portrait">
    <div className="portrait-art">
      <img src={portrait} width="984" height="1599" fetchPriority="high" alt={person.name} />
    </div>
    <div aria-hidden="true">
      <div className="orbit orbit-a" />
      <div className="orbit orbit-b" />
      <i className="float-tile java"><FaJava /></i>
      <i className="float-tile react"><SiReact /></i>
      <i className="float-tile spring"><SiSpring /></i>
      <span className="cross c-one">+</span><span className="cross c-two">+</span>
      <span className="cross c-three">+</span>
    </div>
  </div>
}

export default function Hero() {
  function lightGrid(event) {
    if (event.pointerType !== "mouse") return
    const hero = event.currentTarget
    const bounds = hero.getBoundingClientRect()
    hero.style.setProperty("--x", event.clientX - bounds.left + "px")
    hero.style.setProperty("--y", event.clientY - bounds.top + "px")
  }

  return <>
    <section className="hero" id="home" tabIndex={-1} aria-labelledby="intro" onPointerMove={lightGrid}>
      <div className="grid-light" aria-hidden="true" />
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <div className="availability"><i />Available for work</div>
          <h1 id="intro">Dnyaneshwar<br />Algule<span className="accent">.</span></h1>
          <p className="role">{person.role}</p>
          <p className="intro">I build web and mobile apps with Java, Spring Boot and React, from job trackers to AI voice tutors.</p>
          <div className="actions">
            <a className="button primary" href="#projects">View projects <ArrowDownRight size={19} /></a>
            <a className="button" href="#contact"><Mail size={18} /> Let’s talk</a>
          </div>
          <div className="social-line"><Socials /><span className="location"><MapPin size={16} /> {person.location}</span></div>
        </div>
        <Portrait />
      </div>
    </section>
    <div className="stack-band">
      <ul className="wrap stack-list" aria-label="Core technologies">
        {stack.map(([Icon, label]) => <li key={label}><Icon aria-hidden="true" />{label}</li>)}
      </ul>
    </div>
  </>
}
