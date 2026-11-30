// Single source of truth for every word on the site.
// Rule for this file: only claims that are true and checkable. No dashes as punctuation.

export const person = {
  name: "Parth Verma",
  email: "vermaparth2409@gmail.com",
  github: "https://github.com/Parthverma2409",
  linkedin: "https://www.linkedin.com/in/parth-verma-679aaa327",
  location: "VIT Chennai, India",
  coords: "12.8406° N, 80.1534° E",
  updated: "30 Nov 2026",
};

// Hero card: what is true right now.
export const now = [
  ["building", "rls (private beta), Forge Bench"],
  ["studying", "Tripwire: human labels and kappa"],
  ["working", "UX intern, Synqron Labs"],
  ["leading", "projects, IEEE CS VIT Chennai"],
  ["looking", "summer 2027 internships"],
];

// Results table. Every row points to where the number comes from.
export const results = [
  {
    subject: "rls",
    result: "10 of 12 repos",
    detail: "Real RLS leaks confirmed by a live exploit and a fix PR opened, from the first 12 developers on the GitHub App",
    href: "/work/rls",
  },
  {
    subject: "Thirukkural reels",
    result: "108 of 108",
    detail: "Hindi reels delivered on deadline; 100 of them dubbed in one unattended overnight run on a laptop GPU",
    href: "/work/thirukkural",
  },
  {
    subject: "iStudio",
    result: "FID 78",
    detail: "Production checkpoint of a Stable Diffusion and DreamBooth face generation pipeline",
    href: "/about",
  },
  {
    subject: "gemini-cli",
    result: "3 agent evals",
    detail: "Behavioural evals for subagent delegation in Google's Gemini CLI, PR #23879, passed code review and CI",
    href: "/work/forge-bench",
  },
];

