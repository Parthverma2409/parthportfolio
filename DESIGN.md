# Design handoff

How this site is put together, so you can change it without breaking the look.

## Idea

A thermal camera pointed at AI agents. The page is cold (navy, periwinkle) until something deserves attention, and then it gets hot (amber). The planet on the home page works the same way: particles are cold blue until your cursor disturbs them, then they heat through magenta to amber and cool back down.

Rule of thumb: if you reach for amber, ask "is this the one thing on screen that should be hot?"

## Colour tokens (`src/app/globals.css`, `:root`)

| Token | Value | Use |
|---|---|---|
| `--bg` | `#0d1120` | Page background (night navy, never pure black) |
| `--surface` | `#141a2e` | Tables, cards, hover rows |
| `--surface-2` | `#1a2140` | Hover on surfaces |
| `--line` / `--line-2` | periwinkle at 14% / 26% | Rules and borders |
| `--text` | `#eceff8` | Headings, key text |
| `--text-2` | `#bcc3dc` | Body copy |
| `--muted` | `#8a93b4` | Labels, meta (passes AA on `--bg`) |
| `--accent` | `#ffb547` | Heat. Primary button, active nav, results, links in prose |
| `--cold` | `#8d9bff` | "In progress" status, research-question markers |
| `--hot` | `#ff5d73` | Only for failures and leaks |
| `--pass` | `#6fdcb0` | Only for passes and "shipped" |

Particle colours live in the vertex shader in `src/components/ParticleField.jsx` (`coldDeep`, `coldPale`, `magenta`, `amber`).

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
