import type { AppProps } from "next/app"
import Head from "next/head"
import localFont from "next/font/local"
import { useEffect, useRef } from "react"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import { Analytics } from "@vercel/analytics/react"
import { restorePreferences } from "../store"
import { pages, person, github } from "../data/profile"
import projects from "../data/Projects"
import "../index.css"

const body = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
})

const heading = localFont({
  src: "../../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  weight: "300 700",
  display: "swap",
})

const signature = localFont({
  src: "../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",
  style: "italic",
  display: "swap",
  adjustFontFallback: "Times New Roman",
})

const site = "https://dnyaneshwar-algule.vercel.app"

export default function Studio({Component, pageProps, router}: AppProps) {
  const path = router.pathname === "/projects/[id]" ? "/projects/" + pageProps.id : router.pathname
  const page = pages.find(p => p.path === path)
  const project = projects.find(p => path === "/projects/" + p.id)
  const title = path === "/" ? person.name + " | " + person.role + " in Pune" :
    (project?.title || page?.name || "Page not found") + " — " + person.name
  const detail = project?.summary || page?.description || title
  const lastPath = useRef(path)
  useEffect(restorePreferences, [])
  useEffect(() => {
    const legacy = pages.find(p => "#" + p.name.toLowerCase() === location.hash)
    if (path === "/" && legacy) void router.replace(legacy.path)
    if (lastPath.current !== path && !location.hash) {
      document.getElementById("main")?.focus({preventScroll:true})
    }
    lastPath.current = path
  }, [path]) // eslint-disable-line react-hooks/exhaustive-deps

  return <>
    <Head>
      <style>{`
        #__next {
          font-family: ${body.style.fontFamily}, Arial, sans-serif;
          --font: ${heading.style.fontFamily}, Arial, sans-serif;
          --serif: ${signature.style.fontFamily}, Georgia, serif;
        }
      `}</style>
      <title>{title}</title>
      <meta name="description" content={detail} />
      <meta property="og:title" content={title} />
      <meta property="og:type" content="website" />
      <meta property="og:description" content={detail} />
      <meta property="og:image" content={site + (project ? "/projects/" + project.id + ".webp" : "/social.jpg")} />
      <meta property="og:url" content={site + path} />
      <meta property="og:image:alt" content={project ? project.title + " application preview" : person.name + " · " + person.role} />
      <meta name="twitter:card" content="summary_large_image" />
      <link rel="canonical" href={site + path} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
        "@context":"https://schema.org","@type":"Person", name:person.name, jobTitle:person.role, url:site, sameAs:[github,person.linkedin],
      })}}/>
    </Head>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navbar />
    <main tabIndex={-1} id="main">
      <div className="page" key={path}>
        <Component {...pageProps} />
      </div>
    </main>
    <Footer />
    <Analytics />
  </>
}