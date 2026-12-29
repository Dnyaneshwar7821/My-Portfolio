import type { NextApiRequest, NextApiResponse } from "next"
import { answers, matchAnswer } from "../../data/answers"

export default async function ask(req:NextApiRequest,res:NextApiResponse) {
  if(req.method!=="POST")return res.status(405).end()
  const { question, previous }=req.body || {}
  if(typeof question!=="string" || question.length>300 || !question.trim())return res.status(400).end()
  const prior = Number.isInteger(previous) && answers[previous] ? previous : -1
  const local=matchAnswer(question,prior)
  if(local>=0)return res.json({index:local})
  const { ASSISTANT_CHAT_URL, ASSISTANT_KEY, ASSISTANT_MODEL }=process.env
  if(ASSISTANT_CHAT_URL && ASSISTANT_KEY && ASSISTANT_MODEL){
    try {
      // A model can select an approved record. It cannot publish new claims or links.
      const response=await fetch(ASSISTANT_CHAT_URL,{
        method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+ASSISTANT_KEY},
        body:JSON.stringify({model:ASSISTANT_MODEL,messages:[
          {role:"system",content:"Return only the integer index of the best matching portfolio answer. Return -1 if unrelated. "+answers.map((a,i)=>i+" "+a.label+" "+a.text).join("\n")},
          {role:"user",content:JSON.stringify({previous:prior,question})},
        ]}),signal:AbortSignal.timeout(4500),
      })
      const result=await response.json()
      const content=result.choices?.[0]?.message?.content?.trim()
      if(response.ok && /^\d+$/.test(content) && answers[Number(content)])return res.json({index:Number(content)})
    } catch { /* Continue with local matching. */ }
  }
  return res.json({index:local})
}
export const config = {api:{bodyParser:{sizeLimit:"2kb"}}}
