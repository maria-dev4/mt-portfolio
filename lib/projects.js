export const projects = [
  {
    id: "01",
    title: "WedPlan",
    problem:
      "Couples have to find, compare and pay wedding vendors one by one. WedPlan brings customers, vendors and admins into one platform.",
    summary:
      "A wedding planning platform with separate dashboards for customers, vendors and admins, online payments with Stripe, and Google sign-in.",
    highlights: ["3 user roles: customer, vendor and admin", "Stripe payments with webhooks", "Google sign-in and JWT-secured API"],
    stack: ["Next.js", "Better Auth", "Stripe", "JWT"],
    live: "https://wedplan-nine.vercel.app/",
    code: "https://github.com/maria-dev4/wedplan",
    server: "https://github.com/maria-dev4/wedplan-server",
    image: "/projects/wedplan.jpg",
  },
  {
    id: "02",
    title: "RailTix",
    problem:
      "Two people can end up buying the same train seat. RailTix holds seats for 10 minutes and books them atomically, so a seat is never sold twice.",
    summary:
      "A railway ticket booking app for Bangladesh. Search trains, pick seats on a live seat map, hold them for 10 minutes and check out to get a PNR. Atomic booking prevents double-booking.",
    highlights: ["Live seat map with a 10-minute hold", "Atomic booking, no double-booking", "E-ticket with QR code and PDF download"],
    stack: ["Next.js", "Tailwind CSS", "Node.js", "Express", "MongoDB", "JWT", "Zod"],
    live: "https://railtix-client.vercel.app/",
    code: "https://github.com/maria-dev4/railway-ticket-booking",
    image: "/projects/railtix.png",
  },
  {
    id: "03",
    title: "Handoff",
    problem:
      "Courier companies need to move parcels across branches and collect payments safely, while customers want tracking that never exposes private data.",
    summary:
      "A courier management platform with dashboards for customers, branch operators and admins, SSLCommerz sandbox payments, cash on delivery, and public parcel tracking that hides private data.",
    highlights: ["SSLCommerz sandbox payments and cash on delivery", "Append-only parcel tracking history", "Branch map built with Leaflet"],
    stack: ["Next.js", "MongoDB", "Tailwind CSS", "Leaflet", "SSLCommerz"],
    live: "https://handoff-web-tan.vercel.app/",
    code: "https://github.com/maria-dev4/handoff",
    image: "/projects/handoff.png",
  },
];

export const skills = [
  { label: "Languages", items: ["JavaScript", "TypeScript", "HTML", "CSS"] },
  { label: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
  { label: "Backend", items: ["Node.js", "Express", "MongoDB", "Mongoose", "REST APIs", "JWT"] },
  { label: "Tools", items: ["Git", "GitHub", "Vercel", "Stripe", "SSLCommerz"] },
];
