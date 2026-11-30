# Design handoff

How this site is put together, so you can change it without breaking the look.

## Idea

Ink and signal. The page is violet-tinted ink, quiet and structural, and chartreuse is the signal: it marks the one thing on screen that matters. The planet works the same way: particles sit cold and violet until your cursor disturbs them, then they heat through electric violet to chartreuse and settle back.

Rule of thumb: if you reach for chartreuse, ask "is this the one thing on screen that should light up?" Everything else is violet or grey.

Depth comes from three quiet layers: a very fine film grain over the whole page, a soft violet light at the top of every page, and a dot grid behind page titles.

## Colour tokens (`src/app/globals.css`, `:root`)

| Token | Value | Use |
|---|---|---|
| `--bg` | `#08070d` | Page background (ink with a violet undertone, never pure black) |
| `--surface` | `#110f1a` | Tables, cards, hover rows |
| `--surface-2` | `#181524` | Hover on surfaces |
| `--line` / `--line-2` | violet at 11% / 22% | Rules and borders |
| `--text` | `#efedf6` | Headings, key text |
| `--text-2` | `#c4c0d6` | Body copy |
| `--muted` | `#8f8aa8` | Labels, meta (passes AA on `--bg`) |
| `--accent` | `#c8f25a` | Signal. Primary button, active nav, results, newest log entry, section ticks |
| `--accent-2` | `#dcff80` | Hover on the primary button |
| `--cold` | `#a08bff` | Links, "in progress", research-question markers, timeline dots |
| `--cold-deep` | `#5b45d6` | Background light at the top of pages |
| `--hot` | `#ff6b7a` | Only for failures and leaks |
| `--pass` | `#7fe0b0` | Only for passes and "shipped" |

Particle colours live in the vertex shader in `src/components/ParticleField.jsx`.

## Type

- **Martian Mono** (`--display`, `--mono`): headings, labels, numbers, nav, terminal. It is wide, so keep it short: titles, labels, single lines.
- **Geist Sans** (`--sans`): every paragraph. Never set more than two lines of prose in mono.
- Sizes: page titles `clamp(2.2rem, ..., 3.6rem)`, hero `clamp(2.1rem, ..., 3.9rem)`, body 1rem to 1.1rem, labels .66rem to .76rem.

## Pages

| Route | File | What it holds |
|---|---|---|
| `/` | `src/app/page.jsx` | Particle hero, results table, three selected projects, internship call |
| `/work` | `src/app/work/page.jsx` | All five flagship projects |
| `/work/[slug]` | `src/app/work/[slug]/page.jsx` | One project: story, fact sheet, how it works, prev and next |
| `/projects` | `src/app/projects/page.jsx` | Everything else, each row links out |
| `/about` | `src/app/about/page.jsx` | Bio, right now, experience timeline, tools |
| `/contact` | `src/app/contact/page.jsx` | Email, live Chennai time, what to write about |
| 404 | `src/app/not-found.jsx` | Points back to Work and Home |

All pages are static HTML at build time. three.js only loads on `/`.

## Adding or editing content

Everything you read on the site is in `src/data/site.js`.

- New flagship project: add an object to `cases` (id becomes the URL). `facts` is the fact sheet, `steps` is optional, `links` is optional.
- New smaller project: add a row to `index`.
- New job: add to the top of `log`.
- Hero "now" card: edit `now`.

## Components

- `Hero` and `ParticleField`: the planet. Tuning knobs are the uniforms in `ParticleField.jsx`: `uRadius` (how big the disturbed area is), `uStrength` (how hard it pushes), `uSpring` (how fast it reforms), `uDamping` (how floaty it feels).
- `RunReplay`: the rls terminal. Starts when it scrolls into view.
- `ui.jsx`: `PageHead`, `SectionTitle`, `Status`, `Steps`, `Facts`, `WorkRow`.
- `CommandPalette`: Ctrl or Cmd plus K.

## Motion

One entrance per page (`.page` in CSS), the hero status lines printing once, the planet, and hover feedback. Nothing animates on scroll. Everything respects `prefers-reduced-motion`.

## Writing rules

Only claims that are true and checkable. No em or en dashes. Buttons say what happens ("See the work", "Contact me", "Copy address").
