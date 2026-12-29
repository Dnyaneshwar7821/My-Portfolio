import { useEffect, useState } from "react"
import { useRouter } from "next/router"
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
const source="https://github.com/Dnyaneshwar7821/My-Portfolio/blob/main/portfolio/backend/src/"
const invalidSteps=[
  ["React","This test sends a sample role outside the allowed list."],
  ["HTTP","The portfolio API rejects the role and returns 400 before it can reach the Java service. No database call is needed."],
]
type Result={source:string,row:{id:string,role:string,stage:string,database:string,retained:boolean}}
export default function Lab(){
  const invalid=useRouter().query.scenario==="invalid"
  return <RequestLab key={String(invalid)} invalid={invalid}/>
}

function RequestLab({invalid}:{invalid:boolean}){
  const router=useRouter()
  const [configured,configure]=useState<boolean|null>(null)
  const [rejected,reject]=useState(false)
  const route=invalid ? invalidSteps : steps
  const [role,setRole]=useState("JAVA")
  const [step,select]=useState(0)
  const [playing,play]=useState(false)
  const [busy,setBusy]=useState(false)
  const [data,setData]=useState<Result|null>(null)
  const [error,setError]=useState(false)
  const still=useStudio(s=>s.still)
  useEffect(()=>{
    const controller=new AbortController()
    fetch("/api/lab",{signal:controller.signal}).then(r=>r.json()).then(info=>configure(info.configured)).catch(()=>{})
    return ()=>controller.abort()
  },[])
  useEffect(()=>{
    if(!playing || step>=route.length-1)return
    const timer=setTimeout(()=>{if(step===route.length-2)play(false);select(step+1)},1700)
    return ()=>clearTimeout(timer)
  },[playing,step,route])
  function go(i:number){play(false); select(i)}
  function scenario(test:boolean){
    if(test===invalid)return
    void router.replace(test?"/lab?scenario=invalid":"/lab",undefined,{shallow:true,scroll:false})
  }
  const payload={role:invalid?"UNKNOWN":role}
  async function send(){
    setBusy(true); reject(false);setData(null); setError(false); go(0)
    try{
      const response=await fetch("/api/lab",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload),signal:AbortSignal.timeout(9000)})
      if(invalid && response.status===400){
        const problem=await response.json()
        if(problem.error!=="Choose a sample role.")throw Error()
        reject(true);go(1);return
      }
      if(!response.ok || invalid)throw Error()
      setData(await response.json())
      play(!still)
    }catch{setError(true)}
    finally{setBusy(false)}
  }
  return <div className="subpage wrap">
    <PageHeading label="Engineering Lab">Follow a request</PageHeading>
    <p className="lab-intro">Send a sample job application. Step through the code path and inspect the returned record. Each run is temporary.</p>
    <div className="switches" role="group" aria-label="Test scenario">
      <button disabled={busy} aria-pressed={!invalid} onClick={()=>scenario(false)}>Valid application</button>
      <button disabled={busy} aria-pressed={invalid} onClick={()=>scenario(true)}>Invalid role</button>
    </div>
    <div className="lab-form">
      {invalid ? <code>role = UNKNOWN</code> : <label>Sample role<select disabled={busy} value={role} onChange={e=>{setRole(e.target.value);setData(null);go(0)}}>
        {Object.entries(roles).map(([key,label])=><option key={key} value={key}>{label}</option>)}
      </select></label>}
      <button className="button primary" onClick={send} disabled={busy}><Send size={16}/>{busy?"Sending…":"Send request"}</button>
      <span role="status">{error?"Request failed. Try again.":rejected?"Rejected as expected · 400":invalid?"Validation test · Portfolio API":
          data ? data.source==="Simulation"?"Simulation · Sample record":"Live · Spring Boot + "+data.row.database :
          configured===null?"Sample request · Checking service configuration":configured?"Spring Boot configured · Simulation if unavailable":"Simulation · No live database"}</span>
    </div>
    <section className="lab">
      <div className="stages" role="group" aria-label="Request stages">
        {route.map(([title],i)=><button key={title} onClick={()=>go(i)} aria-pressed={i===step} data-complete={i<step}>
          <span>0{i+1}</span>{title}</button>)}
      </div>
      <div className="inspector">
        <div className="step-copy" key={step} aria-live="polite"><p className="kicker">Illustrated walkthrough · 0{step+1} / 0{route.length}</p>
          <h2>{route[step][0]}</h2><p>{route[step][1]}</p>
        </div>
        <div className="lab-controls">
          <button onClick={()=>go(0)} aria-label="Restart"><RotateCcw size={16}/></button>
          <button onClick={()=>{if(step===route.length-1)select(0);play(!playing)}}>{playing?<Pause size={15}/>:<Play size={15}/>}{playing?"Pause":"Play"}</button>
          <button onClick={()=>go((step+1)%route.length)}>Next step <ArrowRight size={15}/></button>
        </div>
        <div className="terminal">
          <span>POST /api/lab</span>
          <pre>{JSON.stringify(payload)}</pre>
          <span>{rejected?"400 Bad Request":data ? (data.source==="Simulation"?"Simulated result":"200 OK"):"Response"}</span>
          <pre>{rejected ? "Choose a sample role.":data?JSON.stringify(data.row,null,2):"Send a request to see the result."}</pre>
        </div>
      </div>
    </section>
    <div className="source-links">
      <strong>Inspect this lab</strong>
      <a href={source+"main/java/in/algule/lab/ApplicationService.java"} target="_blank" rel="noreferrer" className="text-link">Java transaction ↗</a>
      <a href={source+"test/java/in/algule/lab/LabTest.java"} target="_blank" rel="noreferrer" className="text-link">Integration tests ↗</a>
      <a href="https://github.com/Dnyaneshwar7821/My-Portfolio/blob/main/portfolio/src/pages/api/lab.ts" target="_blank" rel="noreferrer" className="text-link">API validation ↗</a>
    </div>
    <section className="data-model reveal">
      <div><p className="kicker">Data model</p><h2>One application, many interviews.</h2><p>HireOrbit stores applications and their interview rounds in MySQL. This separate lab demonstrates the initial write, read and rollback. Its animation explains the sequence and does not measure execution time.</p>
        <Link href="/projects/hireorbit?view=developer" className="text-link">Inside HireOrbit <ArrowRight size={16}/></Link></div>
      <div className="entities"><div>Application<small>id · primary key</small><small>role · stage</small></div><span>1 → N</span><div>Interview<small>application_id</small><small>round · date</small></div></div>
    </section>
    <NextPage to="/projects">Projects</NextPage>
  </div>
}
