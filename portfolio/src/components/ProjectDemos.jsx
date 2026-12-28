import { useState } from "react"
import { ArrowRight, Check, Plus, RotateCcw } from "lucide-react"

const lesson = [
  ["Welcome to the café. What would you like?", ["I’d like a coffee, please.", "I liking coffee."], 0, "Use “I’d like” to make a polite request."],
  ["Would you like some milk?", ["Yes, a few milk.", "Yes, a little, please."], 1, "Milk is uncountable, so use “a little”."],
  ["Is that for here or to go?", ["To go, please.", "I went yesterday."], 0, "“To go” tells the barista you want to take your drink away."],
]

function Tutor() {
  const [step, setStep] = useState(0)
  const [choice, setChoice] = useState(null)
  const [prompt, replies, correct, tip] = lesson[step] || []
  return <div className="tutor">
    <div className="wave" aria-hidden="true">
      {Array.from({ length: 31 }, (_, i) => <i key={i} style={{
        height: Math.round(14 + 40 * Math.sin(i * Math.PI / 30) ** 2 * (.6 + .4 * Math.cos(i))) + "px",
        animationDelay: (-i * .16).toFixed(2) + "s",
      }} />)}
    </div>
    {step < lesson.length ? <div key={step}>
      <p>Choose a reply · {step + 1} / {lesson.length}</p>
      <h3>{prompt}</h3>
      <div className="actions">
        {replies.map((text, i) => <button key={text} className="button" aria-pressed={i === choice}
          onClick={() => setChoice(i)}>{text}</button>)}
      </div>
      <p role="status">{choice !== null && (choice === correct ? "That’s right. " : "Try again. ") + tip}</p>
      {choice === correct && <button className="text-link" onClick={() => { setStep(step + 1); setChoice(null) }}>Continue <ArrowRight size={17} /></button>}
    </div> : <h3 role="status">Lesson complete. Enjoy your coffee!</h3>}
  </div>
}

const jobs = ["Java developer", "React developer", "Full stack engineer"]
const stages = ["Applied", "Interview", "Offer"]

function Pipeline() {
  const [pipeline, setPipeline] = useState([1, 0, 0])
  return <>
    <div className="stats" aria-live="polite">
      {stages.map((stage, i) => {
        const count = pipeline.filter(s => s === i).length
        return <span key={stage}><b key={count}>{count}</b> {stage}</span>
      })}
    </div>
    {jobs.map((job, i) => <label className="sample-row" key={job}>{job}
      <select aria-label={job + " stage"} value={pipeline[i]} onChange={event =>
        setPipeline(pipeline.map((s, j) => j === i ? Number(event.target.value) : s))}>
        {stages.map((stage, n) => <option value={n} key={stage}>{stage}</option>)}
      </select>
    </label>)}
  </>
}

const students = ["Aarav", "Neha", "Yash", "Riya", "Ishaan"]

function RollCall() {
  const [present, setPresent] = useState([true, true, false, true, false])
  const [report, setReport] = useState(false)
  const total = present.filter(Boolean).length
  const percent = Math.round(100 * total / students.length)
  return <div className="roll">
    <div>
      <div className="meter" role="status">
        <svg viewBox="0 0 110 110" aria-hidden="true">
          <circle cx="55" cy="55" r="48" />
          <circle cx="55" cy="55" r="48" pathLength="100" strokeDasharray="100" strokeDashoffset={100 - percent} />
        </svg>
        <strong>{percent}%</strong><p>{total} / {students.length} present</p>
      </div>
      <button className="text-link" onClick={() => setReport(!report)}>{report ? "Edit attendance" : "View report"} <ArrowRight size={16} /></button>
    </div>
    {report ? <div className="report">
      <h3>Class report</h3>
      {[true, false].map(value => <p key={String(value)}><strong>{value ? "Present" : "Absent"}</strong>
        {students.filter((_, i) => present[i] === value).join(", ") || "None"}</p>)}
    </div> : <div>{students.map((name, i) => <label className="sample-row" key={name}>
      {name}<span>{present[i] ? "Present" : "Absent"}
        <input type="checkbox" aria-label={name + " present"} checked={present[i]}
          onChange={() => setPresent(present.map((current, j) => j === i ? !current : current))} />
      </span>
    </label>)}</div>}
  </div>
}

const columns = ["To do", "In progress", "Done"]

function Board() {
  const [tasks, setTasks] = useState([
    { title: "Write API tests", stage: 0 }, { title: "Review pull request", stage: 1 }, { title: "Design sign-in", stage: 2 },
  ])
  const done = tasks.filter(task => task.stage === 2).length
  function add(event) {
    event.preventDefault()
    const field = event.currentTarget.elements.task
    if (!field.value.trim()) return
    setTasks([...tasks, { title: field.value.trim(), stage: 0 }])
    field.value = ""
  }
  function move(id, stage) {
    setTasks(tasks.map((task, i) => id === i ? { ...task, stage } : task))
  }
  return <>
    <div className="board-tools">
      <form onSubmit={add}>
        <input aria-label="New task" placeholder="New task" name="task" maxLength={50} required />
        <button className="button"><Plus size={16} />Add</button>
      </form>
      <span role="status"><Check size={16} /> {done} / {tasks.length} complete</span>
    </div>
    <div className="board">
      {columns.map((name, stage) => <div key={name} onDragOver={e => e.preventDefault()}
        onDrop={e => {
          e.preventDefault()
          const id = e.dataTransfer.getData("application/x-task")
          if (id) move(Number(id), stage)
        }}>
        <strong>{name}</strong>
        {tasks.map((task, i) => task.stage === stage &&
          <label key={i} draggable onDragStart={e => e.dataTransfer.setData("application/x-task", String(i))}>
            {task.title}
            <select aria-label={"Move " + task.title} value={stage} onChange={e => move(i, Number(e.target.value))}>
              {columns.map((col, idx) => <option key={idx} value={idx}>{col}</option>)}
            </select>
          </label>)}
      </div>)}
    </div>
  </>
}

const samples = {
  speakmate: ["Practise a conversation", Tutor],
  hireorbit: ["Update the hiring pipeline", Pipeline],
  attendify: ["Take attendance", RollCall],
  sprintboard: ["Move tasks across the board", Board],
}

export default function ProjectDemos({ project }) {
  const [round, setRound] = useState(0)
  const [name, Example] = samples[project.id]
  return <section className="example">
    <div className="example-head">
      <div><p className="kicker">Interactive example · Sample data</p><h2>{name}</h2></div>
      <button className="text-link" onClick={() => setRound(round + 1)}><RotateCcw size={16} /> Reset</button>
    </div>
    <Example key={round} />
  </section>
}
