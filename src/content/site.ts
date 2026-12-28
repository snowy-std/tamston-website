export const SITE = {
  name: "Tamston",
  // Set NEXT_PUBLIC_SITE_URL when the site goes live on another address, so search engines get the right links.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://tamston.com",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "hello@tamston.com",
  base: "Pakistan",
  hours: "Pakistan time (UTC+5). Calls in your morning from the UK and Europe, or your evening from the US",
  description:
    "Tamston is a software house that designs, builds and runs custom platforms, web and mobile apps, and AI automation for growing companies. You own every line.",
  year: 2026,
};

export const NAV = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/process", label: "Process" },
  { href: "/stories", label: "Stories" },
  { href: "/about", label: "About" },
];

/** The main offer (home page). Prices and terms come from the owner's offer document, December 2026. */
export const OFFER = {
  title: "Replace your spreadsheet. Upgrade your business.",
  body: "You know the one. Forty tabs, three colours, and one person who understands it. We turn it into a secure web app your whole team can use.",
  points: ["A web app for one workflow", "Your data, moved across", "A login for everyone, with the right access", "Testing with your team", "Training and a written guide"],
  price: "From $3,500",
  time: "Usually 3 to 5 weeks",
  scope: "That covers one spreadsheet and one workflow. More spreadsheets, mobile apps and bigger integrations get their own quote.",
};

export type Package = { name: string; body: string; price: string };

export type MockKey = "dashboard" | "billing" | "phone" | "flow" | "api" | "terminal" | "chat" | "board";

export const SERVICES: {
  id: string;
  name: string;
  tags: string[];
  /** The problem, the way a client says it. */
  pain: string;
  summary: string;
  points: string[];
  mock: MockKey;
  /** A ready-sized first project, with its starting price. */
  start?: Package;
  /** A project that shows this service at work: its slug in work.ts. */
  proof?: string;
}[] = [
  {
    id: "platforms",
    proof: "kestrel",
    name: "Custom platforms",
    tags: ["Operations systems", "Client management", "Team workflows"],
    pain: "We run on spreadsheets.",
    summary: "Ten tabs, five apps and one person who knows how it all fits. We turn that into one system, built around the way you work.",
    points: ["Workflows, roles and permissions", "A history of every change, by whom", "Migration from spreadsheets and old tools"],
    mock: "dashboard",
    start: { name: "Spreadsheet to system", body: "One spreadsheet becomes one web app for your team. Usually 3 to 5 weeks.", price: OFFER.price },
  },
  {
    id: "web",
    proof: "nexus-crm",
    name: "Web apps & SaaS",
    tags: ["Customer portals", "SaaS products", "Online payments"],
    pain: "Customers can’t do it online.",
    summary: "Your customers want to log in, pay and get on with their day. We build the product that lets them.",
    points: ["Accounts, teams and roles", "Subscriptions and invoicing", "New features released every week or two"],
    mock: "billing",
  },
  {
    id: "mobile",
    name: "Mobile apps",
    tags: ["iPhone & Android", "Customer apps", "Field team apps"],
    pain: "My team isn’t at a desk.",
    summary: "One app for iPhone and Android, for your customers or your field team. It keeps working when the signal doesn’t.",
    points: ["iOS and Android from one codebase", "Works without signal, syncs when back online", "Push notifications and store release"],
    mock: "phone",
  },
  {
    id: "ai",
    proof: "fernway",
    name: "Automation & AI",
    tags: ["AI assistants", "Invoice & form reading", "Workflow automation"],
    pain: "We type the same thing all day.",
    summary: "Someone on your team copies orders out of emails for a living. Let software do the typing, and let them check what matters.",
    points: ["Invoices, forms and emails read automatically", "Assistants grounded in your own data", "Human approval where it counts"],
    mock: "flow",
    start: { name: "Document intake", body: "Orders in emails and PDFs become clean entries your team checks. We look at your own documents before we quote.", price: "From $4,000" },
  },
  {
    id: "integrations",
    name: "Integrations & APIs",
    tags: ["Payment gateways", "Accounting sync", "Connected tools"],
    pain: "Our tools don’t talk.",
    summary: "Your shop, your payments and your accounts don’t talk, so your team carries the news between them. We connect them, and you type things once.",
    points: ["Data kept in step both ways, with alerts if it fails", "APIs for your partners and apps", "Instant updates between systems"],
    mock: "api",
    start: { name: "Integration bridge", body: "Two of your tools, kept in step. We check the connection for two weeks after launch, free.", price: "From $2,500" },
  },
  {
    id: "data",
    proof: "mercury",
    name: "Data & analytics",
    tags: ["Live dashboards", "Data pipelines", "Forecasting"],
    pain: "Nobody trusts the numbers.",
    summary: "Monday morning shouldn’t start with building a report. We put the numbers from every tool in one place, and they update themselves.",
    points: ["Shopify, Stripe, accounting and CRM data pulled into one database", "Dashboards your team checks daily, and reports that send themselves", "Sales, demand and stock forecasts"],
    mock: "dashboard",
    start: { name: "Operations dashboard", body: "The numbers we agree on, on one screen. The planning session is free.", price: "From $2,000" },
  },
];

