// Newest first, like git log. `graph` picks which piece of the branch drawing
// goes beside the entry; see CareerLog.js. The hashes are just for looks.
export const career = [
  {
    hash: "a3f9c21",
    ref: "HEAD -> main",
    graph: "tip",
    title: "Software Engineer",
    when: "September 2026 to present",
    details: [
      "Software development, infrastructure, automation, AI integration, and IT support in healthcare technology.",
      "Redesigned the company's Angular websites with mobile layouts, SEO, and analytics.",
      "Building an automated pipeline that finds healthcare facilities in CMS data and runs outreach toward partnership contracts.",
    ],
  },
  {
    hash: "7be04d8",
    graph: "merge",
    title: "Merge branch 'wgu'",
    when: "July 2026",
    details: ["B.S. in Computer Science, Western Governors University."],
  },
  {
    hash: "5c1d9e0",
    ref: "wgu",
    graph: "branch",
    title: "Earn a CS degree while working full-time",
    when: "1.5 years",
    details: [],
  },
  {
    hash: "1e82f47",
    graph: "root",
    title: "Lead Trainer / Server, service industry",
    when: "Nearly a decade",
    details: [
      "Trained and mentored staff on operating procedures, point-of-sale systems, and troubleshooting.",
    ],
  },
];
