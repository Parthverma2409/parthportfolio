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
  intro:
    "CS undergrad at VIT Chennai, class of 2028. Most of what I build comes back to one question: did the agent actually do the job, or did it only say it did?",
  now: [
    "UX intern at Synqron Labs, shipping into the mxRaven email platform",
    "Projects Lead, IEEE Computer Society VIT Chennai",
    "Looking for summer 2027 research or engineering internships, India or abroad",
  ],
};

// The results table. Every row needs a source the reader can follow.
export const results = [
  {
    subject: "rls",
    result: "10 of 12 repos",
    detail: "Real RLS leaks confirmed by live exploit, fix PR opened, from the first 12 developers on the GitHub App",
    href: "#rls",
  },
  {
    subject: "Thirukkural reels",
    result: "108 of 108",
    detail: "Hindi reels delivered on deadline; 100 dubbed in one unattended overnight run on a laptop GPU",
    href: "#thirukkural",
  },
  {
    subject: "iStudio",
    result: "FID 78",
    detail: "Production checkpoint of a Stable Diffusion + DreamBooth face generation pipeline",
    href: "#log",
  },
  {
    subject: "mxRaven",
    result: "3 PRs merged",
    detail: "Setup wizard, sign-in animation and a real-latency tab loader at Synqron Labs",
    href: "#log",
  },
  {
    subject: "gemini-cli",
    result: "3 agent evals",
    detail: "Behavioural evals for subagent delegation, PR #23879, passed code review and CI",
    href: "#forge-bench",
  },
];

