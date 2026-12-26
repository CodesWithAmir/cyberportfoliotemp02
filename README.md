# Muhammad Amir — Security Operations Portfolio

A high-end minimalist SecOps portfolio built with Next.js (App Router), TypeScript, Tailwind CSS v4, Lenis, a procedural 3D network backdrop powered by React Three Fiber, drei, and GSAP ScrollTrigger, a Classified System Dossiers projects section, and an interactive CLI terminal footer.

## Design system

| Token | Value | Utility |
| --- | --- | --- |
| Deep obsidian | `#0A0A0C` | `bg-obsidian` |
| Surface | `#111216` | `bg-surface` |
| Border | `#1F2229` | `border-line` |
| Off-white text | `#EDEDED` | `text-paper` |
| Signal Crimson | `#E11D48` | `bg-signal`, `text-signal` |

- **Headings and body:** Space Grotesk (`font-heading`, `font-sans`)
- **Metadata and labels:** JetBrains Mono (`font-mono`)
- **Background:** fixed 4% opacity micro-grid (`body::before` in `src/app/globals.css`) with a client-only 3D lattice layer on top (`z-[1]`)
- **Motion:** CSS transitions/animations (`transform` and `opacity` only), GPU-instanced WebGL driven by scroll progress, everything capped with `prefers-reduced-motion`

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

For production metadata, set your public URL:

```bash
# .env.local
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

On Vercel this is optional: the metadata base automatically falls back to `VERCEL_PROJECT_PRODUCTION_URL` (production) or `VERCEL_URL` (previews) when `NEXT_PUBLIC_SITE_URL` is not set.

### Vercel deployment

- `vercel.json` pins the project to the `nextjs` framework with `npm ci` and `next build`, so the deployment is correct even if the Vercel project was first imported before any Next.js code existed (an "Other" framework preset fails with "No Output Directory named 'public' found").
- `package.json` declares `"engines": { "node": "22.x" }`, matching the runtime the build is verified on.
- Node.js 22.24+ / npm 10+, `npm ci` and `npm run build` pass from a clean clone on both Linux and Windows.
- No environment variables are required to deploy.

## 3D background

The backdrop is a decorative, fully procedural WebGL scene — no external `.glb` models, textures, environment maps, or post-processing.

- **Geometry (`src/lib/network-lattice.ts`):** four seeded lattice clusters (57 jittered grid nodes each) spaced along the camera path, connected by axis edges, selective face diagonals, and bridge edges between clusters. Every edge is packed into a single `LineSegments` buffer with per-vertex colors that warm toward crimson near pulses.
- **Materials (`src/components/network-scene.tsx`):** one `InstancedMesh` draws all metallic icosahedron nodes; twelve crimson `#E11D48` pulse nodes (three per cluster) each pair a breathing core with two additive sonar rings wrapped in a drei `<Billboard>`. Exponential fog blends the far lattice into the obsidian page.
- **Scroll-driven camera:** `src/components/network-background.tsx` creates a full-page GSAP `ScrollTrigger` (kept in sync with Lenis) and writes scroll progress to a ref. `FlightCamera` interpolates camera position, aim, roll, and FOV between four stations across three equal legs with smootherstep plus damping. Stations map to **Hero → Capabilities → Projects → Contact**. Tall/narrow viewports (aspect < 0.82) use their own compact stations.
- **Performance & input:** DPR is capped at `[1, 1.5]`, pulse animation is transform/scale-only, and the canvas, host, and layer all use `pointer-events: none` so every link, button, card, and terminal input stays clickable. The scene mounts client-side only via `dynamic(..., { ssr: false })`.
- **Readability:** a `.scene-vignette` edge falloff and `.scene-shade` obsidian pool sit over the canvas. The layer also eases down to roughly two-thirds opacity while the capabilities list and project dossiers are being read (starting at ~24% scroll, returning from ~78–88%), then comes back at full strength for the contact section and terminal footer.
- **Reduced motion:** under `prefers-reduced-motion: reduce` no ScrollTrigger is created, the canvas switches to `frameloop="demand"` at the static hero pose, and pulse rings stop animating.

## Projects: Classified System Dossiers

`src/components/projects.tsx` renders three case-file cards from `site.projects.dossiers`:

| File | Dossier | Classification | Repo |
| --- | --- | --- | --- |
| 01 / `NSH-01` | NotesHub | Academic notes library (moderated uploads, admin review queue) | `github.com/CodesWithAmir/NotesHub` |
| 02 / `SYN-02` | Syntax Universe | Coding practice platform | `Source // on request` (no public repo) |
| 03 / `SFT-03` | Softling | Digital gifts platform (interactive full-screen gifts, 7-day expiring links) | `github.com/CodesWithAmir/Softling` |

