export const SITE = {
  name: "Tamston",
  url: "https://tamston.com",
  email: "hello@tamston.com",
  base: "Pakistan",
  hours: "Pakistan time (UTC+5). Calls in your morning from the UK and Europe, or your evening from the US",
  description:
    "Tamston is a software house that designs, builds and runs custom platforms, web and mobile apps, and AI automation for growing companies. You own every line.",
  year: 2026,
};

export const NAV = [
  { href: "/services", label: "Services" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "About" },
];

export type MockKey = "dashboard" | "billing" | "phone" | "flow" | "api" | "terminal" | "chat" | "board";

export const SERVICES: {
  id: string;
  name: string;
  tags: string[];
  summary: string;
  points: string[];
  mock: MockKey;
}[] = [
  {
    id: "platforms",
    name: "Custom platforms",
    tags: ["Operations systems", "Client management", "Team workflows"],
    summary: "The system your team works in all day, built around your workflow instead of a template.",
    points: ["Workflows, roles and permissions", "A history of every change, by whom", "Migration from spreadsheets and old tools"],
    mock: "dashboard",
  },
  {
    id: "web",
    name: "Web apps & SaaS",
    tags: ["Customer portals", "SaaS products", "Online payments"],
    summary: "Customer-facing products that are secure, fast and multi-tenant, with sign-up, payments and team management built in.",
    points: ["Accounts, teams and roles", "Subscriptions and invoicing", "New features released every week or two"],
    mock: "billing",
  },
  {
    id: "mobile",
    name: "Mobile apps",
    tags: ["iPhone & Android", "Customer apps", "Field team apps"],
    summary: "Apps for your customers or your field team, from one codebase, working when the signal doesn’t.",
    points: ["iOS and Android from one codebase", "Works without signal, syncs when back online", "Push notifications and store release"],
    mock: "phone",
  },
  {
    id: "ai",
    name: "Automation & AI",
    tags: ["AI assistants", "Invoice & form reading", "Workflow automation"],
    summary: "Repetitive work handled by software: documents read, requests routed, replies drafted, with a person approving what matters.",
    points: ["Invoices, forms and emails read automatically", "Assistants grounded in your own data", "Human approval where it counts"],
    mock: "flow",
  },
  {
    id: "integrations",
    name: "Integrations & APIs",
    tags: ["Payment gateways", "Accounting sync", "Connected tools"],
    summary: "Your tools connected so data is entered once and moves correctly: payments, accounting, CRM, shipping.",
    points: ["Data kept in step both ways, with alerts if it fails", "APIs for your partners and apps", "Instant updates between systems"],
    mock: "api",
  },
  {
    id: "data",
    name: "Data & analytics",
    tags: ["Live dashboards", "Data pipelines", "Forecasting"],
    summary: "The numbers from every tool you use, in one place, cleaned and updated automatically, so decisions come from data you trust.",
    points: ["Shopify, Stripe, accounting and CRM data pulled into one database", "Dashboards your team checks daily, and reports that send themselves", "Sales, demand and stock forecasts"],
    mock: "dashboard",
  },
];

export const PROCESS = [
  {
    title: "Discover",
    body: "We map how work actually moves through your business today, and where it breaks.",
    outputs: ["Process map", "Problem brief", "Fixed quote for design"],
  },
  {
    title: "Design",
    body: "Data model, architecture and screens designed together, then split into phases you fund one at a time.",
    outputs: ["Clickable prototype", "System blueprint", "Phased plan"],
  },
  {
    title: "Build",
    body: "Working releases into your own environment every week or two. Your team uses it while it’s being finished.",
    outputs: ["Weekly releases", "Written updates", "Shared backlog"],
  },
  {
    title: "Launch",
    body: "Data migrated, people trained, old tools retired on a date you choose, with a rollback plan ready.",
    outputs: ["Migration", "Training", "Runbook"],
  },
  {
    title: "Run",
    body: "We monitor, fix and keep improving. Or we hand everything to your own team, documented.",
    outputs: ["Monitoring", "Support", "Clean handover"],
  },
];

export const ENGAGEMENT = [
  {
    step: "Start here",
    title: "Discovery",
    body: "A short, fixed-price piece of work. You get a clear problem brief, a process map and a plan, and you keep them whether or not we build.",
    points: ["Fixed scope and price", "Workshops with your team", "Yours to keep"],
  },
  {
    step: "Then",
    title: "Build",
    body: "The system is delivered in phases. Each phase is quoted before it starts, so you decide how far to go and when.",
    points: ["Quoted phase by phase", "Releases every week or two", "Code in your accounts from day one"],
    featured: true,
  },
  {
    step: "After launch",
    title: "Run",
    body: "Monitoring, fixes and steady improvements on a monthly plan. Or a documented handover to your own developers.",
    points: ["Monitoring and alerts", "Improvements each month", "Handover whenever you want"],
  },
];

export const FAQ: [string, string][] = [
  ["What is Tamston?", "Tamston is a software house based in Pakistan. We design, build and run custom software for growing companies: internal platforms, web apps and SaaS, mobile apps, AI automation, integrations and data analytics. You own the code, the cloud accounts and the data from the first day."],
  ["Who do you work with?", "Growing companies whose operations have outgrown off-the-shelf tools. We work remotely with teams in the UK, Europe and the US."],
  ["Do we own the code?", "Yes. Code, cloud accounts, domains and documentation are in your name from the first day. You can take the system to another team at any time."],
  ["How do you price?", "Discovery is a fixed price. Build work is quoted phase by phase before each phase starts, so there are no open-ended hourly bills."],
  ["Can you take over an existing system?", "Often, yes. We start by reviewing the code and infrastructure, tell you plainly what we find, and propose whether to improve it or replace parts of it."],
  ["Where is the team, and when do you work?", "We’re based in Pakistan. Calls happen in your morning from the UK and Europe, or your evening from the US, and written updates mean nothing waits on a meeting."],
  ["What happens after launch?", "Either we keep running and improving the system on a monthly plan, or we hand it over to your team with documentation and a walkthrough. Your choice."],
];

export const WONT: [string, string][] = [
  ["Lock you in", "No proprietary frameworks, no hosting only we can reach. Everything is built so another competent team could take over."],
  ["Bill by the hour, open-ended", "Every phase is scoped and quoted before it starts. If the scope changes, the quote changes first."],
  ["Build what you don’t need", "If an off-the-shelf tool does the job, we’ll tell you, even when it means a smaller project for us."],
  ["Invent results", "You won’t see made-up case studies or stats on this site. Judge us on a discovery."],
];

export const NEXT_STEPS: [string, string][] = [
  ["You send a brief", "A few sentences about what isn’t working is enough."],
  ["We reply", "With questions, or a time for a call."],
  ["A call", "Thirty to sixty minutes on how your business runs today."],
  ["A discovery proposal", "Fixed scope, fixed price, in writing."],
];
