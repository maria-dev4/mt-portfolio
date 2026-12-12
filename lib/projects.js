export const projects = [
  {
    id: "01",
    title: "WedPlan",
    problem:
      "Couples have to find, compare and pay wedding vendors one by one. WedPlan brings customers, vendors and admins into one platform.",
    summary:
      "A wedding planning platform with separate dashboards for customers, vendors and admins, online payments with Stripe, and Google sign-in.",
    stack: ["Next.js", "Better Auth", "Stripe", "JWT"],
    live: "https://wedplan-nine.vercel.app/",
    code: "https://github.com/maria-dev4/wedplan",
    server: "https://github.com/maria-dev4/wedplan-server",
    image: null,
  },
  {
    id: "02",
    title: "RailTix",
    problem:
      "Two people can end up buying the same train seat. RailTix holds seats for 10 minutes and books them atomically, so a seat is never sold twice.",
    summary:
      "A railway ticket booking app for Bangladesh. Search trains, pick seats on a live seat map, hold them for 10 minutes and check out to get a PNR. Atomic booking prevents double-booking.",
    stack: [
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Zod",
    ],
    live: "https://railtix-client.vercel.app/",
    code: "https://github.com/maria-dev4/railway-ticket-booking",
    image: null,
  },
  {
    id: "03",
    title: "Handoff",
    problem:
      "Courier companies need to move parcels across branches and collect payments safely, while customers want tracking that never exposes private data.",
    summary:
      "A courier management platform with dashboards for customers, branch operators and admins, SSLCommerz sandbox payments, cash on delivery, and public parcel tracking that hides private data.",
    stack: ["Next.js", "MongoDB", "Tailwind CSS", "Leaflet", "SSLCommerz"],
    live: "https://handoff-web-tan.vercel.app/",
    code: "https://github.com/maria-dev4/handoff",
    image: null,
  },
];

export const skills = [
  { label: "Languages", items: ["JavaScript", "TypeScript", "HTML", "CSS"] },
  { label: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
  {
    label: "Backend",
    items: ["Node.js", "Express", "MongoDB", "Mongoose", "REST APIs", "JWT"],
  },
  {
    label: "Tools",
    items: ["Git", "GitHub", "Vercel", "Stripe", "SSLCommerz"],
  },
];