- **3D hover tilt (`src/components/tilt-card.tsx`):** pointer-driven tilt up to ~4.2° / 5.4° with a −4px lift and a radial spotlight (`.dossier-glare`) that tracks the cursor. Motion is smoothed on a single rAF loop and released cleanly (inline transform and CSS variables removed) on pointer leave. It only activates for fine, hovering pointers and never under reduced motion, so touch devices get plain cards.
- **Text-decode reveal (`src/components/decode-text.tsx`):** section title lines and dossier names scramble through glyphs left to right, then lock back to the final text when they enter the viewport (one-shot `IntersectionObserver`). The server renders the readable text, the scramble updates a single text node in place, and reduced motion skips straight to `data-decode-state="done"`. Card names show a blinking crimson block caret while decoding.

## Interactive CLI footer

`src/components/site-footer.tsx` wraps `<Terminal />` (`src/components/terminal.tsx`) above the copyright bar. The terminal is a real client component, not an image or decorative mock.

| Command | Output |
| --- | --- |
| `help` | Clickable list of all commands with notes |
| `whoami` | Name, role, handle/study line, and availability |
| `projects` | All three dossiers with stack/focus tags, repo links (or `repo: on request`), and a jump link to `#projects` |
| `skills` | Capability index built from `site.capabilities` |
| `socials` | Verified channels (Email, GitHub, LinkedIn, X, Instagram, YouTube) as real links |
| `clear` | Wipes the scrollback to a single hint line |

- Commands are case-insensitive; unknown input prints `✗ command not found: <cmd>` plus a hint.
- `ArrowUp` / `ArrowDown` browse previously entered commands; submitting resets the history cursor.
- Clicking the terminal panel focuses the input unless you hit a link, button, or have text selected; clicking a command in the `help` output runs it.
- Output is a `role="log" aria-live="polite"` region with its own scrollback (`overscroll-contain` and `data-lenis-prevent` so Lenis doesn't hijack wheel/touch inside it) that auto-scrolls to the newest entry.
- The input uses 16px type on mobile to avoid iOS zoom, and the panel has no horizontal overflow down to 320px.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript without emitting |

## Structure

```text
src/
  app/
    globals.css            Theme tokens, 4% micro-grid, motion primitives, scene scrims
    layout.tsx             Fonts, metadata, Lenis provider, 3D background layer, skip link
    page.tsx               Home page composition (Hero → Capabilities → Projects → Contact, then footer)
    not-found.tsx          Branded 404
    opengraph-image.tsx    Generated social share card
    icon.svg               Branded favicon
  components/
    site-header.tsx        Responsive floating navbar + mobile menu + scroll spy
    hero.tsx               Hero copy and layout shell
    signal-panel.tsx       2D signal field visual inside the hero shell
    network-background.tsx Fixed 3D layer, ScrollTrigger progress, presence window, reduced-motion gate
    network-scene.tsx      R3F canvas, four-station flight camera, instanced lattice, pulse nodes
    capabilities.tsx       Below-the-fold capabilities list
    projects.tsx           Classified System Dossiers section (archive strip + dossier grid)
    tilt-card.tsx          rAF pointer tilt wrapper with cursor-tracked glare
    decode-text.tsx        IntersectionObserver text-decode reveal
    contact-section.tsx    Direct email contact card
    terminal.tsx           Interactive CLI terminal (command resolver, history, scrollback)
    site-footer.tsx        Footer shell rendering the terminal + copyright bar
    reveal.tsx             IntersectionObserver scroll reveal
    smooth-scroll.tsx      Lenis root setup
    brand-mark.tsx         Monogram
  lib/
    site.ts                Copy, navigation, dossiers, socials, and contact details
    network-lattice.ts     Seeded procedural cluster, edge, and pulse generator
vercel.json                Vercel framework/install/build settings
```

## Editing content

All copy, navigation items, capabilities, project dossiers, social links, and the contact email live in `src/lib/site.ts` — the Projects section and the terminal both read from it, so adding a dossier or social there updates both. Colors, fonts, the grid, dossier/tilt/decode/terminal styles, and animation curves live in `src/app/globals.css`.

## Notes

- Lenis handles wheel smoothing, anchor scrolling, and respects `prefers-reduced-motion` automatically.
- The hero's 2D signal panel remains a separate in-flow visual; the 3D lattice lives behind all content as a fixed backdrop and never intercepts input.
- `three` is pinned to `^0.182.x` because Three r183+ deprecates `THREE.Clock`, which React Three Fiber still instantiates and which logs a console warning on newer releases. Revisit once R3F ships `THREE.Timer` support.
- Contact email and name were sourced from the local Git configuration. Update them in `src/lib/site.ts` if needed.
- Project and social links are real and were sourced from the local repositories' Git remotes (`NotesHub`, `Softling`) and the local `CodesWithAmir` profile README. Syntax Universe has no public repository on hand, so its dossier intentionally shows `Source // on request` and its tags describe focus areas rather than a stack.
