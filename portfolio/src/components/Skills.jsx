import dynamic from "next/dynamic"
import {useState} from "react"
import {useStudio} from "../store"
import { Braces, Database, Layers, Bot, Wrench, ShieldCheck, Mic, AudioLines, Terminal, FileCheck, CodeXml } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/router"
import { FaJava } from "react-icons/fa6"
import { SiReact, SiJavascript, SiTypescript, SiPython, SiNextdotjs, SiSpringboot, SiSpringsecurity, SiHibernate, SiApachemaven, SiTailwindcss, SiExpo, SiDocker, SiMysql, SiPostgresql, SiVercel, SiPostman, SiGit, SiGithub, SiPytest, SiGooglegemini } from "react-icons/si"
import { PageHeading, NextPage } from "./Common"
import GithubActivity from "./GithubActivity"

const Network=dynamic(()=>import("./Network"),{ssr:false})
const skills = [
  [Braces, "Languages", ["Java 8 & 17", "JavaScript", "TypeScript", "Python", "SQL"], "I use Java for Spring services and JavaScript for React apps. I’ve also worked on a Next.js chatbot in TypeScript and debugged its Python backend."],
  [ShieldCheck, "Backend & security", ["Spring Boot", "Spring Security", "JPA", "Hibernate", "JWT", "RBAC", "REST APIs", "JDBC", "Maven"], "I build APIs that check both what a user can do and which records they can access, from individual applications to an entire school."],
  [Layers, "Web & mobile", ["React", "Next.js", "React Native", "Expo", "HTML", "CSS", "Tailwind CSS", "Bootstrap"], "I’ve built learner apps for web and mobile, responsive reporting screens and role-specific task dashboards."],
  [Bot, "AI & speech", ["Groq", "Gemini", "Speech recognition", "Text-to-speech", "Chatbot training"], "I’ve connected speech recognition and audio playback to a conversational tutor, and used Gemini to identify gaps between a résumé and a job description."],
  [Database, "Data & deployment", ["MySQL", "PostgreSQL", "Neon", "Docker", "Render", "Vercel"], "I’ve modelled attendance records in MySQL and worked on a multi-tenant PostgreSQL application deployed with Docker."],
  [Wrench, "Tools & testing", ["Git", "GitHub", "Postman", "pytest", "API testing", "Regression testing"], "I’ve tested chatbot interactions on WhatsApp and the web, documented reproducible defects and worked with teammates to verify fixes."],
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

const evidence = [
  [["Java · Interview rounds", "hireorbit",3],["SQL · Class registers","attendify",3]],
  [["JWT · School boundaries","speakmate",2],["Ownership checks","hireorbit",3],["JPA · Attendance","attendify",3]],
  [["React Native · Speech","speakmate",1],["React · Team views","sprintboard",4]],
  [["Groq · Model fallback","speakmate",3],["Gemini · Résumé comparison","hireorbit",0]],
  [["MySQL · Class reports","attendify",4],["PostgreSQL · SpeakMate","speakmate",0]],
  [["Ownership tests","hireorbit",3]],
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
  const [Icon, name, stack, detail] = skills[selected]
  const focus = [2,3,1,6,8,4][selected]
  return <div className="wrap subpage">
    <PageHeading label="Toolkit">Technical skills</PageHeading>
    <div className="skill-choices" role="group" aria-label="Skill categories">
      {skills.map(([Logo, label], i) => <button key={label}
        onClick={() => router.replace("/skills?area=" + areas[i],undefined,{scroll:false,shallow:true})}
        aria-pressed={i === selected}><Logo size={18} />{label}</button>)}
    </div>
    <section className={"skill-detail"+(diagram?" mapped":"")} key={name}>
      {!diagram && <Constellation index={selected} icon={Icon} />}
      <div aria-live="polite">
        <h2>{name}</h2>
        <p>{detail}</p>
        <ul className="tags">{stack.map((t, i) => <li key={t} style={{ "--i": i }}>{t}</li>)}</ul>
        <div className="related">
          {evidence[selected].map(([label,id,step])=><Link className="text-link" key={id}
            href={"/projects/"+id+"?view=developer"+(step ? "&step="+step+"#example" : "#decisions")}>{label} ↗</Link>)}
          {selected===5 && <Link className="text-link" href="/experience?work=testing">Testing at RSL Solution ↗</Link>}
        </div>
        <button className="button map-toggle" aria-pressed={diagram} onClick={()=>setLayout(!diagram)}>
          {diagram ? "Show summary" : "Explore interactive map"}
        </button>
      </div>
      {diagram && <Network initial={focus} />}
    </section>
    <GithubActivity />
    <NextPage to="/certifications">Certifications</NextPage>
  </div>
}
