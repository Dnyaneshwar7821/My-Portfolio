import { ArrowUpRight, AudioLines, Bot, FileText, TestTubeDiagonal } from "lucide-react"
import { Link } from "react-router-dom"
import { person } from "../data/profile"
import { SectionTitle } from "./Common"

const work = [
  [AudioLines, "SpeakMate AI", "I built the learner-facing web and mobile apps and Spring Boot APIs for a platform where students can practise speaking English with an AI tutor."],
  [Bot, "Conversational AI", "I improved the RSL chatbot’s conversation flow with Next.js and TypeScript, debugged its Python backend and trained chatbots for client services."],
  [TestTubeDiagonal, "Testing across channels", "I tested multilingual replies, context retention and payment flows on WhatsApp and the web. I used Postman and pytest to check APIs and worked with the team on fixes."],
]

export default function About() {
  return <div className="wrap">
    <section id="about" className="section split about" tabIndex={-1}>
      <SectionTitle tag="01 / Profile">About me</SectionTitle>
      <div>
        <p className="lead">I’m a developer based in Pune who likes working on both sides of an API.</p>
        <p>After graduating in Computer Engineering from MES Wadia College in 2025, I started building tools for tasks I knew firsthand, like keeping track of job interviews.</p>
        <p>At RSL Solution, I worked on a different kind of conversation. I built tools that let English learners speak to an AI tutor and hear a reply on their phone or computer.</p>
        <a className="text-link" href={person.resume} target="_blank" rel="noreferrer"><FileText size={17} /> View résumé <ArrowUpRight size={16} /></a>
      </div>
    </section>
    <section id="experience" className="section split" tabIndex={-1}>
      <SectionTitle tag="02 / Career">Experience</SectionTitle>
      <div className="job">
        <span className="meta">Jun – Dec 2026 &nbsp; / &nbsp; Pune, India</span>
        <h3>Software Developer Intern</h3>
        <p>RSL Solution Pvt. Ltd.</p>
        <ul className="timeline">
          {work.map(([Icon, heading, detail]) => <li key={heading}>
            <span><Icon size={19} /></span>
            <h4>{heading}</h4>
            <p>{detail}</p>
          </li>)}
        </ul>
        <Link className="text-link" to="/projects/speakmate">Explore SpeakMate AI <ArrowUpRight size={17} /></Link>
      </div>
    </section>
  </div>
}
