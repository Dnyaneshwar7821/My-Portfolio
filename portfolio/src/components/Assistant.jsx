import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight, ArrowUp } from "lucide-react"
import { answers, matchAnswer } from "../data/answers"
import { Dialog } from "./Common"

export default function Assistant({close}) {
  const [thread,setThread]=useState(()=>{
    try { return JSON.parse(sessionStorage.getItem("questions")) || [] } catch {return []}
  })
  const [busy,setBusy]=useState(false)
  const field=useRef(null)
  const log=useRef(null)
  useEffect(()=>{
    try {sessionStorage.setItem("questions",JSON.stringify(thread))} catch { /* Session only */ }
    log.current.scrollTop=log.current.scrollHeight
    field.current.focus()
  },[thread])
  async function send(text) {
    const question=text.trim()
    if(!question || busy)return
    const previous=thread.at(-1)?.index
    setBusy(true)
    field.current.value=""
    let index=matchAnswer(question,previous)
    try{
      const response=await fetch("/api/ask",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question,previous}),signal:AbortSignal.timeout(6500)})
      if(response.ok)index=(await response.json()).index
    }catch { /* Offline answer. */ }
    setThread([...thread,{question,index}].slice(-12))
    setBusy(false)
  }
  return <Dialog title="Ask DA" close={close}>
    <p>Ask about my skills, projects or experience. Answers come from this portfolio.</p>
    <div className="messages" ref={log} aria-live="polite">
      {thread.map(({question,index},i)=><div key={i}>
        <strong>{question}</strong><p>{answers[index]?.text || "I don’t have that information here. You can ask Dnyaneshwar directly."}</p>
        <Link onClick={close} className="text-link" href={answers[index]?.path || "/contact"}>{answers[index]?.label || "Contact"} <ArrowRight size={15}/></Link>
      </div>)}
    </div>
    <div className="prompts">
      {["Spring Boot experience","AI projects","Download résumé"].map(q=><button disabled={busy} key={q} onClick={()=>send(q)}>{q}</button>)}
    </div>
    <form className="command-input" onSubmit={e=>{e.preventDefault();send(field.current.value)}}>
      <input ref={field} aria-label="Question" maxLength={300} required placeholder={busy?"Finding an answer…":"Ask a question"}/>
      <button disabled={busy} aria-label="Send question"><ArrowUp/></button>
    </form>
    {thread.length>0 && <button className="text-link" onClick={()=>setThread([])}>Clear history</button>}
  </Dialog>
}
