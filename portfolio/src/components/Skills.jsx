import { useState } from "react"
import { Braces, Database, GraduationCap, Award, Layers, Bot, Wrench, ShieldCheck } from "lucide-react"
import { Link } from "react-router-dom"
import { certificates, education } from "../data/profile"
import projects from "../data/Projects"
import { SectionTitle } from "./Common"
import GithubActivity from "./GithubActivity"

const skills = [
  [Braces, "Languages", ["Java 8 & 17", "JavaScript", "TypeScript", "Python", "SQL"], "I use Java for Spring services and JavaScript for React apps. I’ve also worked on a Next.js chatbot in TypeScript and debugged its Python backend.", [1, 2]],
  [ShieldCheck, "Backend & security", ["Spring Boot", "Spring Security", "JPA", "Hibernate", "JWT", "RBAC", "REST APIs", "JDBC", "Maven"], "I build APIs that check both what a user can do and which records they can access, from individual applications to an entire school.", [0, 1, 2]],
  [Layers, "Web & mobile", ["React", "Next.js", "React Native", "Expo", "HTML", "CSS", "Tailwind CSS", "Bootstrap"], "I’ve built learner apps for web and mobile, responsive reporting screens and role-specific task dashboards.", [0, 2, 3]],
  [Bot, "AI & speech", ["Groq", "Gemini", "Speech recognition", "Text-to-speech", "Chatbot training"], "I’ve connected speech recognition and audio playback to a conversational tutor, and used Gemini to identify gaps between a résumé and a job description.", [0, 1]],
  [Database, "Data & deployment", ["MySQL", "PostgreSQL", "Neon", "Docker", "Render", "Vercel"], "I’ve modelled attendance records in MySQL and worked on a multi-tenant PostgreSQL application deployed with Docker.", [0, 2]],
  [Wrench, "Tools & testing", ["Git", "GitHub", "Postman", "pytest", "API testing", "Regression testing"], "I’ve tested chatbot interactions on WhatsApp and the web, documented reproducible defects and worked with teammates to verify fixes.", []],
]

export default function Skills() {
  const [selected, setSelected] = useState(0)
  const [Icon, name, stack, detail, related] = skills[selected]
  return <div className="wrap">
    <section id="skills" className="section" tabIndex={-1}>
      <SectionTitle tag="04 / Toolkit">Technical skills</SectionTitle>
      <div className="skill-layout">
        <div className="skill-choices" role="group" aria-label="Skill categories">
          {skills.map(([Logo, label], i) => <button key={label} onClick={() => setSelected(i)} aria-pressed={i === selected}>
            <Logo size={19} />{label}
          </button>)}
        </div>
        <div className="skill-detail" aria-live="polite" key={name}>
          <Icon className="accent" size={34} />
          <h3>{name}</h3>
          <p>{detail}</p>
          <ul className="tags">{stack.map(t => <li key={t}>{t}</li>)}</ul>
          <div className="related">
            {related.map(i => <Link to={"/projects/" + projects[i].id} className="text-link" key={i}>{projects[i].title} ↗</Link>)}
          </div>
        </div>
      </div>
    </section>
    <section className="section learning">
      <div>
        <h3><GraduationCap /> Education</h3>
        {education.map(([degree, college, year, score]) => <div className="record" key={degree}>
          <h4>{degree}</h4><p>{college}</p><span className="meta">{year} · {score}</span>
        </div>)}
      </div>
      <div>
        <h3><Award /> Certifications</h3>
        {certificates.map(([title, institution]) => <div className="record" key={title}>
          <h4>{title}</h4><p>{institution} · 2026</p>
        </div>)}
      </div>
    </section>
    <GithubActivity />
  </div>
}
