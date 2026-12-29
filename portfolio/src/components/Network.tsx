import "@xyflow/react/dist/style.css"
import {ReactFlow,Background,Controls, Position} from "@xyflow/react"
import Link from "next/link"
import { useState } from "react"
import { useStudio } from "../store"
const technology: [string,number,number,string,string,string][]=[
  ["React",35,0,"The dashboard sends and displays application data.","hireorbit","HireOrbit"],
  ["React Native",310,0,"Learners practise on their phones using the same services as the web client.","speakmate","SpeakMate AI"],
  ["Java",580,0,"Java implements the application’s controller, service and data access layers.","attendify","Attendify"],
  ["Spring Boot",310,103,"The API coordinates authentication, application logic and storage.","hireorbit","HireOrbit"],
  ["Spring Security",25,205,"Spring Security validates the authenticated user before the service checks ownership.","hireorbit","HireOrbit"],
  ["JPA",310,205,"The repository maps student and attendance data to related records.","attendify","Attendify"],
  ["Groq",580,205,"The tutor generates its next conversational reply through Groq.","speakmate","SpeakMate AI"],
  ["JWT",25,308,"The authenticated token identifies a learner’s school.","speakmate","SpeakMate AI"],
  ["MySQL",232,308,"MySQL stores the attendance history used in reports.","attendify","Attendify"],
  ["PostgreSQL",425,308,"SpeakMate uses PostgreSQL for its multi-school platform.","speakmate","SpeakMate AI"],
]
export default function Network({initial}:{initial:number}){
  const [focus,select]=useState(initial)
  const still=useStudio(s=>s.still)
  const [name,,,detail,id,project]=technology[focus]
  const nodes=technology.map(([label,x,y],i)=>({id:String(i),data:{label},position:{x,y},sourcePosition:Position.Bottom,targetPosition:Position.Top,selected:focus===i}))
  const edges=[[0,3],[1,3],[2,3],[3,4],[3,5],[3,6],[4,7],[5,8],[5,9]].map(([a,b])=>({
    id:a+"-"+b,source:String(a),target:String(b),animated:!still && [a,b].includes(focus),
    style:{stroke:[a,b].includes(focus)?"var(--accent)":"var(--strong)",strokeWidth:2},
  }))
  return <div className="skill-network">
    <div className="network"><ReactFlow nodes={nodes} edges={edges} onNodeClick={(_,n)=>select(Number(n.id))}
      fitView nodesDraggable={false} zoomOnScroll={false} panOnDrag={false} preventScrolling={false} minZoom={.24} maxZoom={1.7}>
      <Background/><Controls showInteractive={false}/>
    </ReactFlow></div>
    <div className="map-detail" aria-live="polite">
      <select aria-label="Explore technology" value={focus} onChange={e=>select(Number(e.target.value))}>
        {technology.map(([label],i)=><option value={i} key={label}>{label}</option>)}
      </select>
      <p>{name} · {detail}</p><Link className="text-link" href={"/projects/"+id+"?view=developer&step="+[1,1,3,3,2,3,3,2,4,2][focus]+"#example"}>{project} ↗</Link>
    </div>
  </div>
}
