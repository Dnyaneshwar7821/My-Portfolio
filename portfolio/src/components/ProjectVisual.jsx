import { AudioLines, Maximize2 } from "lucide-react"

function VoiceArt() {
  return <div className="voice-art" aria-label="Illustration of a SpeakMate voice conversation" role="img">
    <div className="ripples" />
    <div className="voice-orb"><AudioLines /></div>
    <div className="sound-wave" aria-hidden="true">
      {Array.from({ length: 76 }, (_, i) =>
        <i key={i} style={{ height: (12 + 86 * Math.sin(i * .14) ** 2 * Math.cos(i * .7) ** 2) + "%", animationDelay: -i * .12 + "s" }} />
      )}
    </div>
    <span className="wordmark">SpeakMate <b>AI</b></span>
  </div>
}

export function ProjectVisual({ project, mobile = false, expandable = false }) {
  if (project.id === "speakmate") return <VoiceArt />
  const src = "/projects/" + project.id + (mobile ? "-mobile" : "") + ".webp"
  return <div className={"preview " + project.id + (mobile ? " mobile" : "")}>
    <div className="frame">
      <img src={src}
        loading="lazy" width={mobile ? 780 : 1440} height={mobile ? 1688 : 950}
        alt={project.title + (mobile ? " mobile" : " desktop") + " landing page"} />
    </div>
    {expandable && <a className="enlarge" href={src} target="_blank" rel="noreferrer"
      aria-label="Open full-size preview in a new tab" title="Open full-size preview"><Maximize2 size={19} /></a>}
  </div>
}
