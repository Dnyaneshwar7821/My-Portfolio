import { useEffect, useRef, useState } from "react"
import { FaGithub } from "react-icons/fa6"
import { ArrowUpRight, Star } from "lucide-react"
import { github, person } from "../data/profile"
import projects from "../data/Projects"

const fallback = projects.filter(p => p.github).map(p => ({ name: p.title, html_url: p.github }))
const cacheKey = "github-repos-" + person.github

async function recent(signal) {
  try {
    const cache = JSON.parse(localStorage.getItem(cacheKey))
    if (cache && Date.now() - cache.time < 3600000) return cache.items
  } catch { /* Use the network if local storage is unavailable. */ }
  const res = await fetch("https://api.github.com/users/" + person.github + "/repos?sort=pushed&per_page=30", {
    signal, credentials: "omit",
  })
  if (!res.ok) throw new Error("Unavailable")
  const items = (await res.json()).filter(r => !r.fork && r.pushed_at).slice(0, 3)
  if (!items.length) throw new Error("Empty repository list")
  try { localStorage.setItem(cacheKey, JSON.stringify({ time: Date.now(), items })) } catch { /* Optional cache */ }
  return items
}

export default function GithubActivity() {
  const box = useRef(null)
  const [repos, setRepos] = useState(null)
  useEffect(() => {
    const controller = new AbortController()
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      recent(controller.signal).then(setRepos).catch(() => { /* Keep curated repositories. */ })
    }, { rootMargin: "280px" })
    observer.observe(box.current)
    return () => { observer.disconnect(); controller.abort() }
  }, [])
  return <section className="github-block" ref={box}>
    <div className="github-head">
      <h2><FaGithub />{repos ? "Recently pushed" : "Code on GitHub"}</h2>
      <a href={github} target="_blank" rel="noreferrer" className="text-link">@{person.github} <ArrowUpRight size={17} /></a>
    </div>
    {(repos || fallback).map(repo => <a className="repo" key={repo.name} href={repo.html_url} target="_blank" rel="noreferrer">
      <strong>{repo.name}</strong>
      {repo.pushed_at && <>
        <span>{repo.language}</span>
        <span><Star size={14} /> {repo.stargazers_count}</span>
        <span>{new Date(repo.pushed_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
      </>}
      <ArrowUpRight size={18} />
    </a>)}
  </section>
}
