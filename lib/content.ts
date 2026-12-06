export type BioSegment =
  | { type: "text"; value: string }
  | {
    type: "chip";
    label: string;
    href: string;
    logo?: string;
    monogram?: string;
    invertOnDark?: boolean;
    external?: boolean;
  };

export interface FeaturedStat {
  label: string;
  value: string;
}

export interface FeaturedProjectData {
  slug: string;
  name: string;
  logo: string;
  banner: string;
  tagline: string;
  description: string;
  stats: FeaturedStat[];
  liveUrl: string;
  repoUrl: string;
}

export interface ProjectItem {
  slug: string;
  period: string;
  title: string;
  logo: string;
  banner?: string;
  subtitle: string;
  summary: string;
  description: string;
  tags: string[];
  repoUrl: string;
  liveUrl?: string;
  highlights: string[];
}

export interface MilestoneItem {
  period: string;
  title: string;
  description: string;
}

export interface StackItem {
  name: string;
  href: string;
  logo: string;
  invertOnDark?: boolean;
}

export interface WritingItem {
  date: string;
  title: string;
  href: string;
  readingTime: string;
}

export interface ContactItem {
  platform: string;
  handle: string;
  href: string;
  external?: boolean;
}

export const SITE_META = {
  title: "Siddhant Mul — Full Stack Developer",
  siteName: "Siddhant Mul",
  description:
    "MERN stack developer from Nagpur building developer tools and backend-heavy full-stack products with TypeScript, Node.js, Express, React, MongoDB and Redis.",
  url: "https://siddhantmul.com",
  locationLabel: "NAGPUR, IN",
  footerLocation: "NAGPUR, INDIA",
  timeZone: "Asia/Kolkata",
  timeZoneOffsetLabel: "GMT+5:30",
  copyrightYear: 2026,
};

export interface IntroData {
  name: string;
  role: string;
  avatar: string;
  availabilityLabel: string;
  subheading: string;
  paragraphs: BioSegment[][];
}

export const INTRO: IntroData = {
  name: "Siddhant Mul",
  role: "Full Stack Developer (MERN)",
  avatar: "/images/avatar.png",
  availabilityLabel: "Building",
  subheading:
    "I open black boxes to build backend-heavy systems that hold up at scale.",
  paragraphs: [
    [
      {
        type: "text",
        value:
          "I'm Siddhant, based in Nagpur, India 🇮🇳. Whenever I use a piece of software, my brain goes straight to: why does this exist, what happens behind the scenes, can I build it myself, and how do all the pieces fit together under real load?",
      },
    ],
    [
      {
        type: "text",
        value:
          "Even in an AI era where coding is supposedly 'one prompt away from done,' someone still has to explain why production caught fire at 2 AM or why a retry loop ran twice. Most of what I build and break lives on ",
      },
      {
        type: "chip",
        label: "GitHub",
        href: "https://github.com/SiddhCodes",
        logo: "/images/logos/github.svg",
        invertOnDark: true,
        external: true,
      },
      {
        type: "text",
        value: ".",
      },
    ],
  ],
};

export const FEATURED_PROJECT: FeaturedProjectData = {
  slug: "ci-healer",
  name: "CI Healer",
  logo: "/images/logos/ci-healer.svg",
  banner: "/images/projects/ci-healer-thumb.png",
  tagline: "Fix the red build, not just read it.",
  description:
    "GitHub App that watches failed CI runs, diagnoses root causes with Gemini, streams live SSE updates, and opens guarded draft PRs.",
  stats: [
    { label: "Apps", value: "3" },
    { label: "Updates", value: "Live SSE" },
    { label: "Log cap", value: "180 lines" },
  ],
  liveUrl: "https://ci-healer-one.vercel.app",
  repoUrl: "https://github.com/SiddhCodes/ci-healer",
};

