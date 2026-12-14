import type { Metadata } from "next";
import { site } from "@/lib/site";
export const metadata: Metadata = { title: "Privacy Policy", description: "How Asaan Digital collects, uses and protects contact details and project information.", alternates: { canonical: "/privacy-policy" } };
export default function PrivacyPage() {
  return <section className="px-6 py-24 md:px-10">
    <h1 className="display text-4xl md:text-6xl">Privacy Policy</h1>
    <p className="mt-6 max-w-3xl text-muted-foreground">Last updated 14 December 2026. This policy explains what Asaan Digital collects through this website, email, WhatsApp and booking links, and how we use it.</p>
    <h2 className="mt-12 text-3xl">What we collect</h2>
    <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-6 text-muted-foreground"><li>Your name, email, phone or WhatsApp number when you contact us</li><li>Project details, files and links you choose to share</li><li>Basic technical data your browser sends when you visit a website, such as device and page data</li></ul>
    <h2 className="mt-12 text-3xl">How we use it</h2>
    <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-6 text-muted-foreground"><li>To reply to your message and prepare a proposal</li><li>To deliver agreed work and support you after delivery</li><li>To send invoices and keep business records</li><li>To improve our website and services</li></ul>
    <h2 className="mt-12 text-3xl">What we do not do</h2>
    <p className="mt-4 max-w-3xl text-muted-foreground">We do not sell personal data. We do not share your project files with other clients. We only share information with tools needed to run the project, such as email, hosting and payment providers, and only as needed.</p>
    <h2 className="mt-12 text-3xl">Cookies and analytics</h2>
    <p className="mt-4 max-w-3xl text-muted-foreground">This website may use basic cookies or analytics to understand visits and keep the site working. You can block cookies in your browser settings.</p>
    <h2 className="mt-12 text-3xl">Your choices</h2>
    <p className="mt-4 max-w-3xl text-muted-foreground">You can ask us to show, correct or delete the personal data we hold about you, unless we must keep it for legal or accounting reasons.</p>
    <h2 className="mt-12 text-3xl">Contact</h2>
    <p className="mt-4">Email <a className="underline" href={`mailto:${site.email}`}>{site.email}</a></p>
  </section>;
}