/** When a ready-made tool is the better answer, and when it isn’t. */
export const BUY_OR_BUILD: { title: string; points: string[] }[] = [
  { title: "Buy an app if", points: ["Lots of companies work the way you do.", "One app would cover nearly all of it.", "You need it by Monday."] },
  { title: "Build your own if", points: ["You pay for five apps and still copy things between them.", "The way you work is the reason customers pick you.", "One spreadsheet is holding up the whole company."] },
];

/** The self-check on the Services page. */
export const SIGNS = [
  "Only one person understands the spreadsheet.",
  "The same order gets typed into two places.",
  "Customers phone to ask where things are.",
  "Monday starts with building a report.",
  "You pay for an app nobody opens.",
  "Two people changed the file, and one lost their work.",
];

/** What every first project includes. */
export const INCLUDED = ["A fixed price before we start", "Your data, moved across", "A login for everyone", "Testing with your team", "Training and a written guide", "Code and accounts in your name"];

/** `short` sits in the timeline at the top of the Process page, the rest on the step's card. */
export const PROCESS: { title: string; short: string; body: string; you: string; outputs: string[] }[] = [
  {
    title: "Discover",
    short: "We find what slows you down.",
    body: "We watch your team do the real work, workarounds and all. Then we show you where the time goes.",
    you: "Show us a normal day.",
    outputs: ["A map of how you work", "A list of what to fix", "A fixed price for the design"],
  },
  {
    title: "Design",
    short: "You try it before we build it.",
    body: "You click through the screens before anyone writes code. Change your mind here. It’s cheap.",
    you: "Click around. Tell us what feels wrong.",
    outputs: ["Screens you can try", "A plan of the whole system", "A price for each part"],
  },
  {
    title: "Build",
    short: "Something new every week or two.",
    body: "You won’t wait six months for a big reveal. Every week or two there’s something new to use.",
    you: "Use it. Complain early.",
    outputs: ["Working software, early", "Short written updates", "A list of what’s next"],
  },
  {
    title: "Launch",
    short: "You pick the day. We do the moving.",
    body: "We move your data, train your team and give the old spreadsheet a proper goodbye.",
    you: "Pick the day.",
    outputs: ["Your data, moved", "Training for your team", "A written guide"],
  },
  {
    title: "Run",
    short: "We keep it healthy. Or you take over.",
    body: "We watch it, fix it and keep making it better. Or your own developers take it from here.",
    you: "Get on with your business.",
    outputs: ["Someone watching it", "Fixes and support", "A clean handover, any time"],
  },
];

/** One round of the Build step: ten working days. */
export const ROUND: [string, string][] = [
  ["Day 1", "We agree what comes next. You choose what matters most."],
  ["Day 5", "You get a short written update. No meeting needed."],
  ["Day 10", "You use the new part and tell us what’s wrong with it. Then we go again."],
];

export const WHAT_IF: [string, string][] = [
  ["I change my mind?", "You see the new price first. Then you decide."],
  ["My team hates it?", "They try the screens in Design, before anyone writes code. That’s the best time to hate it."],
  ["I want to stop?", "Stop after any step. Everything we’ve finished is yours, code included."],
  ["It breaks after launch?", "On the monthly plan, we find it and fix it. If your own team runs it, they have a written guide."],
];

export const ENGAGEMENT = [
  {
    step: "Start here",
    title: "Discovery",
    price: "From $750",
    body: "A small first step at a fixed price. You find out what’s broken, what to do about it and what it costs. You keep it all, even if we never build.",
    points: ["Fixed scope and price", "Yours to keep", "Start the build within 60 days and the full fee comes off its price"],
  },
  {
    step: "Then",
    title: "Build",
    price: "Fixed quotes",
    body: "We build in parts. Each part has its own price, agreed before we start. Stop whenever you like.",
    points: ["A price for each part", "Something new every week or two", "Code in your accounts from day one"],
  },
  {
    step: "After launch",
    title: "Run",
    price: "Monthly plan",
    body: "We look after it and keep improving it. Or we hand it to your own developers, with a written guide.",
    points: ["We spot problems and fix them", "Improvements each month", "Handover whenever you want"],
  },
];

