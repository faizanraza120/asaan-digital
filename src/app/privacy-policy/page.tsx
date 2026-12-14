import type { Metadata } from "next";
import { site } from "@/lib/site";
export const metadata: Metadata = { title: "Privacy Policy", description: "How Asaan Digital handles contact details and project information.", alternates: { canonical: "/privacy-policy" } };
export default function PrivacyPage() {
  return <section className="px-6 py-24 md:px-10"><h1 className="display text-4xl md:text-6xl">Privacy Policy</h1><h2 className="mt-10 text-2xl">What we collect</h2><p className="mt-4 max-w-2xl text-muted-foreground">We only collect details you send us by email or booking, such as your name, email and project information.</p><h2 className="mt-10 text-2xl">How we use it</h2><p className="mt-4 max-w-2xl text-muted-foreground">We use it to reply, prepare proposals and deliver agreed work. We do not sell personal data.</p><h2 className="mt-10 text-2xl">Contact</h2><p className="mt-4"><a className="underline" href={`mailto:${site.email}`}>{site.email}</a></p></section>;
}
