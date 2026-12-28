import type { AppProps } from "next/app"
import Head from "next/head"
import { useEffect } from "react"
import { MotionConfig, motion } from "motion/react"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import { restorePreferences, useStudio } from "../store"
import { pages, person, github } from "../data/profile"
import projects from "../data/Projects"
import "../index.css"

const site = "https://dnyaneshwar-algule.vercel.app"

export default function Studio({Component, pageProps, router}: AppProps) {
  const path = router.pathname === "/projects/[id]" ? "/projects/" + pageProps.id : router.pathname
  const page = pages.find(p => p.path === path)
  const project = projects.find(p => path === "/projects/" + p.id)
  const title = path === "/" ? person.name + " | " + person.role + " in Pune" :
    (project?.title || page?.name || "Page not found") + " — " + person.name
  const detail = project?.summary || page?.description || title
  const { still, toggleMotion, mode } = useStudio()
  useEffect(restorePreferences, [])
  useEffect(() => {
    const legacy = pages.find(p => "#" + p.name.toLowerCase() === location.hash)
    if (path === "/" && legacy) void router.replace(legacy.path)
    document.getElementById("main")?.focus({preventScroll:true})
  }, [path]) // eslint-disable-line react-hooks/exhaustive-deps

  return <MotionConfig reducedMotion={still ? "always" : "never"}>
    <Head>
      <title>{title}</title>
      <meta name="description" content={detail} />
      <meta property="og:title" content={title} />
      <meta property="og:type" content="website" />
      <meta property="og:description" content={detail} />
      <meta property="og:image" content={site + (project ? "/projects/" + project.id + "-art.webp" : "/social.jpg")} />
      <meta name="twitter:card" content="summary_large_image" />
      <link rel="canonical" href={site + path} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
        "@context":"https://schema.org","@type":"Person", name:person.name, jobTitle:person.role, url:site, sameAs:[github,person.linkedin],
      })}}/>
    </Head>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navbar />
    <main tabIndex={-1} id="main">
      <motion.div className="page" key={path} initial={still ? false : {opacity:0.4,y:mode==="Explorer"?32:12}}
        animate={{opacity:1,y:0}} transition={{duration:still?0:.42,ease:[.22,.68,.25,1]}}>
        <Component {...pageProps} />
      </motion.div>
    </main>
    <Footer still={still} toggleMotion={toggleMotion} />
  </MotionConfig>
}
