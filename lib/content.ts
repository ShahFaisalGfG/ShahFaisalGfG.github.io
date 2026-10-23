export const profile = {
  name: "Shah Faisal",
  role: "AI Developer",
  location: "Lahore, Pakistan",
  current: "AI developer at Meissasoft",
  intro:
    "My day-to-day work is AI automation with LangChain on Anthropic and OpenAI models, and everything it runs on: system design, FastAPI backends on PostgreSQL, Next.js frontends, and AWS deployments. In my own time I build open-source tools, from an offline studio for speech recognition, translation, and voice cloning to an Agent Skill that records product demos.",
  site: "https://shahfaisalgfg.github.io",
  email: "shahfaisalgfg@gmail.com",
  github: "https://github.com/ShahFaisalGfG",
  linkedin: "https://www.linkedin.com/in/shahfaisalgfg",
  whatsapp: "https://wa.me/+923217032390",
};

export const dayToDay = ["AI automation", "AWS deployments", "Backend", "Frontend", "System design"];

export type Experience = {
  company: string;
  title: string;
  period: string;
  current?: boolean;
  points: string[];
};

export const experience: Experience[] = [
  {
    company: "Meissasoft",
    title: "AI and Backend Developer",
    period: "Jan 2026 - Present",
    current: true,
    points: [
      "Build AI automation with LangChain on Anthropic and OpenAI models, including agents that handle sales conversations on their own",
      "Design systems and build backend services in Python with FastAPI on PostgreSQL",
      "Build frontends in Next.js and React",
      "Deploy to AWS ECS with Docker and GitHub Actions, and run background work with Celery and Redis",
    ],
  },
  {
    company: "Techlogix",
    title: "Application Support Engineer",
    period: "Dec 2024 - Sep 2025",
    points: [
      "Debugged PL/SQL packages and backend workflows across Oracle FLEXCUBE banking modules (CASA, CIF, TD)",
      "Performed EOD operations, upgrade validations, and issue triaging for core banking systems",
      "Worked on enterprise applications, API workflows, and .NET/SQL system troubleshooting",
    ],
  },
];

export type WorkProject = {
  name: string;
  kind: string;
  summary: string;
  role: string;
  highlights: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  link?: { label: string; href: string };
  featured?: boolean;
};