export const PROJECTS: ProjectItem[] = [
  {
    slug: "ci-healer",
    period: "Dec 2026",
    title: "CI Healer",
    logo: "/images/logos/ci-healer.svg",
    banner: "/images/projects/ci-healer.png",
    subtitle: "AI CI Failure Diagnosis & Draft Fix PR GitHub App",
    summary:
      "GitHub App that diagnoses failed CI runs and opens guarded draft fix PRs.",
    description:
      "GitHub App that diagnoses failed CI runs. Express webhook server verifies signed events, a BullMQ worker processes diagnosis jobs with Redis deduplication and quotas, and the React dashboard streams results live over SSE.",
    tags: [
      "TypeScript",
      "Node.js",
      "Express",
      "React",
      "Redux Toolkit",
      "BullMQ",
      "Redis",
      "MongoDB",
      "Gemini API",
      "Docker",
    ],
    repoUrl: "https://github.com/SiddhCodes/ci-healer",
    liveUrl: "https://ci-healer-one.vercel.app",
    highlights: [
      "Built an event-driven pipeline (Express webhook server, BullMQ worker, Gemini) that verifies signed GitHub failure webhooks, collapses parallel matrix failures with Redis deduplication, and posts an idempotent diagnosis comment on the PR, with live status over SSE.",
      "Designed guardrails for AI-generated fixes: patches must match exactly once, test and protected files are blocked, and multi-file changes land as one atomic commit via GitHub's Git Data API, opened as a Draft PR only when model confidence is at least 0.85.",
      "Built a log compressor that strips ANSI codes and setup noise and merges error-centered windows, capping each failed job's log at 180 lines before the LLM call.",
      "Implemented per-tenant monthly quotas with Redis locks and conditional MongoDB updates, charging only after a successful diagnosis and rolling back on failure so BullMQ retries don't double-charge.",
    ],
  },
  {
    slug: "mediavault",
    period: "Nov 2026",
    title: "MediaVault",
    logo: "/images/logos/mediavault.svg",
    banner: "/images/projects/mediavault.png",
    subtitle: "Multi-Tenant Image Transformation & CDN Platform",
    summary:
      "Multi-tenant image transformation, edge caching, and signed CDN delivery platform.",
    description:
      "Image delivery API with URL-based transforms, content-addressed S3 caching, Redis single-flight locking, Cloudflare Workers edge caching, presigned uploads, expiring HMAC-SHA256 signed URLs, Node/React SDKs, and a Studio dashboard.",
    tags: [
      "TypeScript",
      "Node.js",
      "Express",
      "React",
      "Tailwind CSS",
      "MongoDB",
      "Redis",
      "Sharp",
      "S3-compatible storage",
      "Cloudflare Workers",
      "Docker",
    ],
    repoUrl: "https://github.com/SiddhCodes/MediaVault",
    liveUrl: "https://mediavault-blond.vercel.app",
    highlights: [
      "Built an image delivery API with URL-based transforms (resize, crop, AVIF/WebP/JPEG negotiation, responsive width snapping) that caches each variant in S3 under deterministic content-addressed keys, using a hexagonal ports-and-adapters design.",
      "Prevented cache stampedes with Redis single-flight locking (SET NX PX plus token-verified Lua release), so concurrent requests for the same uncached variant trigger one Sharp encode instead of many.",
      "Engineered a Cloudflare Workers edge cache that canonicalizes transform URLs and isolates cache keys by Accept, Save-Data and Client Hints, while preserving the original path for HMAC-signed URLs so signatures still verify.",
      "Secured uploads and delivery with direct-to-S3 presigned uploads, a 10 MB stream cap and magic-byte validation, expiring HMAC-SHA256 signed URLs, AES-256-GCM encrypted project secrets, and Redis-Lua rate limiting with daily bandwidth quotas.",
      "Shipped a zero-dependency Node.js SDK and a React MediaImage component with BlurHash placeholders and responsive srcSet, plus a Studio dashboard for projects, presets and uploads.",
    ],
  },
];

