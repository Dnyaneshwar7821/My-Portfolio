import { Html, Head, Main, NextScript } from "next/document"

const preferences = `
  const prefs = document.documentElement.dataset;
  prefs.motion = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'off' : 'on';
  prefs.theme = 'light';
  try {
    if (localStorage.theme === 'dark') prefs.theme = 'dark';
    if (localStorage.motion === 'off') prefs.motion = 'off';
  } catch {}
`

export default function Document() {
  return <Html lang="en">
    <Head>
      <link rel="icon" href="/favicon.svg" />
      <meta name="theme-color" content="#f8f9fb" />
    </Head>
    <body>
      <script dangerouslySetInnerHTML={{ __html: preferences }} />
      <Main /><NextScript />
    </body>
  </Html>
}
