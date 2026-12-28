import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { Rows } from "@/components/shared/Rows";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy",
  description: "What Tamston does with the details you send through this website.",
};

const ITEMS: [string, string][] = [
  ["What we collect.", "Only what you type into our form or send by email: your name, company, email address and message."],
  ["Why.", "To answer you and to plan the call you asked for. We don’t sell it or add you to a mailing list."],
  ["Who else handles it.", "The company that hosts this website and the email services that deliver your message to us."],
  ["No tracking.", "This website sets no advertising or analytics cookies."],
  ["Want it deleted?", `Write to ${SITE.email} and ask. You can also ask for a copy of what we have.`],
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy." lede="Short, because we don’t collect much." />
      <section className="wide pt-8 pb-28 sm:pb-44" aria-label="What we do with your details"><Rows items={ITEMS} /></section>
    </>
  );
}