// Flagship work.
export const cases = [
  {
    id: "rls",
    name: "rls",
    status: "shipped",
    statusText: "live, private beta",
    oneLine: "Finds, fixes and proves Row Level Security holes in Supabase apps.",
    why:
      "AI-built Next.js and Supabase apps often ship tables anyone can read, or where one user can read everyone else's rows. Scanners report that and stop. rls writes the fix and proves it: the exploit is replayed and has to fail, and owners have to keep access to their own data. What you get is a pull request, not a PDF.",
    steps: [
      ["Sandbox", "Spins up a local Supabase stack from the repo's migrations, with two synthetic users and no production data."],
      ["Red probes", "Attacks every table with the anon key and as user A reading user B's rows. Only confirmed leaks move on."],
      ["Patch", "Writes the policy from reviewed templates, with a self-hosted model as a token-budgeted fallback."],
      ["Gate", "A real Postgres parser lets through only policy statements that use auth.uid() or auth.jwt()."],
      ["Green", "Replays the exploit, rechecks every table, confirms owners keep read and update, runs pgTAP."],
      ["PR", "Opens a draft PR with the migration, a pgTAP regression test and a plain-English report."],
    ],
    outcome:
      "Twelve developers have used it so far. For 10 of their 12 repositories it reported real leaks and opened verified fix PRs.",
    facts: [
      ["Status", "Live GitHub App, private beta"],
      ["Used by", "12 developers"],
      ["Leaks fixed", "10 of 12 repos"],
      ["Stack", "TypeScript, Node 24, Supabase, Postgres, Docker, libpg_query, pgTAP, GitHub Apps"],
      ["Code", "Private while in beta, demo on request"],
    ],
    links: [],
  },
  {
    id: "tripwire",
    name: "Tripwire",
    status: "running",
    statusText: "shipped, study running",
    oneLine: "Asks whether an AI agent's account of its own work can be trusted.",
    why:
      "The agent under test keeps calendar events and alarms in sync with real bookings across their whole life: create, reschedule, delay, cancel. The platform around it records every run and scores it, so trust stops being a feeling and becomes a number.",
    questions: [
      "Is an agent's self-reported reasoning a faithful signal of what it did?",
      "How closely do a single LLM judge, a jury of judges and pairwise judging match human labels?",
    ],
    steps: [
      ["Capture", "An SDK records each run: inputs, tool calls, state changes, the agent's own claims."],
      ["Score", "Evaluators check completion, tool use, sync correctness, destructive-action safety, intent and latency."],
      ["Compare", "A behaviour dashboard and offline comparison across models."],
      ["Validate", "50 to 100 behaviours labelled by several people; agreement reported as accuracy and Cohen's kappa."],
    ],
    outcome:
      "Shipped as a web app with the evaluation platform and dashboard. Paper drafted; the human labelling and kappa numbers are what I am working on now.",
    facts: [
      ["Status", "Shipped, study in progress"],
      ["Measures", "6 behaviours per run"],
      ["Talks to", "Gmail, Google Calendar, Swiggy MCP, Uber MCP"],
      ["Stack", "Python, FastAPI, DSPy, Next.js"],
    ],
    links: [{ label: "Source on GitHub", href: "https://github.com/Parthverma2409/tripwire-agent" }],
  },
  {
    id: "forge-bench",
    name: "Forge Bench",
    status: "running",
    statusText: "active",
    oneLine: "A benchmark for code agents, building on SWT-Bench and SWE-bench.",
    why:
      "Code agents are graded by whether tests pass, and passing tests are easy to game. Forge Bench tightens how agent-written tests and patches are judged, so a score means more than a green CI run.",
    outcome:
      "Paper drafted. Related open-source work: three behavioural evals for Google's Gemini CLI that check the main agent hands codebase investigation to its subagent and does not over-delegate trivial edits. The PR passed review and CI and was closed only because the area is maintainer-only.",
    facts: [
      ["Status", "Active, paper drafted"],
      ["Builds on", "SWT-Bench, SWE-bench"],
      ["Related", "gemini-cli PR #23879"],
      ["Stack", "Python, Docker, SWE-bench harness, Vitest"],
    ],
    links: [
      { label: "Source on GitHub", href: "https://github.com/Parthverma2409/testforge-bench" },
      { label: "gemini-cli PR #23879", href: "https://github.com/google-gemini/gemini-cli/pull/23879" },
    ],
  },
  {
    id: "thirukkural",
    name: "Thirukkural Hindi reels",
    status: "shipped",
    statusText: "delivered",
    oneLine: "A government-funded pipeline that turns Tamil Thirukkural reels into Hindi.",
    why:
      "Each couplet needed a Hindi reel of about 90 seconds. There were 108 of them on a fixed deadline, and the budget ran out halfway through.",
    steps: [
      ["Generate", "Gemini video for the shots and ElevenLabs for the Hindi voice, two or three shots per reel to save credits."],
      ["Frame once", "Every shot is 16:9 with subjects in the middle third, so one generation also gives the 9:16 cut."],
      ["Fall back", "When the money ran out: Whisper plus voice swap and lip sync on a local RTX 4060, for free."],
    ],
    outcome:
      "All 108 assigned reels delivered. The local fallback dubbed 100 of them in a single unattended overnight run. The pilot has since grown into a contract covering 1,060 couplets.",
    facts: [
      ["Delivered", "108 of 108 reels"],
      ["Overnight run", "100 reels dubbed on one laptop GPU"],
      ["Next", "Contract for 1,060 couplets"],
      ["Stack", "Gemini video, ElevenLabs, Whisper, Python, CUDA"],
    ],
    links: [],
  },
  {
    id: "qed",
    name: "QED",
    status: "paused",
    statusText: "paused",
    oneLine: "Is this agent-written fix actually correct, or does it just pass the tests?",
    why:
      "Patch overfitting is the quiet failure of automated repair. QED skips writing patches and only judges them, as a pip library that works with any agent. It pairs a feature-based model with a fine-tuned code encoder.",
    outcome: "The harness runs: psf/black passes its full test suite inside an isolated container. Paused so I can focus on rls and Forge Bench.",
    facts: [
      ["Status", "Paused"],
      ["Harness", "482 tests green in a container, about 64 s per run"],
      ["Stack", "Python, Docker, PyTorch"],
    ],
    links: [],
  },
];

