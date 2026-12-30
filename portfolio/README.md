# Dnyaneshwar Algule · Inside the Engineer

A Next.js portfolio with TypeScript, React, React Three Fiber, React Flow, CSS animations and native View Transitions. The Next.js project root is `portfolio`. The optional Java service lives in `portfolio/backend`.

## Run the website

Use Node.js 24 from the `portfolio` directory.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Use `npm run lint` to check the source and types. Run `npm run build` before `npm start` or `npm test`. The test suite launches its own production server on port 4192. Use `npx playwright install chromium` or set `$env:PORTFOLIO_BROWSER = "chrome"` in PowerShell for an installed Chrome browser.

## Explore

- Professional mode gives a concise overview. Engineer opens technical case studies, the skills map and the technical résumé. Explorer opens the rotating model and skills network. The header remembers your theme and mode.
- Choose Explore in 3D to rotate the assembly, separate its six layers or jump from a layer to its project walkthrough or technical skills. The static view works without WebGL.
- Ctrl or Cmd + K opens quick navigation. Take a tour offers a pausable introduction. Use the footer to reduce motion.
- Each project has a live link, public landing page captures for desktop, tablet and mobile, a local example and a Developer view. Choose **See inside** to follow a sample through its architecture. Return to the demo to continue with the same local state. Try `/projects/hireorbit?view=developer&step=3#example` for the ownership check. Attendify labels the archive interaction as a design experiment because the public service currently removes attendance links when deleting students.
- Ask DA retrieves approved answers from `src/data/answers.ts`. Session history stays in the current tab. The default matches a project and a topic, including follow-up questions. For optional model-assisted retrieval, configure `ASSISTANT_CHAT_URL`, `ASSISTANT_KEY` and `ASSISTANT_MODEL` on the server. The endpoint must accept chat completions and return a message containing a record index. When enabled it receives unmatched questions and the approved answer set. Only approved text and links can be displayed.
- Edit the profile in `src/data/profile.js` and case studies in `src/data/Projects.js`. Keep `public/resume.pdf`, `public/portrait.webp`, `public/projects` and `public/social.jpg` in sync. The résumé at `/resume` includes print styles. GitHub activity has a curated fallback.

## Engineering Lab

Use Java 17 and Maven 3.9. From the website directory run

```sh
mvn -f backend/pom.xml package
java -jar backend/target/lab-1.0.0.jar
```

The service binds to 127.0.0.1 on port 8086. The API description is at `/openapi.json`. With no database settings it uses in-memory H2. To use a dedicated PostgreSQL lab database, set `LAB_DATABASE_URL` to its JDBC URL, plus `LAB_DATABASE_USER` and `LAB_DATABASE_PASSWORD`. The service creates the demo table. Each sample uses an allowlisted role and a rolled-back transaction.

Next development connects to the local service by default. For production, host the backend separately with the supplied Dockerfile and set the Next.js server variable `LAB_URL` to its origin. The lab shows when a service is configured and labels simulated results separately. The animation illustrates the request stages. To test input validation, open `/lab?scenario=invalid` and send the example. It should stop at the portfolio API with HTTP 400. Deploy the Next.js app from `portfolio` with the Next.js framework preset.

## Email

By default the contact form prepares a draft in the visitor’s email app. To enable direct delivery, set `RESEND_API_KEY` and `CONTACT_FROM` on the server and set `NEXT_PUBLIC_CONTACT_DELIVERY=true` before building. The inbox is fixed. The app checks configuration before offering direct delivery. A copyable draft remains available if delivery fails. Configure host rate limits for public APIs before enabling paid services. Never expose secrets in public variables or commit local environment files.

## Portrait

The original photo is preserved at `src/assets/profile.png`. The full-color portrait with the black suit, burgundy tie and cream wall is saved at `src/assets/black-suit.png`. Home, About, the guided tour and the résumé use the same colour photo at `public/portrait.webp`.

<details>
<summary>Portrait prompts for the built-in ImageGen tool</summary>

Initial wardrobe edit using the original photo

Use case: identity-preserve. This is a tightly constrained wardrobe-only edit of the attached ORIGINAL vertical selfie. Treat everything except the blue shirt as protected. Retain the original portrait's exact dimensions and composition (vertical 800:1301 aspect ratio), same camera distance, same face size and placement, headroom, pose and body proportions. Keep the ENTIRE original background exactly unchanged: the plain cream/beige wall, same colors, lighting gradient, the original small ceiling edge/seam at top, no additions. Do NOT invent any office, studio, window, plant, backdrop, scenery, blur or light source. Preserve the person exactly as photographed in this source: reuse his actual face, skin, expression, eyes, rectangular glasses, reflections, hair, beard, jaw, ears and neck. No face regeneration or grooming, no skin retouching, no new hairstyle, no smoothing, no skin lightening, no change to light or exposure. Replace ONLY the blue collared shirt from the neck down with real everyday formal clothes: a properly tailored dark navy business suit jacket with matte fine wool weave, classic notched lapels, a crisp white cotton dress shirt and neatly knotted muted medium blue woven silk necktie. Natural, understated professional look. Match the subject's exact shoulder slope and the perspective of this same phone camera. Include natural folds, understated seams, slightly asymmetric fabric drape and physically correct soft contact shadows under his chin, white collar, tie and lapels. Match the source phone photo's softness, resolution, noise, warm indoor daylight from the right and slightly darker left side on the new clothes. Do not turn this into a glossy studio portrait. It should look like he wore a real well-fitting suit when taking this very same photo against his own wall. Keep full natural colors. No text, no watermark, no extra objects.

