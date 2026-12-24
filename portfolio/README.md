# Dnyaneshwar Algule · Portfolio

A React and Vite portfolio for a Java full stack developer in Pune. The site uses React Router for four project pages, Tailwind's base styles, scoped CSS and locally hosted variable fonts. Desktop and phone previews are captures of the public project demos. The SpeakMate AI illustration and request walkthrough explain the work without showing private team screens or contacting a model.

## Development

Use Node.js 24 and run these commands from the `portfolio` directory.

```sh
npm ci
npm run dev
```

- `npm run lint` checks the source.
- `npm run build` writes the static client to `dist`.
- `npm run preview` previews the compiled client.
- `npx playwright install chromium` installs the default test browser. To use installed Chrome instead, set `$env:PORTFOLIO_BROWSER = "chrome"` in PowerShell.
- `npm test` starts an isolated server on port 4192 for browser, responsive layout, accessibility and mocked email tests.

## Content

- Edit the public identity, links, education and certifications in `src/data/profile.js`.
- Edit case studies, links and request flows in `src/data/Projects.js`. Preview images are in `public/projects`. Skill links reference the projects in `src/components/Skills.jsx`.
- Replace `public/resume.pdf` for both the preview and download.
- Keep `index.html`, `public/sitemap.xml` and `public/robots.txt` in sync if the public domain changes. The social preview is `public/social.jpg`.
- Ctrl or Cmd + K opens quick navigation. Arrow keys, Enter and Escape work in the command search.
- GitHub activity fetches the most recently pushed public repositories on approach to the section. The browser caches the results for one hour and shows curated repository links when the API cannot be reached.

## Hosting and email

The Vercel project root is `portfolio`. The rewrite in `vercel.json` serves the React client on direct project links. Other static hosts need an equivalent fallback for project pages.

By default, the form prepares a draft in the visitor’s email app. The visitor sends the message there. No credentials are required.

For optional direct delivery on Vercel, set `RESEND_API_KEY` and `CONTACT_FROM` (an approved Resend sender) as server-only environment variables. Set `VITE_CONTACT_DELIVERY=true` at build time to enable the client integration. The recipient is fixed to the portfolio owner's email. The function validates input and includes a honeypot field. Consider configuring host-level rate limiting for `/api/contact` before enabling direct delivery. Never prefix an API key with `VITE_`. Standard Vite development and preview servers do not run Vercel functions.

## Portrait

The original photo is preserved at `src/assets/profile.png`. The full-color portrait with the black suit, burgundy tie and cream wall is saved at `src/assets/black-suit.png`. The homepage and social preview use the smaller `black-suit.webp` version.

<details>
<summary>Portrait prompts for the built-in ImageGen tool</summary>

Initial wardrobe edit using the original photo

Use case: identity-preserve. This is a tightly constrained wardrobe-only edit of the attached ORIGINAL vertical selfie. Treat everything except the blue shirt as protected. Retain the original portrait's exact dimensions and composition (vertical 800:1301 aspect ratio), same camera distance, same face size and placement, headroom, pose and body proportions. Keep the ENTIRE original background exactly unchanged: the plain cream/beige wall, same colors, lighting gradient, the original small ceiling edge/seam at top, no additions. Do NOT invent any office, studio, window, plant, backdrop, scenery, blur or light source. Preserve the person exactly as photographed in this source: reuse his actual face, skin, expression, eyes, rectangular glasses, reflections, hair, beard, jaw, ears and neck. No face regeneration or grooming, no skin retouching, no new hairstyle, no smoothing, no skin lightening, no change to light or exposure. Replace ONLY the blue collared shirt from the neck down with real everyday formal clothes: a properly tailored dark navy business suit jacket with matte fine wool weave, classic notched lapels, a crisp white cotton dress shirt and neatly knotted muted medium blue woven silk necktie. Natural, understated professional look. Match the subject's exact shoulder slope and the perspective of this same phone camera. Include natural folds, understated seams, slightly asymmetric fabric drape and physically correct soft contact shadows under his chin, white collar, tie and lapels. Match the source phone photo's softness, resolution, noise, warm indoor daylight from the right and slightly darker left side on the new clothes. Do not turn this into a glossy studio portrait. It should look like he wore a real well-fitting suit when taking this very same photo against his own wall. Keep full natural colors. No text, no watermark, no extra objects.

Final suit and tie edit using the first result

Use case: identity-preserve. Edit only the suit and necktie of the supplied full-color portrait. Keep everything else the same. Dress him in a truly BLACK tailored business suit jacket, black rather than navy or charcoal. Matte fine black wool with subtly visible weave, clean notched lapels lying flat, correct shoulders and realistic drape, with gentle warm highlights on the fabric where the room light falls. Keep the crisp white cotton shirt, make the two collar points clean and even. Replace the blue tie with a classic formal deep burgundy wine-red silk necktie with a very subtle woven texture and low satin sheen. Make it neatly and properly tied with a proportional, symmetrical half-Windsor knot, tight up to the collar with NO gap above it. A small natural dimple just below the knot. The tie hangs straight down the center of the shirt, correctly proportioned in width and with believable fabric folds. No accessories. Preserve the existing person's EXACT face, expression, brown skin tone, eye color, glasses with reflections, facial hair, hair, head position and neck unchanged. Preserve the existing warm cream wall with ceiling seam and actual indoor light, perspective, camera distance and vertical framing. This must look like a genuine everyday color photo taken in the same room with the same phone. Do not regenerate or retouch the face, do not change the background, do not stylize or desaturate. Full realistic color throughout. No black-and-white treatment. No text or logos.

</details>