// Everything else.
export const index = [
  { name: "StaySync", what: "Hotel operations platform. Co-founded; I own all of the engineering.", stack: "Turborepo, Expo, Next.js, Supabase, Stripe", href: "https://github.com/Parthverma2409/staysync" },
  { name: "Fame Fight", what: "Freelance: live battles app. Dual-room co-hosting, 4-way multistreaming, race-free forfeits, an iOS Safari audio fix.", stack: "Next.js, Supabase Realtime, LiveKit", href: "https://famefight.app" },
  { name: "Script Scout", what: "Agent that fact-checks screenplay claims (places, history, tech) with cited sources.", stack: "Gemini, Parallel Search", href: "https://github.com/Parthverma2409/script-scout" },
  { name: "TrustWall", what: "Multi-tenant testimonials SaaS with embeddable widgets and three paid tiers.", stack: "Next.js, tRPC, Prisma, Postgres, Stripe, Clerk", href: "https://github.com/Parthverma2409/trustwall-saas" },
  { name: "The System", what: "Installable quest tracker where real tasks earn EXP and rank-ups need real streaks.", stack: "Next.js, Supabase, PWA", href: "https://the-system-pink.vercel.app" },
  { name: "IEEE CS recruitment", what: "The club's live recruitment platform; I built the frontend.", stack: "Next.js, Three.js, Go backend", href: "https://join.ieeecsvitc.com" },
  { name: "Flight data logger", what: "ESP32 telemetry: motion data over a 2.4 GHz radio and CSV to a live browser dashboard.", stack: "ESP32, MPU6050, NRF24L01+", href: "https://github.com/Parthverma2409/flight-data-logger" },
  { name: "CivicSense", what: "Crowdsourced civic issue reporting with maps and status tracking.", stack: "Next.js, Supabase, Gemini, Leaflet", href: "https://github.com/Parthverma2409/Crowdsourced-Civic-lssue-Reporting-and-Resolution-System" },
];

// Work history, newest first.
export const log = [
  { when: "Nov 2026", org: "Thirukkural Hindi reels", role: "Video pipeline, government-funded project", text: "Built and ran the generation and dubbing pipeline. 108 of 108 reels delivered." },
  { when: "Oct 2026 to now", org: "Synqron Labs", role: "UX intern, remote", text: "UX and frontend for mxRaven, a programmable email platform: the onboarding and setup flow, motion design for sign-in, and loading states that reflect real network latency." },
  { when: "2026", org: "Fame Fight", role: "Freelance, Upwork", text: "Live-streaming features on LiveKit and Supabase Realtime. Contract completed." },
  { when: "Feb to Apr 2026", org: "iStudio", role: "AI/ML intern", text: "Stable Diffusion with LoRA and DreamBooth for face generation, FID 78 on the production checkpoint, with a DSPy loop scoring each training run." },
  { when: "Dec 2025 to Feb 2026", org: "Vaidsys Technologies", role: "Frontend intern", text: "Built an award-site style interactive showcase in React 19, Vite and GSAP." },
  { when: "2024 to now", org: "IEEE Computer Society VIT Chennai", role: "Projects Lead", text: "Started as a hackathon participant (38th of 300 at BitWars 2.0). Now I run the club's tech projects and the people building them." },
];

export const stack = [
  ["Agents and evals", "DSPy, MCP, LLM judges, trajectory capture, SWE-bench style harnesses"],
  ["Product", "Next.js, React, React Native, TypeScript, Tailwind"],
  ["Data and infra", "Supabase, Postgres, FastAPI, Docker, GitHub Apps, Vercel"],
  ["Realtime", "LiveKit, WebRTC, Supabase Realtime"],
  ["ML", "PyTorch, Stable Diffusion, LoRA and DreamBooth, Whisper"],
];
