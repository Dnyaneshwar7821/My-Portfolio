import {useRouter} from "next/router"
import { ArrowUpRight, AudioLines, Bot, TestTubeDiagonal, ChevronDown, MessagesSquare, Database, MonitorSmartphone, ShieldCheck, Languages, Braces, ClipboardCheck, Mic } from "lucide-react"
import Link from "next/link"
import { PageHeading, NextPage } from "../components/Common"

const work = [
  [AudioLines, "SpeakMate AI", "I built the learner-facing web and mobile apps and Spring Boot APIs for a platform where students can practise speaking English with an AI tutor."],
  [Bot, "Conversational AI", "I improved the RSL chatbot’s conversation flow with Next.js and TypeScript, debugged its Python backend and trained chatbots for client services."],
  [TestTubeDiagonal, "Testing across channels", "I tested multilingual replies, context retention and payment flows on WhatsApp and the web. I used Postman and pytest to check APIs and worked with the team on fixes."],
]

const traces = [
  [[Mic, "Learner speech"], [ShieldCheck, "Spring Boot API"], [AudioLines, "Tutor response"]],
  [[MessagesSquare, "Client message"], [Braces, "Python backend"], [Languages, "Chatbot reply"]],
  [[MonitorSmartphone, "Web & WhatsApp"], [Database, "API checks"], [ClipboardCheck, "Regression tests"]],
]

export default function Experience() {
  const router=useRouter()
  const topics=["speakmate","chatbots","testing"]
  const active=Math.max(0,topics.indexOf(router.query.work))
  const setActive=i=>router.replace("/experience?work="+topics[i],undefined,{shallow:true,scroll:false})
  const [link,caption]=[
    ["/projects/speakmate?view=overview#example","Try a SpeakMate lesson"],
    ["/skills?area=ai","Explore AI and speech tools"],
    ["/lab?scenario=invalid","Try a request validation test"],
  ][active]
  return <div className="wrap subpage">
    <PageHeading label="Career">Experience</PageHeading>
    <section className="job">
      <div className="job-title">
        <div><h2>Software Developer Intern</h2><p>RSL Solution Pvt. Ltd.</p></div>
        <span className="meta">Jun – Dec 2026 · Pune, India</span>
      </div>
      <div className="job-grid">
        <div className="contributions">
          {work.map(([Icon, heading, detail], i) => <div key={heading}>
            <h3><button aria-expanded={i === active} aria-controls={"work-" + i}
              onClick={() => setActive(i)} aria-disabled={active === i}>
              <Icon />{heading}<ChevronDown size={19} />
            </button></h3>
            <div id={"work-" + i} className="work-detail" aria-hidden={active !== i}>
              <p>{detail}</p>
            </div>
          </div>)}
        </div>
        <div className="trace" key={active}>
          {traces[active].map(([Icon, text], i) =>
            <div key={text} style={{ "--i": i }}><Icon />{text}</div>)}
        </div>
      </div>
      <div className="experience-tools" key={"stack-"+active}><p className="kicker">Tools I used</p>
        <ul className="tags">{[
          ["React Native","Spring Boot","Groq","PostgreSQL"],["Next.js","TypeScript","Python"],["Postman","pytest","WhatsApp"]
        ][active].map(tool=><li key={tool}>{tool}</li>)}</ul>
        <p>{[
          "I scoped API access to the school identified by the authenticated token, and handled unavailable models with fallback responses.",
          "I followed conversation state from the Next.js interface to the Python service while diagnosing responses.",
          "I reproduced issues across channels, documented the failing interactions and checked the team’s fixes."
        ][active]}</p>
      </div>
      <aside className="work-example" key={topics[active]}>
        <h3>{["When the tutor goes offline","Keeping the conversation in context","Reproducing a defect"][active]}</h3>
        <p>{[
          "I integrated Groq for conversation practice. If the first model fails, a second model can respond. A rule-based reply gives the learner a way to finish the exercise when both fail.",
          "A useful check is to ask about a service, then follow up with “How long does that take?” The answer should still refer to the service in the first message.",
          "An example regression check is to repeat the same multilingual exchange in the browser and on WhatsApp. Compare the expected reply with each result, isolate the failing turn and repeat it after the fix.",
        ][active]}</p>
      </aside>
      <Link className="text-link" href={link}>{caption} <ArrowUpRight size={17} /></Link>
    </section>
    <NextPage to="/skills">Technical skills</NextPage>
  </div>
}