// Flagship work, shown as full test cases.
export const cases = [
  {
    id: "rls",
    name: "rls",
    status: "shipped",
    statusText: "Live GitHub App",
    oneLine: "Finds, fixes and proves Row Level Security holes in Supabase apps.",
    why:
      "AI-built Next.js + Supabase apps often ship tables anyone can read, or where one user can read everyone else's rows. Scanners report that and stop. rls writes the fix and proves it: the exploit is replayed and has to fail, and owners have to keep access to their own data. The output is a pull request, not a PDF.",
    steps: [
      ["Sandbox", "Spins up a local Supabase stack from the repo's migrations, with two synthetic users and no production data."],
      ["RED probes", "Attacks every table with the anon key and as user A reading user B's rows. Only confirmed leaks move on."],
      ["Patch", "Writes the policy from reviewed templates, with a self-hosted model as a token-budgeted fallback."],
      ["Gate", "A real Postgres parser (libpg_query) lets through only policy statements that use auth.uid() or auth.jwt()."],
      ["GREEN", "Replays the exploit, rechecks every table, confirms owners keep read and update, runs pgTAP."],
      ["PR", "Opens a draft PR with the migration, a pgTAP regression test and a plain-English report."],
    ],
    outcome:
      "Twelve developers have used it so far. For 10 of their 12 repositories it reported real leaks and opened verified fix PRs.",
    stack: ["TypeScript", "Node 24", "Supabase", "Postgres", "Docker", "libpg_query", "pgTAP", "GitHub Apps", "zod"],
    links: [],
    note: "Repo is private while in beta. Demo on request.",
  },
  {
    id: "tripwire",
    name: "Tripwire",
    status: "running",
    statusText: "Shipped, study in progress",
    oneLine: "An evaluation platform that asks whether an agent's account of its own work can be trusted.",
    why:
      "The agent under test keeps calendar events and alarms in sync with real bookings across their whole lifecycle: create, reschedule, delay, cancel. The platform around it captures every trajectory and scores it, so the question becomes measurable.",
    questions: [
      "Is an agent's self-reported reasoning a faithful observability signal?",
      "How closely do a single LLM judge, a diverse jury and pairwise judging match human labels?",
    ],
    steps: [
      ["Capture", "An SDK records each trajectory: inputs, tool calls, state changes, the agent's own claims."],
      ["Score", "An evaluator registry keyed to agent archetype checks task completion, tool-use correctness, state-sync correctness, destructive-action safety, intent accuracy and latency."],
      ["Compare", "A behaviour dashboard and offline model comparison across runs."],
      ["Validate", "50 to 100 behaviours labelled by several annotators, agreement reported as accuracy and Cohen's kappa."],
    ],
    outcome:
      "Shipped as a web app with the eval platform, a metrics dashboard, Gmail and Google Calendar ingestion, and Swiggy and Uber MCP integrations. Paper drafted; the human labelling and kappa numbers are the step in progress.",
    stack: ["Python", "FastAPI", "DSPy", "Next.js", "MCP", "Gmail API", "Google Calendar API"],
    links: [{ label: "Repo", href: "https://github.com/Parthverma2409/tripwire-agent" }],
  },
  {
    id: "forge-bench",
    name: "Forge Bench",
    status: "running",
    statusText: "Active",
    oneLine: "A benchmark for code agents that builds on SWT-Bench and SWE-bench.",
    why:
      "Code agents are graded by whether tests pass, and passing tests are easy to overfit. Forge Bench tightens how agent-written tests and patches are judged, so a score means more than a green CI run.",
    outcome:
      "Paper drafted. Related open-source work: three behavioural evals for google-gemini/gemini-cli (PR #23879) that check the main agent hands codebase investigation to its subagent, and does not over-delegate trivial edits. The PR passed review and CI and was closed only because the area is maintainer-only.",
    stack: ["Python", "Docker", "SWE-bench harness", "Vitest"],
    links: [
      { label: "Repo", href: "https://github.com/Parthverma2409/testforge-bench" },
      { label: "gemini-cli PR #23879", href: "https://github.com/google-gemini/gemini-cli/pull/23879" },
    ],
  },
  {
    id: "thirukkural",
    name: "Thirukkural Hindi reels",
    status: "shipped",
    statusText: "Delivered",
    oneLine: "A government-funded pipeline that turns Tamil Thirukkural reels into Hindi.",
    why:
      "Each couplet needed a roughly 90 second Hindi reel, 108 of them on a fixed deadline, on a budget that ran out midway.",
    steps: [
      ["Generate", "Gemini video for the shots, ElevenLabs for the Hindi voice, two or three shots per reel to save credits."],
      ["Frame once", "Every shot is 16:9 with subjects in the middle third, so one generation also yields the 9:16 cut."],
      ["Fallback", "When the money ran out, a free path: Whisper plus voice swap and lip sync on a local RTX 4060."],
    ],
    outcome:
      "All 108 assigned reels delivered. The local fallback dubbed 100 of them in a single unattended overnight run. The pilot has since scaled to a contract covering 1,060 couplets.",
    stack: ["Gemini video", "ElevenLabs", "Whisper", "Python", "CUDA"],
    links: [],
  },
  {
    id: "qed",
    name: "QED",
    status: "paused",
    statusText: "Paused",
    oneLine: "A calibrated verifier for agent-written patches: is this fix correct, or does it just pass the tests?",
    why:
      "Patch overfitting is the quiet failure of automated repair. QED drops patch generation entirely and only judges patches, as an agent-agnostic pip library, with a feature-based arm and a fine-tuned code encoder arm.",
    outcome:
      "Harness running: the first target repo (psf/black) passes its full 482-test suite inside an isolated container. Paused to focus on rls and Forge Bench.",
    stack: ["Python", "Docker", "PyTorch"],
    links: [],
  },
];

