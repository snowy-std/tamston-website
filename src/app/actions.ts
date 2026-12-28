"use server";

export type Brief = { name: string; company: string; email: string; needs: string[]; idea: string; website: string };

const line = (v: unknown, max: number) => String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);

/**
 * Emails a brief to the team through Resend. "off" means no mail service is set up yet, so the form opens the visitor's own email app instead.
 * shortcut: only a hidden field stops robots; add rate limiting if spam starts to arrive.
 */
export async function sendBrief(input: Brief): Promise<"sent" | "off" | "invalid" | "failed"> {
  const name = line(input?.name, 120), company = line(input?.company, 160), email = line(input?.email, 200), idea = String(input?.idea ?? "").trim().slice(0, 5000);
  const needs = (Array.isArray(input?.needs) ? input.needs : []).slice(0, 10).map((n) => line(n, 60)).join(", ");
  if (input?.website) return "sent";
  if (!name || !idea || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) return "invalid";
  const { RESEND_API_KEY: key, BRIEF_TO: to, BRIEF_FROM: from = "Tamston website <onboarding@resend.dev>" } = process.env;
  if (!key || !to) return "off";
  try {
    const res = await fetch(process.env.RESEND_URL ?? "https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: email, subject: `New project from ${name}`, text: `Name: ${name}\nCompany: ${company || "-"}\nEmail: ${email}\nNeeds: ${needs || "-"}\n\nWhat isn’t working:\n${idea}` }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error("Brief not sent:", res.status, (await res.text()).slice(0, 300));
    return res.ok ? "sent" : "failed";
  } catch (e) {
    console.error("Brief not sent:", e);
    return "failed";
  }
}
