import type { Metadata } from "next";
import { site } from "@/lib/site";
export const metadata: Metadata = { title: "Contact Asaan Digital", description: "Contact Asaan Digital for websites, apps, SaaS, web games, AI video and design projects.", alternates: { canonical: "/contact" } };
export default function ContactPage() {
  return <section className="px-6 py-24 md:px-10"><h1 className="display text-4xl md:text-6xl">Contact</h1><h2 className="mt-10 text-2xl">Start a project</h2><p className="mt-4 max-w-2xl text-muted-foreground">Email us your project idea, timeline and budget range. We reply with clear next steps.</p><p className="mt-6"><a className="underline" href={`mailto:${site.email}`}>{site.email}</a></p><p className="mt-3"><a className="underline" href={site.bookingUrl}>{site.bookingLabel}</a></p></section>;
}