export const workProjects: WorkProject[] = [
  {
    name: "Diffini",
    kind: "Enterprise change management",
    summary:
      "Backend for an enterprise change-management platform. It tracks stakeholders, initiatives, and department-level readiness and impact across an organization.",
    role: "Built on FastAPI and PostgreSQL, with SQLAlchemy models and Alembic migrations.",
    highlights: [
      "Models cultural resistance and sentiment across an organization, and scores training adoption",
      "AI-assisted endpoints that generate scenario recommendations",
      "A reporting layer that exports findings to PDF, Excel, and PowerPoint",
    ],
    stack: ["FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "Docker"],
    image: "/images/diffini.png",
    imageAlt: "Diffini dashboard with cultural resistance, department readiness, and sentiment charts",
  },
  {
    name: "Osala",
    kind: "Beauty and business management",
    summary:
      "Backend for a beauty and business management platform used through a mobile app. It handles bookings, catalog, and scheduling, plus payments end to end.",
    role: "I designed and built the Classes module (regular classes and workshops) and the audit logging module, and fixed timezone handling issues across the project.",
    highlights: [
      "A full Finix payment integration: card tokenization, subscriptions, webhook-driven reconciliation, and dispute handling",
      "Postgres through Supabase, with Alembic-managed migrations",
      "Bookings, catalog, and scheduling served to the mobile app",
    ],
    stack: ["FastAPI", "SQLModel", "PostgreSQL", "Finix", "Docker"],
    image: "/images/osala.png",
    imageAlt: "Osala: bookings, catalog, and scheduling for beauty and wellness businesses",
    link: { label: "osala.us", href: "https://osala.us" },
  },
];

export type OpenSourceProject = {
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  image: string;
  imageAlt: string;
  icon: string;
  accent: [string, string];
  status: string;
  repo: string;
  download?: { label: string; href: string };
  install?: string;
};

export const openSource: OpenSourceProject[] = [
  {
    name: "CC-Gen-Ultimate",
    tagline: "Offline subtitle and dubbing studio",
    description:
      "Transcribes any video or audio with Whisper, translates and transliterates the result (Roman Urdu included), and dubs it with voice cloning in 13 languages. Everything runs on your PC.",
    stack: ["Python", "PySide6", "faster-whisper", "PyTorch"],
    image: "/images/projects/ccgen.jpg",
    imageAlt: "CC-Gen-Ultimate Generate tab with five videos and a podcast queued for Whisper transcription",
    icon: "/images/icons/ccgen.png",
    accent: ["#ec4899", "#8b5cf6"],
    status: "Windows app",
    repo: "https://github.com/ShahFaisalGfG/CC-Gen-Ultimate",
  },
  {
    name: "Demo Video",
    tagline: "Narrated product demos, recorded by your coding agent",
    description:
      "An Agent Skill for Claude Code, Codex, and Cursor that records websites and desktop apps, narrates them with a local Piper voice, adds synced captions, and checks the final video shows what the narration says.",
    stack: ["Node.js", "Playwright", "FFmpeg", "Piper"],
    image: "/images/projects/demovideo.jpg",
    imageAlt: "Demo Video pipeline: a prompt to the coding agent, then record, narrate, caption, and verify",
    icon: "/images/icons/demovideo.svg",
    accent: ["#14b8a6", "#0ea5e9"],
    status: "Agent Skill",
    repo: "https://github.com/ShahFaisalGfG/demo-video",
    download: { label: "Download v1.5.0", href: "https://github.com/ShahFaisalGfG/demo-video/releases/latest" },
  },
  {
    name: "gfgLock",
    tagline: "File and folder encryption for Windows",
    description:
      "AES-256 GCM and ChaCha20-Poly1305 with Argon2id keys, through a native C++ engine on OpenSSL, with batch processing and a right-click menu in File Explorer. Fully offline: no account, no cloud, no telemetry.",
    stack: ["Python", "PySide6", "QML", "C++", "OpenSSL"],
    image: "/images/projects/gfglock.jpg",
    imageAlt: "gfgLock 3.2.0 Encrypt tab with six files queued, a strong password, and AES-256 GCM selected",
    icon: "/images/icons/gfglock.png",
    accent: ["#3b82f6", "#4f46e5"],
    status: "Windows app",
    repo: "https://github.com/ShahFaisalGfG/gfgLock",
    download: { label: "Releases", href: "https://github.com/ShahFaisalGfG/gfgLock/releases/latest" },
    install: "winget install gfgRoyal.gfgLock",
  },
  {
    name: "gfg Typeface",
    tagline: "Fonts and text size for every site",
    description:
      "A Chromium extension for per-site fonts, text size relative to each site's own sizes, and a font for each language, applied even inside mixed-language sentences. Page layouts stay intact.",
    stack: ["TypeScript", "WXT", "Vitest", "Playwright"],
    image: "/images/projects/typeface.jpg",
    imageAlt: "gfg Typeface popup setting Segoe UI at 120% on an article that mixes English and Urdu",
    icon: "/images/icons/typeface.svg",
    accent: ["#6355f5", "#3420a8"],
    status: "Browser extension",
    repo: "https://github.com/ShahFaisalGfG/gfgTypeface",
    download: { label: "Download v4.0.0", href: "https://github.com/ShahFaisalGfG/gfgTypeface/releases/latest" },
  },
  {
    name: "YouTube Video Downloader",
    tagline: "Resumable playlist and video downloads",
    description:
      "A Python command-line tool on yt-dlp that saves playlists, videos, and Shorts as MP4s named by title and measured quality, and resumes after drops, crashes, and restarts.",
    stack: ["Python", "yt-dlp", "FFmpeg"],
    image: "/images/projects/ytdl.jpg",
    imageAlt: "Terminal showing the downloader's help output and its options",
    icon: "/images/icons/ytdl.svg",
    accent: ["#f43f5e", "#f97316"],
    status: "CLI tool",
    repo: "https://github.com/ShahFaisalGfG/youtube-video-downloader",
  },
];

export const moreProjects = [
  {
    name: "CombGenUltimate",
    description: "Cross-platform generator of character combinations for security research, penetration testing, and data science.",
    language: "Python",
    href: "https://github.com/ShahFaisalGfG/CombGenUltimate",
  },
  {
    name: "ContactsManager",
    description: "A Windows Forms app that imports, cleans, and exports phone contacts from text, CSV, and Excel files.",
    language: "C#",
    href: "https://github.com/ShahFaisalGfG/ContactsManager",
  },
];

export type SkillGroup = {
  category: string;
  items: string[];
  wide?: boolean;
};

export const skills: SkillGroup[] = [
  {
    category: "AI",
    items: ["LangChain", "LLM agents", "Agentic AI", "Anthropic API", "OpenAI API", "Whisper", "PyTorch", "Text-to-speech"],
    wide: true,
  },
  {
    category: "Languages",
    items: ["Python", "SQL", "TypeScript", "JavaScript", "C#", "C++"],
  },
  {
    category: "Backend",
    items: ["FastAPI", "Celery", "Redis", "REST APIs", "JWT auth"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    category: "Data",
    items: ["PostgreSQL", "SQLAlchemy", "SQLModel", "Alembic"],
  },
  {
    category: "Infra",
    items: ["Docker", "GitHub Actions", "AWS (ECS, RDS, SES)"],
  },
  {
    category: "Desktop and tooling",
    items: ["PySide6 and QML", "Inno Setup", "winget", "Playwright"],
  },
];

export type FeaturedProject = {
  name: string;
  tagline: string;
  status: string;
  href: string;
  icon: string;
};

export const featuredProjects: FeaturedProject[] = [
  ...openSource.map(({ name, tagline, status, repo, icon }) => ({ name, tagline, status, href: repo, icon })),
];
