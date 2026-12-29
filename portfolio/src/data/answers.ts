import projects from "./Projects"
import {person,certificates,education,github} from "./profile"

type Answer = {
  label:string
  path:string
  text:string
  tags:string
  project?:string
  intent?:string
}

const intents = {
  code: /\b(github|source|code|repo|repository|repositories)\b/,
  demo: /\b(live|demo|try|visit|website|preview)\b/,
  storage: /\b(database|db|databases|mysql|postgresql|postgres|storage|sql|store|stored)\b/,
  role: /\b(role|contribution|contribute|built|responsibilities|build|worked|own|work)\b/,
  flow: /\b(architecture|flow|design|inside|works|workflow)\b/,
  tech: /\b(stack|tech|technology|tools|technologies|framework|language|languages)\b/,
}
const specific = projects.flatMap(p=>{
  const base = "/projects/"+p.id
  const database = p.tech.find(name=>["PostgreSQL","MySQL"].includes(name))
  const records:Record<string,[string,string,string]>={
    summary:[p.title,base,p.summary+" "+p.contribution],
    storage:["Data in "+p.title,base+"?view=developer#decisions",database ?
      p.title+" uses "+database+". "+({
        speakmate:"The API checks the learner’s school and role before handling the request.",
        hireorbit:"A job application can have multiple interview rounds. The service checks who owns the application.",
        attendify:"A join table links each attendance record to the students present in that class.",
      }[p.id] || "") : "SprintBoard stores the prototype’s tasks in browser local storage. It has no database server."],
    role:["My contribution",base+"#decisions",p.role+" · "+p.contribution],
    flow:["Trace the workflow",base+"?view=developer#example",p.flow.map(([label])=>label).join(" → ")+". "+p.flow[2][1]],
    tech:["Technical overview",base+"?view=developer",p.title+" uses "+p.tech.join(", ")+". "+p.contribution],
    code:p.github ? ["View source",p.github,"The "+p.title+" source is on my GitHub. The case study also links to specific implementation files."] :
      ["See the architecture",base+"?view=developer#example","SpeakMate AI was a team project at RSL Solution. I don’t publish its source code here."],
    demo:["Open "+p.title,p.live,"You can open the live app or try a sample interaction in the portfolio."],
  }
  if(p.id==="speakmate") records.fallback=["Explore model fallback",base+"?view=developer&step=3#example",p.decisions[1][1]]
  if(p.id==="hireorbit") records.security=["Explore ownership checks",base+"?view=developer&step=3#example",p.decisions[2][1]]
  return Object.entries(records).map(([intent,[label,path,text]])=>({label,path,text,project:p.id,intent,tags:""}))
})
export const answers:Answer[] = [
  { tags: "who about background qualifications education degree graduated college CGPA", text: "I’m Dnyaneshwar, a Java full stack developer based in Pune. I completed my " + education[0][0] + " at " + education[0][1] + " in 2025.", path:"/about", label:"About me" },
  { tags: "rsl internship intern work professional experience role job responsibilities contribute", text: "As a Software Developer Intern at RSL Solution, I worked on SpeakMate AI, client chatbots and multilingual testing across WhatsApp and the web.", path:"/experience",label:"Experience" },
  { tags: "hire contact email available availability location opportunities hiring connect reach",text: "I’m based in Pune and open to opportunities. You can reach me at " + person.email + ".",path:"/contact",label:"Contact" },
  { tags:"resume download cv pdf recruiter",text:"You can read my résumé online, print it or download the PDF.",path:"/resume",label:"Open résumé" },
  { tags:"certificates certification certifications training hackerrank academy",text:"My certifications include " + certificates.map(([t])=>t).join(", ") + ".",path:"/certifications",label:"Credentials" },
  { tags:"java backend spring boot security rest authentication jwt api apis skills stack",text:"I built Spring Boot APIs for SpeakMate AI and HireOrbit. In SpeakMate the authenticated token identifies the learner’s school. In HireOrbit, the service checks ownership of applications.", path:"/skills?area=backend",label:"Backend skills" },
  { tags:"react mobile native typescript frontend web",text:"I built React and React Native clients for SpeakMate AI and worked with Next.js and TypeScript on conversational interfaces.",path:"/skills?area=web",label:"Web and mobile" },
  { tags:"sql database mysql postgresql storage data",text:"I mapped Attendify’s class registers to students in MySQL. SpeakMate AI uses PostgreSQL and HireOrbit uses MySQL.",path:"/skills?area=data",label:"Data skills" },
  { tags:"ai artificial intelligence gemini groq chatbots",text:"SpeakMate AI uses Groq for conversation practice and HireOrbit uses Gemini to compare a résumé with job requirements.",path:"/skills?area=ai",label:"AI and speech" },
  { tags:"lab architecture request demo playground",text:"Trace a sample application from React through Spring Boot and a database, then inspect the response in the Engineering Lab.",path:"/lab",label:"Engineering Lab" },
  { tags:"projects portfolio examples apps developed built",text:"Explore SpeakMate AI, HireOrbit, Attendify and SprintBoard. Each includes an interactive example and an architecture walkthrough.",path:"/projects",label:"All projects" },
  { tags:"github repo repositories repository source code", text:"My public GitHub includes HireOrbit, Attendify and SprintBoard. Each case study links to its source files.",path:github,label:"My GitHub" },
  ...specific,
]

export function matchAnswer(query:string, previous=-1){
  const tokens=query.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase().match(/[a-z0-9]+/g) || []
  const words=tokens.join(" ")
  const prior=answers[previous]
  const named=projects.find(p=>tokens.join("").includes(p.id))
  const followUp=/\b(it|that|this|its|there|those)\b/.test(words) || tokens.length<=3
  const subject=named?.id || (followUp ? prior?.project : undefined)
  if(subject && !/\b(contact|email|cv|resume|available|location)\b/.test(words)){
    let intent=Object.entries(intents).find(([,pattern])=>pattern.test(words))?.[0]
    if(subject==="speakmate" && /\b(fail|failure|outage|offline|fallback|unavailable|fails)\b/.test(words))intent="fallback"
    if(subject==="hireorbit" && /\b(ownership|permissions|security|authentication)\b/.test(words))intent="security"
    if(!intent && /\b(users|salary|revenue|metrics|age|cost|downloads)\b/.test(words))return -1
    if(!intent && (named || /\b(more|that|this|it)\b/.test(words))) intent="summary"
    if(intent)return answers.findIndex(a=>a.project===subject && a.intent===intent)
  }
  const priority = [
    ["Engineering Lab",/\b(lab|playground)\b/],
    ["Credentials",/\b(certificate|certified|certification|certifications|certificates)\b/],
    ["Contact",/\b(contact|email|available|availability|location|hire|hiring)\b/],
    ["Open résumé",/\b(resume|cv|pdf)\b/],
    ["My GitHub",intents.code],
    ["Web and mobile",/\b(react|frontend|mobile|typescript|native|nextjs)\b/],
    ["Backend skills",/\b(spring|java|security|backend|jwt|rest)\b/],
    ["AI and speech",/\b(groq|ai|gemini|speech)\b/],
  ] as const
  const preferred=priority.find(([,pattern])=>pattern.test(words))
  if(preferred)return answers.findIndex(a=>a.label===preferred[0])
  const scores=answers.map(a=>tokens.filter(t=>a.tags.split(" ").includes(t)).length)
  const max=Math.max(...scores)
  return max ? scores.indexOf(max) : /\b(that|it|this|more)\b/.test(words) ? previous : -1
}
