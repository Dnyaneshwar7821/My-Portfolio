import { Maximize2 } from "lucide-react"
export function ProjectVisual({project,device}) {
  const src = "/projects/" + project.id + (device==="desktop" ? "" : "-" + device) + ".webp"
  const [width,height] = { desktop:[1440,950], tablet:[820,1100], mobile:[780,1688] }[device]
  return <div className={"preview " + project.id + " " + device}>
    <div className="frame">
      <img src={src} fetchPriority="high" width={width} height={height} alt={project.title + " " + device + " landing page"} />
    </div>
    <a className="enlarge" href={src} target="_blank" rel="noreferrer" aria-label="Open full-size preview in a new tab"><Maximize2 size={19} /></a>
  </div>
}
