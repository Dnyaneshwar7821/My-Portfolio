import dynamic from "next/dynamic"
import {useState} from "react"
import {useStudio} from "../store"
import { Braces, Database, Layers, Bot, Wrench, ShieldCheck, Mic, AudioLines, Terminal, FileCheck, CodeXml } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/router"
import { FaJava } from "react-icons/fa6"
import { SiReact, SiJavascript, SiTypescript, SiPython, SiNextdotjs, SiSpringboot, SiSpringsecurity, SiHibernate, SiApachemaven, SiTailwindcss, SiExpo, SiDocker, SiMysql, SiPostgresql, SiVercel, SiPostman, SiGit, SiGithub, SiPytest, SiGooglegemini } from "react-icons/si"
import projects from "../data/Projects"
import { PageHeading, NextPage } from "./Common"
import GithubActivity from "./GithubActivity"

const Network=dynamic(()=>import("./Network"),{ssr:false})
const skills = [
  [Braces, "Languages", ["Java 8 & 17", "JavaScript", "TypeScript", "Python", "SQL"], "I use Java for Spring services and JavaScript for React apps. I’ve also worked on a Next.js chatbot in TypeScript and debugged its Python backend.", [1, 2]],
  [ShieldCheck, "Backend & security", ["Spring Boot", "Spring Security", "JPA", "Hibernate", "JWT", "RBAC", "REST APIs", "JDBC", "Maven"], "I build APIs that check both what a user can do and which records they can access, from individual applications to an entire school.", [0, 1, 2]],
  [Layers, "Web & mobile", ["React", "Next.js", "React Native", "Expo", "HTML", "CSS", "Tailwind CSS", "Bootstrap"], "I’ve built learner apps for web and mobile, responsive reporting screens and role-specific task dashboards.", [0, 2, 3]],
  [Bot, "AI & speech", ["Groq", "Gemini", "Speech recognition", "Text-to-speech", "Chatbot training"], "I’ve connected speech recognition and audio playback to a conversational tutor, and used Gemini to identify gaps between a résumé and a job description.", [0, 1]],
  [Database, "Data & deployment", ["MySQL", "PostgreSQL", "Neon", "Docker", "Render", "Vercel"], "I’ve modelled attendance records in MySQL and worked on a multi-tenant PostgreSQL application deployed with Docker.", [0, 2]],
  [Wrench, "Tools & testing", ["Git", "GitHub", "Postman", "pytest", "API testing", "Regression testing"], "I’ve tested chatbot interactions on WhatsApp and the web, documented reproducible defects and worked with teammates to verify fixes.", []],
]

const areas = ["languages", "backend", "web", "ai", "data", "tools"]
const logos = [
  [FaJava, SiJavascript, SiTypescript, SiPython, Database],
  [SiSpringboot, SiSpringsecurity, SiHibernate, SiApachemaven, Braces],
  [SiReact, SiNextdotjs, SiExpo, CodeXml, SiTailwindcss],
  [SiGooglegemini, Mic, AudioLines, Terminal, Bot],
  [SiMysql, SiPostgresql, SiDocker, SiVercel, Database],
  [SiGit, SiGithub, SiPostman, SiPytest, FileCheck],
]

function Constellation({ index, icon: Icon }) {
  return <div className="constellation" aria-hidden="true">
    <Icon className="hub" />
    {logos[index].map((Logo, i) => {
      const angle = (i * 72 - 90) * Math.PI / 180
      const x = Number((50 + Math.cos(angle) * 39).toFixed(3))
      const y = Number((50 + Math.sin(angle) * 39).toFixed(3))
      return <div key={i} style={{ "--i": i }}>
        <svg viewBox="0 0 100 100" className="ray">
          <line x1="50" y1="50" x2={x} y2={y} />
        </svg>
        <span style={{ left: x + "%", top: y + "%" }}><Logo /></span>
      </div>
    })}
  </div>
}

export default function Skills() {
  const router = useRouter()
  const mode=useStudio(s=>s.mode)
  const [layout,setLayout]=useState(null)
  const diagram=layout ?? (mode!=="Professional")
  const selected = Math.max(0, areas.indexOf(router.query.area))
  const [Icon, name, stack, detail, related] = skills[selected]
  return <div className="wrap subpage">
    <PageHeading label="Toolkit">Technical skills</PageHeading>
    <div className="skill-choices" role="group" aria-label="Skill categories">
      {skills.map(([Logo, label], i) => <button key={label}
        onClick={() => router.replace("/skills?area=" + areas[i],undefined,{scroll:false,shallow:true})}
        aria-pressed={i === selected}><Logo size={18} />{label}</button>)}
    </div>
    <section className="skill-detail" key={name}>
      <Constellation index={selected} icon={Icon} />
      <div aria-live="polite">
        <h2>{name}</h2>
        <p>{detail}</p>
        <ul className="tags">{stack.map((t, i) => <li key={t} style={{ "--i": i }}>{t}</li>)}</ul>
        <div className="related">
          {related.map(i => <Link href={"/projects/" + projects[i].id + "?view=developer"} className="text-link" key={i}>{projects[i].title} ↗</Link>)}
          {!related.length && <Link className="text-link" href="/experience">Testing at RSL Solution ↗</Link>}
        </div>
      </div>
    </section>
    <section className="connections-map">
      <div className="work-header">
        <h2>How the stack connects</h2>
        <div className="switches" role="group" aria-label="Technology view">
          <button aria-pressed={!diagram} onClick={()=>setLayout(false)}>List</button>
          <button aria-pressed={diagram} onClick={()=>setLayout(true)}>Interactive map</button>
        </div>
      </div>
      {diagram ? <Network/> : <div className="skill-list">
        {skills.map(([,label,items],i)=><button key={label} onClick={()=>{
          router.replace("/skills?area="+areas[i],undefined,{scroll:false,shallow:true})
          document.querySelector(".skill-choices").scrollIntoView()
        }}><strong>{label} ↗</strong><span>{items.join(" · ")}</span></button>)}
      </div>}
    </section>
    <GithubActivity />
    <NextPage to="/certifications">Certifications</NextPage>
  </div>
}