Final suit and tie edit using the first result

Use case: identity-preserve. Edit only the suit and necktie of the supplied full-color portrait. Keep everything else the same. Dress him in a truly BLACK tailored business suit jacket, black rather than navy or charcoal. Matte fine black wool with subtly visible weave, clean notched lapels lying flat, correct shoulders and realistic drape, with gentle warm highlights on the fabric where the room light falls. Keep the crisp white cotton shirt, make the two collar points clean and even. Replace the blue tie with a classic formal deep burgundy wine-red silk necktie with a very subtle woven texture and low satin sheen. Make it neatly and properly tied with a proportional, symmetrical half-Windsor knot, tight up to the collar with NO gap above it. A small natural dimple just below the knot. The tie hangs straight down the center of the shirt, correctly proportioned in width and with believable fabric folds. No accessories. Preserve the existing person's EXACT face, expression, brown skin tone, eye color, glasses with reflections, facial hair, hair, head position and neck unchanged. Preserve the existing warm cream wall with ceiling seam and actual indoor light, perspective, camera distance and vertical framing. This must look like a genuine everyday color photo taken in the same room with the same phone. Do not regenerate or retouch the face, do not change the background, do not stylize or desaturate. Full realistic color throughout. No black-and-white treatment. No text or logos.

</details>

## Illustration assets

The built-in ImageGen tool generated the six-layer poster in `public/assembly.webp` and the four project illustrations in `public/projects/*-art.webp`. The interactive assembly uses independent geometry in `src/components/Model.tsx`.

<details>
<summary>ImageGen prompts for the studio and project covers</summary>

### Exploded computer system

```text
Square transparent isolated asset. Create a single very high-end photoreal 3D industrial design sculpture of an exploded stacked computer system as a hero asset for a software engineer's portfolio. Three-quarter isometric view from above at 24 degrees. Vertically aligned, floating apart with clear air gaps, like a premium exploded diagram. Six parallel thin rounded-square layers of varying thickness, corners facing the viewer. The three major layers have identical size and orientation, punctuated with three finer internal layers. Top layer beautiful glossy vivid deep ELECTRIC COBALT BLUE translucent thick precision cut optical glass with elegant catchlights and subtle tiny etched fine geometric chip traces, and centered large minimal crisp white coding glyph </> etched into the glass. One thin perfectly clear crystal wafer below. Then a beautiful CNC milled silver titanium chassis, exposed metal screw heads and connectors. In the center an intricate dark graphite printed circuit board with shiny soft gold tracing, raised central silicon processor, copper contacts, fine rows of pins and miniature components. Lower layer a second luminous cobalt blue thick glass wafer with polished beveled edges, encased in refined clear glass details. Bottom a substantial precisely machined metallic brushed silver base plate with intricate ventilation slits, screws, a single tiny blue status light. Keep a luxurious minimal overall silhouette. Balanced industrial details, visible bright gaps between layers. The dominant impression is a floating engineered artifact of pure blue glass, black and polished silver. Soft bright studio lighting from upper left, dramatic contrast, specular highlights, extremely realistic ray tracing, refractive and reflective glass, premium commercial tech product photography, ultra sharp and detailed. Center on a fully transparent background with no surrounding elements, no backdrop, no floor. Show entire sculpture clearly isolated, no cropping, fills 94% canvas. No letters, labels, captions, lines, branding, borders, watermarks or human elements.
```

### Project cover sheet

```text
Create a single precisely aligned 2 by 2 sprite sheet of four different beautiful wide project cover illustrations, overall landscape 3:2 ratio. EXACTLY four full-bleed rectangular quadrants of equal width and height. The vertical split and horizontal split are exactly at the center. No gutters or borders, no whitespace, panels run edge to edge. No typography, no letters and no watermarks. These are polished 3D product illustrations for a software developer's project gallery. Each cell shows one large dimensional object centered in the frame, filling 70% of its height with breathing room and a rich atmospheric gradient color all around, with soft contact shadows, realistic bevels, light rays, high-end Octane render. Top left: an iridescent purple-blue glossy sphere with a white luminous vertical audio waveform symbol on it, thin rippling neon audio wave lines emanating on both sides against a rich deep VIOLET backdrop. Top right: a sharply folded bright white and light blue paper airplane launching diagonally upwards through thin glowing elliptical orbit lines around a luminous small blue planet, deep saturated COBALT BLUE background, a few stars. Bottom left: a mint-green 3D desk calendar with silver binding rings and white grid, a round glowing green check mark badge in front, moody deep EMERALD background. Bottom right: layered dimensional vertical lavender, coral orange and pale yellow task-board panels with little checkboxes and small bars on them, floating side by side at a slight diagonal angle, warm deep burnt ORANGE background. High contrast, tactile, playful, consistent scale and style, premium and minimal. Absolutely no text, UI, words, numbers, labels, captions or logos on any of the four illustrations.
```

</details>
