/*
Websites:

- https://github.com/pmndrs/gltfjsx (GLTF JSX for 3D Models)
- https://lucide.dev/icons/ (Lucide Icons)
- https://github.com/anuraghazra/github-readme-stats (Github Readme Stats)
- https://skillicons.dev (Skill Icons to show skills)
- https://github-readme-streak-stats.herokuapp.com (Github Readme Streak Stats)

:root {
  --background: 27 27 27;
  --foreground: 225 225 225;
  --muted: 115 115 115;
  --accent: 254 254 91; #FEFE5B
}

*/

// Work projects (company work: descriptions only, no code or client data).
// `tag` is shown on the right of the list row; `date` is used when there is no tag.
export const projectsData = [
  {
    id: 101,
    name: "Sutra AI Calling Bot",
    description: "AI sales calls in six Indian languages",
    tag: "Source Prime · 2026",
    details: [
      "Calls leads in English, Hindi, Tamil, Telugu, Marathi and Bengali, qualifies them and books demos.",
      "Real-time pipeline: cloud telephony → Pipecat → Deepgram speech-to-text → LLM → ElevenLabs text-to-speech.",
      "Self-hosted voice engine cut call cost from ₹6–8 to about ₹3.5 per minute.",
      "Writes transcripts, AI summaries and call outcomes back to the CRM.",
    ],
    tech: ["Python", "Pipecat", "Deepgram", "Claude", "ElevenLabs", "Next.js"],
    demoLink: "https://app.withsutra.com",
    linkLabel: "Visit Sutra",
    privateCode: true,
  },
  {
    id: 102,
    name: "Sutra AI CRM",
    description: "Multi-tenant CRM for SMB sales teams",
    tag: "Source Prime · 2026",
    details: [
      "TypeScript monorepo with a Next.js web app and a React Native mobile app.",
      "Stripe and Razorpay billing, TOTP two-factor login.",
      "Provider-agnostic LLM layer (Anthropic, Gemini, Groq, OpenAI) with automatic fallback.",
    ],
    tech: ["Next.js", "React Native", "PostgreSQL", "Prisma", "Stripe", "Razorpay"],
    demoLink: "https://app.withsutra.com",
    linkLabel: "Visit Sutra",
    privateCode: true,
  },
  {
    id: 103,
    name: "Daymark",
    description: "HR, attendance and payroll SaaS",
    tag: "Source Prime · 2026",
    details: [
      "Used in production by multiple client companies, on web and Android.",
      "Tenant isolation with PostgreSQL row-level security on 36 tables.",
      "Attendance-linked payroll engine with overtime, loss-of-pay rules and PDF payslips.",
      "Full security audit with every finding fixed; self-hosted with Docker.",
    ],
    tech: ["Next.js", "Node.js", "PostgreSQL", "React Native", "Docker", "WebSockets"],
    demoLink: "https://daymark.source-prime.com",
    linkLabel: "Visit Daymark",
    privateCode: true,
  },
  {
    id: 104,
    name: "B2B Commerce",
    description: "Wholesale storefront and admin",
    tag: "Source Prime · 2026",
    details: [
      "Company accounts, tiered bulk pricing, discounts and orders.",
      "Admin analytics dashboard; deployed on Vercel.",
    ],
    tech: ["Next.js", "Prisma", "PostgreSQL", "Vercel"],
  },
  {
    id: 105,
    name: "Industrial VR Training",
    description: "4+ VR training systems for industry",
    tag: "Arya XR · 2026",
    details: [
      "Led 0→1 development of industrial VR training systems.",
      "State-machine motor behavior and fault injection for equipment-failure training.",
      "Physics-driven snap-fit assembly with structural validation, at 72+ FPS on standalone headsets.",
    ],
    tech: ["Unity", "C#", "XR Interaction Toolkit"],
  },
  {
    id: 106,
    name: "Mining & Maintenance VR",
    description: "Mining and Royal Enfield training",
    tag: "InfiVR · 2025",
    details: [
      "Solo-developed a 45-minute mining training simulation with structured task progression.",
      "Step-driven maintenance workflows for the Royal Enfield training module.",
      "VR and web safety simulations built on shared interaction logic.",
    ],
    tech: ["Unity", "C#", "XR Interaction Toolkit"],
  },
  {
    id: 107,
    name: "Work at Height (VR)",
    description: "Scaffolding safety training",
    tag: "VR project",
    details: [
      "Erection and dismantling modes.",
      "State-driven safety and PPE validation that blocks incorrect steps in real time.",
    ],
    tech: ["Unity", "C#", "XR Interaction Toolkit"],
  },
  {
    id: 108,
    name: "Stroke Rehabilitation (VR)",
    description: "Hand-tracked rehab exercises",
    tag: "VR project",
    details: [
      "Gesture-based hand tracking with real-time visual and audio feedback.",
      "Configurable difficulty across exercise workflows.",
    ],
    tech: ["Unity", "C#", "XR Interaction Toolkit"],
  },
  {
    id: 109,
    name: "VR & MR Training Sims",
    description: "7 training simulations",
    tag: "Skillveri · 2024",
    details: [
      "Delivered 7 VR training simulations, integrating the Meta Scene API and MRUK.",
      "Rope physics, bolt-precision tool interactions and multiplayer features.",
      "Improved simulation performance by 15% through profiling.",
    ],
    tech: ["Unity", "C#", "Meta XR SDK", "MRUK"],
  },
  {
    id: 1,
    name: "Burger King",
    description: "A cozy kitchen game",
    date: "2025-01-15",
    demoLink: "https://sunny-kumar.itch.io/burger-king",
    mediaType: "video",
    media: "/projects/Kitchen.mp4",
  },
  
  {
    id: 2,
    name: "Penguine Runner",
    description: "A endless penguine runner",
    date: "2025-02-20",
    demoLink: "https://github.com/sunny834/Penguins-of-Madagascar",
    mediaType: "video",
    media: "/projects/PenguineRunner.mp4",
  },
  {
    id: 3,
    name: "Rocket Boost",
    description: "Space shooting game",
    date: "2023-09-10",
    demoLink: "https://whimsical-faloodeh-2ed72e.netlify.app/",
    mediaType: "video",
    media:"/projects/RocketBoost.mp4",
  },
  {
    id: 4,
    name: "Tic tac toe",
    description: "Tic tac toe in Unity",
    date: "2022-05-30",
    demoLink: "https://github.com/sunny834/Tic-Tac-Toe",
  },
  {
    id: 5,
    name: "Zombies land",
    description: "A 3d zombies shooter game",
    date: "2022-07-12",
    demoLink: "https://github.com/sunny834/Zomies-Land",
  },
  {
    id: 6,
    name: "Dodgy",
    description: "protoype of 3d platformer",
    date: "2022-10-01",
    demoLink: "https://unique-piroshki-fc7a1a.netlify.app/",
  },
  {
    id: 7,
    name: "Forge",
    description: "Clone of slack",
    date: "2022-04-18",
    demoLink: "https://github.com/sunny834/Forge",
  },
  // {
  //   id: 8,
  //   name: "TechTalk",
  //   description: "Tech news aggregator",
  //   date: "2022-11-05",
  //   demoLink: "https://techtalk.example.com",
  // },
  // {
  //   id: 9,
  //   name: "FitTrack",
  //   description: "Fitness and workout tracker",
  //   date: "2022-03-22",
  //   demoLink: "https://fittrack.example.com",
  // },
  // {
  //   id: 10,
  //   name: "MindfulMoments",
  //   description: "Meditation and mindfulness app",
  //   date: "2022-02-14",
  //   demoLink: "https://mindfulmoments.example.com",
  // },
];

export const BtnList = [
  { label: "Home", link: "/", icon: "home", newTab: false },
  { label: "About", link: "/about", icon: "about", newTab: false },
  { label: "Projects", link: "/projects", icon: "projects", newTab: false },
  { label: "Contact", link: "/contact", icon: "contact", newTab: false },
  {
    label: "Github",
    link: "https://github.com/sunny834",
    icon: "github",
    newTab: true,
  },
  {
    label: "LinkedIn",
    link: "https://www.linkedin.com/in/sunny-kumar-43b1181a3/",
    icon: "linkedin",
    newTab: true,
  },
  // {
  //   label: "X",
  //   link: "https://www.x.com/code_bucks",
  //   icon: "twitter",
  //   newTab: true,
  // },
  {
    label: "Resume",
    link: "/Sunny_Kumar_Resume.pdf",
    icon: "resume",
    newTab: true,
  },
];


