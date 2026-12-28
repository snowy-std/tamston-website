export type Role = "Design" | "Engineering" | "Delivery";
export type Person = { id: string; name: string; role: Role; leave?: number[] };
export type Booking = { id: string; person: string; project: string; start: number; weeks: number; load: number };
export type Fix = { kind: "move"; booking: string; to: string; label: string; detail: string } | { kind: "delay"; booking: string; start: number; label: string; detail: string };

export const WEEKS = ["4 Jan", "11 Jan", "18 Jan", "25 Jan", "1 Feb", "8 Feb", "15 Feb", "22 Feb"];
export const PROJECTS: Record<string, { name: string; colour: string; ink: string }> = {
  portal: { name: "Customer portal", colour: "#1f5c45", ink: "#ffffff" },
  depot: { name: "Depot rollout", colour: "#c8dcd2", ink: "#17362c" },
  billing: { name: "Billing rebuild", colour: "#e8c468", ink: "#2c2208" },
  mobile: { name: "Field app", colour: "#2b4a6f", ink: "#ffffff" },
  audit: { name: "Access audit", colour: "#d8cfc0", ink: "#2b2720" },
};
export const PEOPLE: Person[] = [
  { id: "ines", name: "Ines Duarte", role: "Design" }, { id: "tom", name: "Tom Barrow", role: "Design" },
  { id: "sana", name: "Sana Mir", role: "Engineering" }, { id: "luca", name: "Luca Ferri", role: "Engineering", leave: [6] }, { id: "grace", name: "Grace Obi", role: "Engineering" }, { id: "jonas", name: "Jonas Weil", role: "Engineering" },
  { id: "petra", name: "Petra Novak", role: "Delivery" }, { id: "omar", name: "Omar Aziz", role: "Delivery" },
];
export const BOOKINGS: Booking[] = [
  { id: "b1", person: "ines", project: "portal", start: 0, weeks: 5, load: 100 }, { id: "b2", person: "ines", project: "mobile", start: 3, weeks: 2, load: 50 },
  { id: "b3", person: "tom", project: "billing", start: 0, weeks: 3, load: 50 }, { id: "b4", person: "tom", project: "audit", start: 6, weeks: 2, load: 50 },
  { id: "b5", person: "sana", project: "portal", start: 1, weeks: 6, load: 100 },
  { id: "b6", person: "luca", project: "billing", start: 0, weeks: 5, load: 100 }, { id: "b7", person: "luca", project: "depot", start: 4, weeks: 2, load: 50 },
  { id: "b8", person: "grace", project: "mobile", start: 2, weeks: 6, load: 50 }, { id: "b9", person: "grace", project: "audit", start: 0, weeks: 3, load: 50 },
  { id: "b10", person: "jonas", project: "depot", start: 0, weeks: 4, load: 100 },
  { id: "b11", person: "petra", project: "portal", start: 0, weeks: 7, load: 50 }, { id: "b12", person: "petra", project: "billing", start: 1, weeks: 4, load: 50 },
  { id: "b13", person: "omar", project: "depot", start: 0, weeks: 6, load: 50 }, { id: "b14", person: "omar", project: "mobile", start: 2, weeks: 5, load: 50 },
];

const covers = (b: Booking, w: number) => w >= b.start && w < b.start + b.weeks;
const span = (start: number, weeks: number) => Array.from({ length: weeks }, (_, i) => start + i);

/** Percent of the week that is booked. */
export const loadOf = (bookings: Booking[], person: string, week: number) => bookings.reduce((sum, b) => sum + (b.person === person && covers(b, week) ? b.load : 0), 0);
/** Percent of the week a person can work: none while on leave. */
export const capacityOf = (person: Person, week: number) => (person.leave?.includes(week) ? 0 : 100);
export const isOver = (bookings: Booking[], person: Person, week: number) => loadOf(bookings, person.id, week) > capacityOf(person, week);
export const conflicts = (bookings: Booking[]) => PEOPLE.flatMap((p) => WEEKS.map((_, w) => ({ person: p.id, week: w })).filter((c) => isOver(bookings, p, c.week)));

export function totals(bookings: Booking[], role?: Role) {
  const people = PEOPLE.filter((p) => !role || p.role === role);
  const sum = (f: (p: Person, w: number) => number) => people.reduce((a, p) => a + WEEKS.reduce((b, _, w) => b + f(p, w), 0), 0);
  const capacity = sum(capacityOf), booked = sum((p, w) => loadOf(bookings, p.id, w));
  const free = sum((p, w) => Math.max(0, capacityOf(p, w) - loadOf(bookings, p.id, w)));
  return { used: Math.round((booked / capacity) * 100), freeDays: free / 20 };
}

const fits = (rest: Booking[], person: Person, b: Booking, start: number) =>
  start + b.weeks <= WEEKS.length && span(start, b.weeks).every((w) => loadOf(rest, person.id, w) + b.load <= capacityOf(person, w));

/** Ways to clear an overbooked week: give the smallest booking to a colleague in the same role, or move it to later weeks. */
export function fixesFor(bookings: Booking[], personId: string, week: number): Fix[] {
  const person = PEOPLE.find((p) => p.id === personId)!;
  const b = bookings.filter((x) => x.person === personId && covers(x, week)).sort((x, y) => x.load * x.weeks - y.load * y.weeks)[0];
  if (!b) return [];
  const rest = bookings.filter((x) => x.id !== b.id), project = PROJECTS[b.project].name;
  const moves: Fix[] = PEOPLE.filter((p) => p.id !== personId && p.role === person.role && fits(rest, p, b, b.start))
    .map((p) => ({ kind: "move", booking: b.id, to: p.id, label: `Give ${project} to ${p.name}`, detail: `${p.name.split(" ")[0]} has room in ${b.weeks === 2 ? "both" : `all ${b.weeks}`} weeks` }));
  const later = span(b.start + 1, WEEKS.length).find((s) => fits(rest, person, b, s));
  return later === undefined ? moves : [...moves, { kind: "delay", booking: b.id, start: later, label: `Start ${project} on ${WEEKS[later]}`, detail: `${later - b.start} ${later - b.start === 1 ? "week" : "weeks"} later, ${person.name.split(" ")[0]} stays on it` }];
}

export const applyFix = (bookings: Booking[], fix: Fix) => bookings.map((b) => (b.id !== fix.booking ? b : fix.kind === "move" ? { ...b, person: fix.to } : { ...b, start: fix.start }));
