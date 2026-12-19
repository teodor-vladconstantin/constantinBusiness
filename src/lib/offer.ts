// Static copy for the home page and About page. Project content stays in the database.

// Projects shown first on the home page, in this order. Everything else goes to the carousel.
export const featuredOrder = ["airlife", "molted", "nyra"] as const;

// Live preview per featured project. Nyra is an internal tool and has no embed.
// airlife.ro sends X-Frame-Options SAMEORIGIN. Set ready to true after the AirLife site allows
// frame-ancestors for this domain. Until then the card shows the screenshot.
export const embeds: Record<string, { url: string; ready: boolean } | undefined> = {
  airlife: { url: "https://airlife.ro", ready: false },
  molted: { url: "https://www.molted.eu/en/", ready: true },
};

export const packages = [
  {
    id: "launch",
    name: "Launch",
    time: "1 week",
    from: "400",
    forWho: "A site or landing page that brings in inquiries.",
    items: ["Design and build on Next.js", "Contact form with spam protection", "Basic SEO and analytics", "Deployed on Vercel with your domain"],
  },
  {
    id: "build",
    name: "Build",
    time: "2 to 3 weeks",
    from: "1,500",
    forWho: "A web app or internal tool for one team.",
    items: ["Login and roles", "Database and admin screen", "Integrations with the tools you already use", "Handover with documentation"],
  },
  {
    id: "automate",
    name: "Automate",
    time: "1 week",
    from: "500",
    forWho: "A manual process turned into an automated flow.",
    items: ["AI step or n8n workflow", "Connected to your email, sheets or CRM", "Error alerts", "Short video walkthrough"],
  },
] as const;

export const terms = [
  "50% upfront, the rest on delivery.",
  "Two revision rounds are included.",
  "You receive the code at final payment.",
  "Monthly maintenance from 50 EUR.",
];

export const process = [
  { title: "Brief", text: "You describe the problem and the budget in a few lines. I reply within a day." },
  { title: "Written scope", text: "One page with what ships, what does not, the price and the date." },
  { title: "Staged delivery", text: "You see a working version every few days and react to it." },
  { title: "Handover", text: "Code, accounts and a short guide move to you. I stay available for fixes." },
];

export const faq = [
  { q: "How long does a project take?", a: "Most projects take one to three weeks. The written scope states the date before work starts." },
  { q: "What does it cost?", a: "Fixed price per project, agreed in the scope. Launch starts at 400 EUR, Build at 1,500 EUR and Automate at 500 EUR." },
  { q: "Who owns the code?", a: "You do. The code and the accounts it runs on move to you at final payment." },
  { q: "I am not technical. Is that a problem?", a: "The brief is plain language about how the work happens today. I translate it into the technical decisions and explain each one." },
  { q: "What if the scope changes?", a: "Small changes fit inside the revision rounds. Larger ones get a written addendum with price and date before I start them." },
  { q: "Which languages do you work in?", a: "Romanian and English." },
];

export const experience = [
  {
    when: "2026 to now",
    what: "Independent",
    where: "Fixed-price web apps, internal tools and AI integrations for small teams",
    points: ["AirLife, an online shop: Stripe checkout, delivery pages, local SEO and Merchant Center", "Nyra, an AI recruiting tool built for one company with a structure ready for more", "Joben, a resume builder with an ATS check that works without an account"],
  },
  {
    when: "Nov 2026",
    what: "High School Innovation Challenge, semifinal",
    where: "Molted, with team FOCS",
    points: ["Molted reached the semifinal, one of the top 10 teams in Romania", "Forward deployed engineer in a team of four, with the business, cost and client-acquisition parts of the pitch"],
  },
  {
    when: "Now",
    what: "Team Lead",
    where: "ThinkUp Academy",
    points: ["Leads the tech team on the academy platform", "Built the ambassador students platform and a recruitment system on the academy site", "Cut tooling costs by 40% by replacing paid tools with in-house ones"],
  },
];

export const certificates = [
  "Cambridge English Advanced (CAE), grade A, C2 level",
  "Make Advanced",
];
