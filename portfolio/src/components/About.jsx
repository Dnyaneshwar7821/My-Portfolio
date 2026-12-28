import { ArrowUpRight, GraduationCap } from "lucide-react"
import Link from "next/link"
import { education, person } from "../data/profile"
import { PageHeading, NextPage, Socials } from "./Common"
import LocalTime from "./LocalTime"

export default function About() {
  return <div className="wrap subpage">
    <section className="about">
      <div>
        <PageHeading label="About me">Hi, I’m Dnyaneshwar</PageHeading>
        <p className="lead">I’m a Java full stack developer in Pune who likes working on both sides of an API.</p>
        <p>After graduating in Computer Engineering from MES Wadia College in 2025, I started building tools for tasks I knew firsthand. Keeping track of job interviews became <Link href="/projects/hireorbit">HireOrbit</Link>.</p>
        <p>At RSL Solution, I worked on a different kind of conversation. I built web and mobile tools for <Link href="/projects/speakmate">SpeakMate AI</Link> so English learners could practise speaking with a tutor and hear a reply.</p>
        <div className="actions">
          <a className="button primary" href={person.resume} target="_blank" rel="noreferrer">View résumé <ArrowUpRight size={17} /></a>
          <Socials />
        </div>
      </div>
      <figure className="portrait">
        <img src="/portrait.webp" alt={person.name + " in a black suit and tie"} width="984" height="1599" />
        <figcaption><LocalTime /></figcaption>
      </figure>
    </section>
    <section className="education reveal">
      <h2>Education<span className="accent">.</span></h2>
      <ol>
        {education.map(([degree, college, year, score]) => <li key={degree} className="reveal">
          <GraduationCap /><div><p className="meta">{year}</p>
          <h3>{degree}</h3><p>{college}</p></div><strong>{score}</strong>
        </li>)}
      </ol>
    </section>
    <section className="principles reveal">
      <p className="kicker">How I build</p>
      <div>{[
        ["01","Start with the task","I built HireOrbit around the moment an interview changes the status of a job application.","hireorbit"],
        ["02","Design for interruptions","A learner can keep practising when a model is unavailable. SpeakMate has a fallback response path.","speakmate"],
        ["03","Protect the history","I used soft deletion in Attendify so a change to a student record preserves earlier reports.","attendify"],
      ].map(([n,label,detail,id])=><Link key={id} href={"/projects/"+id+"?view=developer"}><span>{n} ↗</span><h3>{label}</h3><p>{detail}</p></Link>)}</div>
    </section>
    <NextPage to="/experience">Experience</NextPage>
  </div>
}
