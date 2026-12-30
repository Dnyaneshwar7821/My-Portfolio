import type {NextApiRequest, NextApiResponse} from "next"

export default async function trace(req:NextApiRequest,res:NextApiResponse){
  res.setHeader("Cache-Control","no-store")
  const host=process.env.LAB_URL || (process.env.NODE_ENV!=="production" ? "http://127.0.0.1:8086" : "")
  if(req.method==="GET") return res.json({configured:Boolean(host)})
  if(req.method!=="POST")return res.status(405).end()
  const role = req.body?.role
  if(!["JAVA","REACT","FULL_STACK"].includes(role) || Object.keys(req.body).length!==1)
    return res.status(400).json({error:"Choose a sample role."})
  if(host) {
    try {
      const response=await fetch(new URL("/applications",host),{
        method:"POST",body:JSON.stringify({role}),headers:{"Content-Type":"application/json"},signal:AbortSignal.timeout(6000)
      })
      const row=await response.json()
      if(response.ok && row.role===role && row.retained===false && row.stage==="APPLIED"){
        return res.json({source:"Spring Boot",row:{id:row.id,role,stage:row.stage,database:row.database,retained:false}})
      }
    }catch{ /* The offline example remains available. */ }
  }
  res.json({source:"Simulation",row:{id:"example-01",role,stage:"APPLIED",database:"Simulated",retained:false}})
}
export const config={api:{bodyParser:{sizeLimit:"1kb"}}}
