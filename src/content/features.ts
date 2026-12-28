/**
 * Every feature shown as a small moving picture on the case studies.
 * Only things the product really does (checked in its code). Clinvolt comes from the owner's brief.
 */
export type Feature = { title: string; body: string } & (
  | { kind: "read"; text: (string | [string])[]; fields: [string, string][] }
  | { kind: "rows"; rows: [string, string][]; mark: number; good?: boolean; note: string }
  | { kind: "track"; stops: string[] }
  | { kind: "board"; cols: string[]; card: string; others: [number, number, string][]; note: string }
  | { kind: "bars"; bars: [string, number, string][]; limit?: number }
  | { kind: "checks"; items: string[] }
  | { kind: "chat"; msgs: ["in" | "out", string][] }
  | { kind: "doc"; head: string; total: string; stamp: string }
  | { kind: "import"; file: string; map: [string, string][] }
  | { kind: "rule"; when: string; then: string }
  | { kind: "clock"; pause: string; end: string }
  | { kind: "search"; query: string; results: string[]; hit: number }
);

export const FEATURES: Record<string, Feature[]> = {
  fernway: [
    { title: "Reads the email", body: "It finds the facts and fills in the form.", kind: "read", text: ["We need to send ", ["2 pallets"], " from ", ["Manchester"], " to ", ["Dubai"], ". Total ", ["520 kg"], "."], fields: [["Pallets", "2"], ["From", "Manchester"], ["To", "Dubai"], ["Weight", "520 kg"]] },
    { title: "Asks what’s missing", body: "One question, instead of a wrong price.", kind: "chat", msgs: [["out", "How high is each one?"], ["in", "160 cm high."], ["out", "Thank you, Amy."]] },
    { title: "Compares carriers", body: "All the prices, next to each other.", kind: "rows", rows: [["Blue Meridian, 31 days", "£766"], ["Falcon Crest, 2 days", "£2,068"], ["Skylark, 4 days", "£1,792"]], mark: 0, good: true, note: "Cheapest" },
    { title: "Customer says yes online", body: "They open a link and accept the price.", kind: "doc", head: "Your price", total: "£766", stamp: "Accepted" },
    { title: "Follows the shipment", body: "Everyone can see where it is.", kind: "track", stops: ["Booked", "At sea", "In port", "Delivered"] },
    { title: "Checks every bill", body: "If a carrier asks for too much, you see it.", kind: "rows", rows: [["Freight", "£1,108"], ["Customs papers", "£60"], ["Collection", "£45"]], mark: 0, note: "£64 too much" },
    { title: "Shows your profit", body: "You know what each choice earns.", kind: "bars", bars: [["Falcon Crest", 1, "£270"], ["Skylark", 0.86, "£234"], ["Blue Meridian", 0.37, "£100"]] },
    { title: "Takes any price list", body: "Excel or CSV. The columns can have any names.", kind: "import", file: "Carrier prices.xlsx", map: [["Dest.", "To"], ["Rate/kg", "Price"], ["Valid to", "Ends on"]] },
    { title: "Keeps a to-do list", body: "What needs you today, in one place.", kind: "checks", items: ["Send Amy her price", "Check a bill", "Ask for a missing size"] },
  ],
  clinvolt: [
    { title: "Catches every message", body: "Each new person is saved.", kind: "chat", msgs: [["in", "Can I book a facial?"], ["out", "Yes! Is Thursday good?"], ["in", "Perfect."]] },
    { title: "Scores each person", body: "So you know who to answer first.", kind: "bars", bars: [["Maya", 1, "Hot"], ["Sam", 0.6, "Warm"], ["Lee", 0.3, "Cold"]] },
    { title: "Gives it to someone", body: "Every message has one owner.", kind: "rule", when: "New message from Maya", then: "Sara will reply" },
    { title: "Follows up", body: "Nobody gets forgotten.", kind: "rule", when: "No answer yet", then: "Time to follow up" },
    { title: "Books the visit", body: "Appointments sit on one calendar.", kind: "board", cols: ["Tue", "Wed", "Thu"], card: "Maya", others: [[0, 1, "Sam"], [1, 0, "Lee"], [2, 1, "Ana"]], note: "Booked" },
    { title: "Counts what worked", body: "From first message to first visit.", kind: "bars", bars: [["Messages", 1, ""], ["Booked", 0.55, ""], ["Came in", 0.42, ""]] },
  ],
  kestrel: [
    { title: "Plan by dragging", body: "Move a job to an engineer’s day.", kind: "board", cols: ["To do", "Dan", "Chloe"], card: "Fire alarm", others: [[1, 0, "Boiler"], [1, 1, "Heating"], [2, 1, "Lights"]], note: "Booked" },
    { title: "Stops double booking", body: "A full day says no.", kind: "rows", rows: [["Chloe, Monday", "Free"], ["Dan, Monday", "Full"], ["Ravi, Monday", "Free"]], mark: 1, note: "No time left" },
    { title: "Checklists on site", body: "The engineer ticks off each step.", kind: "checks", items: ["Gas pressure", "Check for leaks", "Test hot water"] },
    { title: "Writes the invoice", body: "The job is done, so the bill is ready.", kind: "doc", head: "Invoice", total: "£142.80", stamp: "Ready" },
    { title: "Brings in your customers", body: "Drop in your spreadsheet. Rows with a mistake are shown.", kind: "import", file: "Customers.csv", map: [["Client", "Customer"], ["Addr", "Address"], ["Tel", "Phone"]] },
    { title: "Keeps the proof", body: "All saved with the job.", kind: "checks", items: ["Photos", "Customer’s signature", "Parts and costs"] },
    { title: "Shows who is busy", body: "Each engineer’s week at a glance.", kind: "bars", bars: [["Dan", 0.95, "Busy"], ["Megan", 0.55, "Some room"], ["Chloe", 0.35, "Free"]] },
  ],
  mercury: [
    { title: "Starts by itself", body: "The timer runs while the work is open, and stops for a break.", kind: "clock", pause: "On a break", end: "Sent" },
    { title: "Gives a reason", body: "Each change says why it happened.", kind: "rows", rows: [["First version", "45 min"], ["Thread colours are off", "20 min"], ["Client wants navy", "15 min"]], mark: 1, note: "Our mistake" },
    { title: "Manager approves", body: "Or sends it back for one more round.", kind: "rule", when: "Designer sends the work", then: "Manager approves it" },
    { title: "Breaks are asked for", body: "The manager says yes or no.", kind: "chat", msgs: [["in", "Can I take a break?"], ["out", "Yes, approved."]] },
    { title: "Keeps every file", body: "Find any old design in seconds.", kind: "search", query: "cap", results: ["Polo chest logo", "Cap logo, three colour", "Jacket back"], hit: 1 },
    { title: "Makes the report", body: "Real time per designer and client, in Excel.", kind: "doc", head: "Time report", total: "1 h 20", stamp: "Excel" },
  ],
  "nexus-crm": [
    { title: "Brings in your list", body: "It matches the columns and finds doubles.", kind: "import", file: "Leads.xlsx", map: [["Full name", "Name"], ["Mobile", "Phone"], ["Clinic", "Company"]] },
    { title: "Scores each customer", body: "Your rules decide who comes first.", kind: "bars", bars: [["Oasis Longevity", 1, "Very hot"], ["Cedar Wellness", 0.7, "Hot"], ["Harbour Skin", 0.4, "Warm"]] },
    { title: "Drag to the next step", body: "See where each talk stands.", kind: "board", cols: ["New", "Called", "Meeting"], card: "Oasis", others: [[0, 1, "Juniper"], [1, 0, "Cedar"], [2, 1, "Palm"]], note: "Moved" },
    { title: "Works while you sleep", body: "If this happens, do that.", kind: "rule", when: "No reply for a while", then: "Make a task to call" },
    { title: "Sends emails in order", body: "One after another, with a wait between.", kind: "track", stops: ["Hello", "Wait", "Reminder", "Done"] },
    { title: "Writes the offer", body: "Add the items and get a PDF.", kind: "doc", head: "Proposal", total: "£4,200", stamp: "PDF" },
    { title: "Shows what’s coming", body: "Open, expected and won.", kind: "bars", bars: [["Open", 1, ""], ["Expected", 0.58, ""], ["Won", 0.36, ""]] },
    { title: "Finds anything", body: "One search for the whole app.", kind: "search", query: "ced", results: ["Oasis Longevity", "Cedar Wellness", "Harbour Skin"], hit: 1 },
    { title: "Remembers your tasks", body: "Calls, meetings and follow-ups.", kind: "checks", items: ["Call Oasis", "Send the offer", "Book a meeting"] },
  ],
  "resource-allocation": [
    { title: "Finds the problem", body: "Too much work turns red.", kind: "bars", bars: [["Ines", 1, "150%"], ["Luca", 0.67, "100%"], ["Tom", 0.33, "50%"]], limit: 0.67 },
    { title: "Suggests a fix", body: "It looks for someone with room.", kind: "rule", when: "Ines has too much work", then: "Give Field app to Tom" },
    { title: "Shows the new plan", body: "Everyone has one full week.", kind: "rows", rows: [["Ines", "100%"], ["Tom", "100%"], ["Luca", "100%"]], mark: 1, good: true, note: "Fixed" },
  ],
};