export const MILESTONES: MilestoneItem[] = [
  {
    period: "2026",
    title: "Winner, KODR Midnight Hackathon",
    description:
      "Won a 12-hour hackathon conducted by Sheryians Coding School by building and delivering a full-stack software solution under strict time constraints.",
  },
  {
    period: "2023 — 2026",
    title: "BCCA, RTMNU",
    description:
      "Bachelor of Commerce in Computer Application (BCCA), Rashtrasant Tukadoji Maharaj Nagpur University, Nagpur.",
  },
];

export const STACK: StackItem[] = [
  {
    name: "JavaScript",
    href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    logo: "/images/stack/javascript.svg",
  },
  {
    name: "TypeScript",
    href: "https://www.typescriptlang.org",
    logo: "/images/stack/typescript.svg",
  },
  {
    name: "React",
    href: "https://react.dev",
    logo: "/images/stack/react.svg",
  },
  {
    name: "Redux Toolkit",
    href: "https://redux-toolkit.js.org",
    logo: "/images/stack/redux.svg",
  },
  {
    name: "TanStack Query",
    href: "https://tanstack.com/query",
    logo: "/images/stack/tanstackquery.svg",
  },
  {
    name: "Next.js",
    href: "https://nextjs.org",
    logo: "/images/stack/nextjs.svg",
    invertOnDark: true,
  },
  {
    name: "Node.js",
    href: "https://nodejs.org",
    logo: "/images/stack/nodejs.svg",
  },
  {
    name: "Express",
    href: "https://expressjs.com",
    logo: "/images/stack/express.svg",
    invertOnDark: true,
  },
  {
    name: "MongoDB",
    href: "https://www.mongodb.com",
    logo: "/images/stack/mongodb.svg",
  },
  {
    name: "Redis",
    href: "https://redis.io",
    logo: "/images/stack/redis.svg",
  },
  {
    name: "BullMQ",
    href: "https://bullmq.io",
    logo: "/images/stack/bullmq.svg",
  },
  {
    name: "Tailwind CSS",
    href: "https://tailwindcss.com",
    logo: "/images/stack/tailwindcss.svg",
  },
  {
    name: "Git",
    href: "https://git-scm.com",
    logo: "/images/stack/git.svg",
  },
  {
    name: "GitHub",
    href: "https://github.com",
    logo: "/images/stack/github.svg",
    invertOnDark: true,
  },
  {
    name: "Docker",
    href: "https://www.docker.com",
    logo: "/images/stack/docker.svg",
  },
  {
    name: "Linux",
    href: "https://www.kernel.org",
    logo: "/images/stack/linux.svg",
  },
  {
    name: "GitHub Actions",
    href: "https://github.com/features/actions",
    logo: "/images/stack/githubactions.svg",
  },
  {
    name: "WebSockets",
    href: "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API",
    logo: "/images/stack/websockets.svg",
  },
  {
    name: "Socket.IO",
    href: "https://socket.io",
    logo: "/images/stack/socketio.svg",
    invertOnDark: true,
  },
];

export const WRITING: WritingItem[] = [];

export const CONTACTS: ContactItem[] = [
  {
    platform: "GitHub",
    handle: "@SiddhCodes",
    href: "https://github.com/SiddhCodes",
    external: true,
  },
  {
    platform: "LinkedIn",
    handle: "siddhant-mul",
    href: "https://www.linkedin.com/in/siddhant-mul-baa259360/",
    external: true,
  },
  {
    platform: "Email",
    handle: "siddhantmul18@gmail.com",
    href: "mailto:siddhantmul18@gmail.com",
    external: false,
  },
  {
    platform: "LeetCode",
    handle: "@SiddhCodes",
    href: "https://leetcode.com/u/SiddhCodes/",
    external: true,
  },
  {
    platform: "X / Twitter",
    handle: "@SiddhantMul24",
    href: "https://x.com/SiddhantMul24",
    external: true,
  },
];