// Everything else, as a compact index.
export const index = [
  { name: "StaySync", what: "Hotel operations platform. Co-founded; I own all of the engineering.", stack: "Turborepo, Expo, Next.js, Supabase (RLS, Realtime, 13 Edge Functions), Stripe", href: "https://github.com/Parthverma2409/staysync" },
  { name: "Fame Fight", what: "Freelance: live battles app. Dual-room LiveKit co-hosting, 4-way multistreaming, race-free forfeits, an iOS Safari audio fix.", stack: "Next.js, Supabase Realtime, LiveKit", href: "https://famefight.app" },
  { name: "Script Scout", what: "Agent that fact-checks screenplay claims (places, history, tech) with cited sources.", stack: "Gemini, Parallel Search", href: "https://github.com/Parthverma2409/script-scout" },
  { name: "TrustWall", what: "Multi-tenant testimonials SaaS with embeddable widgets and three paid tiers.", stack: "Next.js, tRPC, Prisma, Postgres, Stripe, Clerk", href: "https://github.com/Parthverma2409/trustwall-saas" },
  { name: "The System", what: "Installable quest tracker where real tasks earn EXP and rank-ups need real streaks.", stack: "Next.js, Supabase, PWA", href: "https://the-system-pink.vercel.app" },
  { name: "IEEE CS recruitment", what: "The club's live recruitment platform; I built the frontend.", stack: "Next.js, Three.js, Go backend", href: "https://join.ieeecsvitc.com" },
  { name: "Flight data logger", what: "ESP32 telemetry: IMU over a 2.4 GHz radio and CSV to a live browser dashboard.", stack: "ESP32, MPU6050, NRF24L01+", href: "https://github.com/Parthverma2409/flight-data-logger" },
  { name: "CivicSense", what: "Crowdsourced civic issue reporting with maps and status tracking.", stack: "Next.js, Supabase, Gemini, Leaflet", href: "https://github.com/Parthverma2409/Crowdsourced-Civic-lssue-Reporting-and-Resolution-System" },
];

// Chronological log, newest first.
export const log = [
  { when: "Nov 2026", org: "Thirukkural Hindi reels", role: "Video pipeline, government-funded project", text: "Built and ran the generation and dubbing pipeline. 108 of 108 reels delivered." },
  { when: "Oct 2026 to now", org: "Synqron Labs", role: "UX intern, remote", text: "Design and frontend for mxRaven, programmable email infrastructure. Three PRs merged: setup wizard, sign-in animation, real-latency tab loader." },
  { when: "2026", org: "Fame Fight", role: "Freelance, Upwork", text: "Live-streaming features on LiveKit and Supabase Realtime. Contract completed." },
  { when: "Feb to Apr 2026", org: "iStudio", role: "AI/ML intern", text: "Stable Diffusion with LoRA and DreamBooth for face generation, FID 78 on the production checkpoint, with a DSPy loop scoring each training run." },
  { when: "Dec 2025 to Feb 2026", org: "Vaidsys Technologies", role: "Frontend intern", text: "Built an award-site style interactive showcase in React 19, Vite and GSAP." },
  { when: "2024 to now", org: "IEEE Computer Society VIT Chennai", role: "Projects Lead", text: "Started as a hackathon participant (38th of 300 at BitWars 2.0). Now run the club's tech projects and the people building them." },
];

export const stack = [
  ["Agents and evals", "DSPy, MCP, LLM-as-judge, trajectory capture, SWE-bench style harnesses"],
  ["Product", "Next.js, React, React Native, TypeScript, Tailwind"],
  ["Data and infra", "Supabase, Postgres, FastAPI, Docker, GitHub Apps, Vercel"],
  ["Realtime", "LiveKit, WebRTC, Supabase Realtime"],
  ["ML", "PyTorch, Stable Diffusion, LoRA and DreamBooth, Whisper"],
];

// Hero terminal: each claim with its evidence, checked off one by one.
export const claims = [
  ["rls", "10 / 12 repos", "#rls"],
  ["Thirukkural", "108 / 108 reels", "#thirukkural"],
  ["iStudio", "FID 78", "#log"],
  ["mxRaven", "3 PRs merged", "#log"],
  ["gemini-cli", "3 evals passed", "#forge-bench"],
];

export const tools = ["Python", "TypeScript", "Next.js", "React", "Supabase", "Postgres", "FastAPI", "DSPy", "Docker", "LiveKit", "PyTorch", "three.js"];
