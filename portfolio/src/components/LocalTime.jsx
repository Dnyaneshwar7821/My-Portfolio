import { useEffect, useState } from "react"
import { Clock3 } from "lucide-react"

const clock = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" })

export default function LocalTime() {
  const [time, setTime] = useState("IST")
  useEffect(() => {
    const first = setTimeout(() => setTime(clock.format(new Date())), 0)
    const timer = setInterval(() => setTime(clock.format(new Date())), 10000)
    return () => { clearTimeout(first); clearInterval(timer) }
  }, [])
  return <span className="local-time"><Clock3 size={16} /> Pune · {time}</span>
}
