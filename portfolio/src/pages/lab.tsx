import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight, Play, Pause, RotateCcw, Send } from "lucide-react"
import { PageHeading, NextPage } from "../components/Common"
import { useStudio } from "../store"

const roles = {JAVA:"Java developer",REACT:"React developer",FULL_STACK:"Full stack developer"}
const steps = [
  ["React","Choose a role. The browser sends one field to the portfolio API."],
  ["HTTP","The portfolio server checks the role against three allowed examples and forwards it as JSON."],
  ["Spring Security","A stateless filter chain permits the public POST endpoint. Other application operations are denied."],
  ["Controller","Spring converts the JSON value to a Java enum. An unrecognised role produces a 400 response."],
  ["Service","A new application gets a unique ID and starts in the APPLIED stage."],
  ["JPA repository","The repository flushes the new row. The service clears the persistence context so the read goes back to the database."],
  ["Database","The service reads the row by ID, then rolls the transaction back. No sample record is retained."],
  ["Response","React displays the returned stage and database engine. Each submission starts a new, independent example."],
]
type Result={source:string,row:{id:string,role:string,stage:string,database:string,retained:boolean}}
export default function Lab(){
  const [role,setRole]=useState("JAVA")
  const [step,select]=useState(0)
  const [playing,play]=useState(false)
  const [busy,setBusy]=useState(false)
  const [data,setData]=useState<Result|null>(null)
  const [error,setError]=useState(false)
  const still=useStudio(s=>s.still)
  useEffect(()=>{
    if(!playing)return
    const timer=setTimeout(()=>{if(step===steps.length-2)play(false);select(step+1)},1700)
    return ()=>clearTimeout(timer)
  },[playing,step])
  function go(i:number){play(false); select(i)}
  async function send(){
    setBusy(true); setData(null); setError(false); go(0)
    try{
      const response=await fetch("/api/lab",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({role}),signal:AbortSignal.timeout(9000)})
      if(!response.ok)throw Error()
      setData(await response.json())
      play(!still)
    }catch{setError(true)}
    finally{setBusy(false)}
  }
  return <div className="subpage wrap">
    <PageHeading label="Engineering Lab">Follow a request</PageHeading>
    <p className="lab-intro">Send a sample job application. Step through the code path and inspect the returned record. Each run is temporary.</p>
    <div className="lab-form">
      <label>Sample role<select disabled={busy} value={role} onChange={e=>{setRole(e.target.value);setData(null);go(0)}}>
        {Object.entries(roles).map(([key,label])=><option key={key} value={key}>{label}</option>)}
      </select></label>
      <button className="button primary" onClick={send} disabled={busy}><Send size={16}/>{busy?"Sending…":"Send request"}</button>
      <span role="status">{error?"Request failed. Try again.":data?data.source==="Simulation"?"Simulation · Java service offline":"Live · Spring Boot + "+data.row.database:"Ready"}</span>
    </div>
    <section className="lab">
      <div className="stages" role="group" aria-label="Request stages">
        {steps.map(([title],i)=><button key={title} onClick={()=>go(i)} aria-pressed={i===step} data-complete={i<step}>
          <span>0{i+1}</span>{title}</button>)}
      </div>
      <div className="inspector">
        <div className="step-copy" key={step}><p className="kicker">Walkthrough · 0{step+1} / 08</p>
          <h2>{steps[step][0]}</h2><p>{steps[step][1]}</p>
        </div>
        <div className="lab-controls">
          <button onClick={()=>go(0)} aria-label="Restart"><RotateCcw size={16}/></button>
          <button onClick={()=>{if(step===7)select(0);play(!playing)}}>{playing?<Pause size={15}/>:<Play size={15}/>}{playing?"Pause":"Play"}</button>
          <button onClick={()=>go((step+1)%steps.length)}>Next step <ArrowRight size={15}/></button>
        </div>
        <div className="terminal">
          <span>POST /api/lab</span>
          <pre>{JSON.stringify({role})}</pre>
          <span>{data ? (data.source==="Simulation"?"Simulated result":"200 OK"):"Response"}</span>
          <pre>{data?JSON.stringify(data.row,null,2):"Send a request to see the result."}</pre>
        </div>
      </div>
    </section>
    <section className="data-model reveal">
      <div><p className="kicker">Data model</p><h2>One application, many interviews.</h2><p>In HireOrbit, a job seeker can track multiple interview rounds for one application. This lab isolates the first step of that workflow.</p>
        <Link href="/projects/hireorbit?view=developer" className="text-link">Inside HireOrbit <ArrowRight size={16}/></Link></div>
      <div className="entities"><div>Application<small>id · primary key</small><small>role · stage</small></div><span>1 → N</span><div>Interview<small>application_id</small><small>round · date</small></div></div>
    </section>
    <NextPage to="/projects">Projects</NextPage>
  </div>
}
