export type Shot = { src: string; w: number; h: number; alt: string };
export type SceneKey = "fernway" | "kestrel" | "nexus" | "mercury" | "allocation" | "clinvolt";

/** Rule for all text here: short sentences and everyday words. Someone outside the trade must understand it. */
export type Project = {
  slug: string;
  name: string;
  /** One sentence: what it does for people. */
  line: string;
  /** Shown on the Work page under the name. */
  short: string;
  field: string;
  /**
   * Public address of the product. Adding it shows an "Open" button on both pages. Set it only when a stranger can
   * open it. On 28 Dec 2026 clinvolt.com timed out and fernway-app.netlify.app asked for a Netlify login.
   */
  live?: string;
  /** Real screen, used only as the preview picture when the page is shared. */
  cover?: Shot;
  who: string;
  before: string;
  now: string;
  /** `reel` is the number of the feature in features.ts that this step plays. */
  steps: { title: string; body: string; reel: number }[];
  scene: { key: SceneKey; title: string; body: string };
  /** Button that jumps to the scene. Left out when the page has no scene. */
  demo?: string;
  /** What the moving picture at the top shows, for people who cannot see it. */
  motion: string;
  /** Is it a product, a demo or an idea? Said plainly. */
  honest: string;
  stack?: string;
};

const shot = (path: string, w: number, h: number, alt: string): Shot => ({ src: `/work/${path}.webp`, w, h, alt });

