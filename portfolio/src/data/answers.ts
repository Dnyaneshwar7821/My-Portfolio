import projects from "./Projects"
import {person,certificates,education} from "./profile"

export const answers = [
  { tags: "who about background qualifications education degree graduated college CGPA", text: "I’m Dnyaneshwar, a Java full stack developer based in Pune. I completed my " + education[0][0] + " at " + education[0][1] + " in 2025.", path:"/about", label:"About me" },
  { tags: "rsl internship intern work professional experience role job responsibilities contribute", text: "As a Software Developer Intern at RSL Solution, I worked on SpeakMate AI, client chatbots and multilingual testing across WhatsApp and the web.", path:"/experience",label:"Experience" },
  { tags: "hire contact email available availability location opportunities hiring connect reach",text: "I’m based in Pune and open to opportunities. You can reach me at " + person.email + ".",path:"/contact",label:"Contact" },
  { tags:"resume download cv pdf recruiter",text:"You can read my résumé online, print it or download the PDF.",path:"/resume",label:"Open résumé" },
  { tags:"certificates certification certifications training hackerrank academy",text:"My certifications include " + certificates.map(([t])=>t).join(", ") + ".",path:"/certifications",label:"Credentials" },
  { tags:"java backend spring boot security rest authentication jwt api apis skills stack",text:"I built Spring Boot APIs for SpeakMate AI and HireOrbit. In SpeakMate the authenticated token identifies the learner’s school. In HireOrbit, the service checks ownership of applications.", path:"/skills?area=backend",label:"Backend skills" },
  { tags:"react mobile native typescript frontend web",text:"I built React and React Native clients for SpeakMate AI and worked with Next.js and TypeScript on conversational interfaces.",path:"/skills?area=web",label:"Web and mobile" },
  { tags:"sql database mysql postgresql storage data",text:"I used relational mappings in Attendify to preserve attendance history. SpeakMate AI uses PostgreSQL and HireOrbit uses MySQL.",path:"/skills?area=data",label:"Data skills" },
  { tags:"ai artificial intelligence gemini groq chatbots",text:"SpeakMate AI uses Groq for conversation practice and HireOrbit uses Gemini to compare a résumé with job requirements.",path:"/skills?area=ai",label:"AI and speech" },
  { tags:"lab architecture request demo playground",text:"Trace a sample application from React through Spring Boot and a database, then inspect the response in the Engineering Lab.",path:"/lab",label:"Engineering Lab" },
  { tags:"projects portfolio examples apps developed built",text:"Explore SpeakMate AI, HireOrbit, Attendify and SprintBoard. Each includes an interactive example and an architecture walkthrough.",path:"/projects",label:"All projects" },
  ...projects.map(p=>({tags:p.id+" "+p.tech.join(" "),text:p.summary+" "+p.decisions[0][1],label:p.title,path:"/projects/"+p.id})),
]
export function matchAnswer(query:string, previous=-1){
  const tokens=query.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase().match(/[a-z0-9]+/g) || []
  const subject = projects.find(p=>tokens.join("").includes(p.id))
  if(subject)return answers.findIndex(a=>a.label===subject.title)
  const scores=answers.map(a=>tokens.filter(t=>a.tags.toLowerCase().split(" ").includes(t)).length)
  const max=Math.max(...scores)
  return max ? scores.indexOf(max) : tokens.some(t=>["that","it","this","more"].includes(t)) ? previous : -1
}