/** The letter on the home page. */
export const LETTER = {
  body: [
    "It’s late, and you’re fixing a spreadsheet. Cell F47 says #REF! and nobody knows why.",
    "So you bought an app. Then another one. Each fixed one thing and gave you one more password.",
    "We build the system that should have been there all along. It fits how you work, and you own it.",
  ],
  ps: "If a ready-made tool would do the job, we’ll tell you so on the first call. It’s free, and so is the advice.",
};

export const PROMISES: [string, string][] = [
  ["The price is the price.", "Every phase has a fixed quote before it starts. If the plan changes, you see the new quote first."],
  ["It’s yours from day one.", "The code, the accounts, the domain and the data are in your name. Leave any time and take it all with you."],
  ["Pay for Discovery, get it back.", "Start building within 60 days and the full fee comes off the build price. If you don’t build with us, you still keep the plan."],
  ["We’ll talk you out of it.", "If a ready-made tool fits, buy that. We’ll say so, even when it costs us the job."],
];

export const FAQ: [string, string][] = [
  ["What does Tamston actually do?", "We build the software a growing company runs on: internal platforms, web apps and SaaS, mobile apps, AI automation, integrations and data analytics. We design it, build it and keep it running. You own the code, the cloud accounts and the data from the first day."],
  ["What will it cost me?", "The first call is free. Discovery starts from $750, and the full fee comes off the build price if you start building within 60 days. Replacing one spreadsheet with a web app starts from $3,500. Every phase gets a fixed quote before it starts, so there are no open-ended hourly bills."],
  ["How long does it take?", "Replacing one spreadsheet usually takes 3 to 5 weeks. Bigger systems are built in phases, and you get something new to use every week or two."],
  ["Why not just buy an app?", "Often you should, and we’ll tell you when. Call us when you’re paying for five of them and still copying things from one to another by hand."],
  ["Why not hire a developer?", "For some companies that’s the right move. But a good system needs design, code, testing and someone to look after it, which is a lot to ask of one person. We bring all of it for as long as you need it, then leave you a written guide."],
  ["I’ve been burned by developers before. Why are you different?", "Don’t trust us. Check us. The code sits in your accounts from day one. Each phase has a fixed price. You see working software every week or two. And you can stop after any step and take everything with you."],
  ["Can you take over an existing system?", "Often, yes. We read the code first and tell you plainly what we find. Then we suggest whether to improve it or replace parts of it."],
  ["Where is the team, and when do you work?", "We’re based in Pakistan and work with teams in the UK, Europe and the US. Calls happen in your morning from the UK and Europe, or your evening from the US. Written updates mean nothing waits for a meeting."],
  ["What happens after launch?", "You choose. We keep running and improving it on a monthly plan, or we hand it to your own team with a guide and a walkthrough."],
];

/** The people on the About page. `photo`: put the picture in public/team/ and add "/team/ali.jpg" (portrait, about 1000 x 1300). */
export const TEAM: { name: string; role?: string; photo?: string }[] = [
  { name: "Ali Nasir" },
  { name: "Abdullah Babar" },
  { name: "Farzan" },
  { name: "Saad Ali" },
];

/** The free call, in three parts of ten minutes. */
export const CALL: [string, string][] = [
  ["You talk.", "Tell us about a normal day, and the part of it that drives you mad."],
  ["We ask.", "Who does what, in which tool, and what happens when it goes wrong."],
  ["You get an answer.", "What we’d do about it, and roughly what it costs. Even if the answer is “don’t build anything”."],
];

export const WONT: [string, string][] = [
  ["Lock you in.", "It’s built with common tools, in your accounts. Another good team could take over tomorrow."],
  ["Run up the hours.", "You get a fixed price before each part starts. If the plan changes, you see the new price first."],
  ["Sell you extras.", "If a tool you can buy does the job, we’ll tell you, even when it means less work for us."],
  ["Make things up.", "Every client and number on this site is real, or marked as a sample."],
];

export const NEXT_STEPS: [string, string][] = [
  ["You write to us", "A few plain sentences are enough. Nobody checks your spelling."],
  ["We write back", "With a question or two, and a time for the call."],
  ["We talk", "Thirty minutes, free, about how your business runs today."],
  ["You get a plan", "What the first step covers and what it costs, in writing. Then you decide."],
];