export const PROJECTS: Project[] = [
  {
    slug: "fernway",
    name: "Fernway",
    short: "Freight prices, sent in minutes.",
    line: "Helps shipping companies answer a customer with the right price, fast.",
    field: "#0d3b46",
    cover: shot("fernway/z-prices", 1780, 910, "Three shipping companies side by side, with the cost, price and profit of each."),
    who: "Small companies that arrange shipping for other businesses.",
    before: "Prices were hunted down in emails and spreadsheets. Customers waited.",
    now: "The email comes in, the prices line up, and one click sends them.",
    steps: [
      { title: "A customer writes.", body: "Amy wants to send two pallets from Manchester to Dubai. Fernway reads her email and fills in the form.", reel: 0 },
      { title: "The prices line up.", body: "You see who is cheapest, who is fastest and what you earn. Then you send it.", reel: 2 },
      { title: "The bill gets checked.", body: "The shipping company asked for £64 too much. Fernway caught it.", reel: 5 },
    ],
    scene: { key: "fernway", title: "Watch it work.", body: "Amy forgot to say how high the pallets are. Fernway asks her, then shows the prices." },
    demo: "Watch it work",
    motion: "A film of Fernway: it reads an email, compares three prices, gets a yes, follows the shipment, checks the bill and shows the profit.",
    honest: "Fernway is our own product. It is not open to the public yet. The names and prices here are made up.",
    stack: "Next.js, React and TypeScript for the screens. Java 21 and Spring Boot on the server. PostgreSQL for the data. Emails are read by written rules and Mistral, an open source model.",
  },
  {
    // Written from the owner's brief: no repo, and the site could not be opened. No screens, stack or numbers until we have them.
    slug: "clinvolt",
    name: "Clinvolt",
    short: "From first message to first visit.",
    line: "Helps clinics turn a message into a booked visit.",
    field: "#9a4410",
    who: "Beauty and wellness clinics.",
    before: "Messages got missed, and people booked somewhere else.",
    now: "Every message gets an owner, an answer and a next step.",
    steps: [
      { title: "Someone asks.", body: "Each new person is saved and scored, so the clinic knows who to answer first.", reel: 0 },
      { title: "One person replies.", body: "The message goes to someone on the team, and follow-ups are part of the plan.", reel: 2 },
      { title: "They come in.", body: "The visit is booked, and the clinic can see how many messages became visits.", reel: 4 },
    ],
    scene: { key: "clinvolt", title: "", body: "" },
    motion: "A film of Clinvolt: a message arrives, the person is scored, followed up and booked.",
    honest: "The moving pictures on this page are our drawings, with made-up names. They are not screens from the app.",
  },
  {
    slug: "kestrel",
    name: "Kestrel",
    short: "Every repair job on one board.",
    line: "Shows a repair company who is going where, and when.",
    field: "#2a45d8",
    cover: shot("kestrel/z-board", 2100, 1300, "A week plan with jobs waiting on the left and each engineer’s days on the right."),
    who: "Companies that send engineers out to fix things.",
    before: "Jobs in a spreadsheet, updates on WhatsApp, job sheets on paper.",
    now: "The office, the engineer and the invoice all use the same job.",
    steps: [
      { title: "Pick a job.", body: "New jobs wait in a list. Urgent ones are marked in red.", reel: 0 },
      { title: "Give it to an engineer.", body: "They see the address, the machine and what to check, and tick things off as they go.", reel: 2 },
      { title: "Send the bill.", body: "When the job is done, the invoice is already written.", reel: 3 },
    ],
    scene: { key: "kestrel", title: "Try it yourself.", body: "Pick a job on the left. Then click a day. Dan’s Monday is full, so see what happens there." },
    demo: "Try the demo",
    motion: "A film of Kestrel: a job is dragged to an engineer, a full day is refused, the checklist is ticked and the invoice is ready.",
    honest: "Kestrel is a demo we built. The company in it is made up. It can’t send invoices to accounting software yet, and it needs an internet connection.",
    stack: "Next.js, React and TypeScript for the screens. PostgreSQL on Supabase for the data, with the booking rules inside the database.",
  },
  {
    slug: "mercury",
    name: "Mercury",
    short: "Know how long a design takes.",
    line: "Tells a design studio how much time each design really took.",
    field: "#8f181b",
    cover: shot("mercury/z-timer", 2000, 642, "A designer’s task with a green timer running at 26 minutes 49 seconds."),
    who: "A studio that turns logos into embroidery designs.",
    before: "Nobody knew how many hours went into changes.",
    now: "A timer runs while the work is open, so every change is counted.",
    steps: [
      { title: "Open the task.", body: "The timer starts by itself. It stops when the designer sends the work.", reel: 0 },
      { title: "Say why it changed.", body: "Was it a mistake, or did the client change their mind? Each change gets a reason.", reel: 1 },
      { title: "See the real time.", body: "One page shows how long each person and each client took.", reel: 5 },
    ],
    scene: { key: "mercury", title: "One logo. Three tries.", body: "The first version took 45 minutes. The changes took 35 more. Waiting time is not counted." },
    demo: "Watch it work",
    motion: "A film of Mercury: the timer runs, a change gets a reason, the manager approves and the report is made.",
    honest: "Mercury is an internal tool for a studio. It tracks design work; it does not draw the designs. The names here are samples.",
    stack: "React, TypeScript and Vite for the screens. Java 23 and Spring Boot on the server. PostgreSQL for the data. Live updates over WebSocket.",
  },
  {
    slug: "nexus-crm",
    name: "Nexus CRM",
    short: "Call the right customer first.",
    line: "Shows a sales team who to call next, and why.",
    field: "#12213f",
    cover: shot("nexus-crm/z-pipeline", 2200, 917, "Possible customers sorted into columns, from new to contacted, each with a score."),
    who: "Sales teams with more names than time.",
    before: "A long list, no order, and forgotten follow-ups.",
    now: "Every person has a score, an owner and a next step.",
    steps: [
      { title: "Everyone gets a score.", body: "A phone number adds 10 points. Being the boss adds 15. You choose the rules.", reel: 1 },
      { title: "Move them along.", body: "Drag a customer from one column to the next as the talk goes on.", reel: 2 },
      { title: "See what’s coming.", body: "Add up the open deals and you know what the next months may bring.", reel: 6 },
    ],
    scene: { key: "nexus", title: "From 0 to 100.", body: "This is one sample customer. Each thing we know about them adds points." },
    demo: "Watch it work",
    motion: "A film of Nexus CRM: a list comes in, customers get scores, one moves to the next step and the coming sales add up.",
    honest: "Nexus CRM works today. The clinics and people here are made up. Signing in with Gmail and online payments are planned, not built.",
    stack: "React, TypeScript and Vite for the screens. Java 21 and Spring Boot on the server. PostgreSQL and Redis for the data. An Android app in Kotlin for phone calls.",
  },
  {
    slug: "resource-allocation",
    name: "Resource Allocation",
    short: "See who has too much work.",
    line: "Shows who has too much work, and who can help.",
    field: "#17362c",
    cover: shot("resource-allocation/board", 2432, 1452, "A plan with eight people and eight weeks. Weeks with too much work are marked in red."),
    who: "Managers who plan work for a team.",
    before: "Two projects booked the same person, and nobody noticed.",
    now: "The busy weeks turn red, and the tool suggests a fix.",
    steps: [],
    scene: { key: "allocation", title: "Go on, fix the plan.", body: "Red means too much work. Click a red week, then choose a fix on the side." },
    demo: "Try the planner",
    motion: "A film of Resource Allocation: one person has too much work, a fix is suggested and the new plan fits.",
    honest: "This is our own idea, not a client project. The plan above really works, but nothing you change is saved.",
    stack: "React and TypeScript, running inside this page.",
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const nextProject = (slug: string) => PROJECTS[(PROJECTS.findIndex((p) => p.slug === slug) + 1) % PROJECTS.length];
