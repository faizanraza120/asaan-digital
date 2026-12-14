import type { Metadata } from "next";
import { site } from "@/lib/site";
export const metadata: Metadata = { title: "Terms of Service", description: "Terms for website, app, SaaS, web game, video and design projects with Asaan Digital.", alternates: { canonical: "/terms" } };
export default function TermsPage() {
  return <section className="px-6 py-24 md:px-10">
    <h1 className="display text-4xl md:text-6xl">Terms of Service</h1>
    <p className="mt-6 max-w-3xl text-muted-foreground">Last updated 14 December 2026. These terms apply when you hire Asaan Digital for websites, mobile apps, SaaS products, web games, AI video, design, content or automation.</p>
    <h2 className="mt-12 text-3xl">Scope and price</h2>
    <p className="mt-4 max-w-3xl text-muted-foreground">Scope, price and timeline are agreed in writing before work starts. Work outside the agreed scope is quoted separately and may change the timeline.</p>
    <h2 className="mt-12 text-3xl">Revisions</h2>
    <p className="mt-4 max-w-3xl text-muted-foreground">Each project includes the revision rounds stated in its proposal. New directions after approval are treated as new scope.</p>
    <h2 className="mt-12 text-3xl">Payment</h2>
    <p className="mt-4 max-w-3xl text-muted-foreground">Payment terms are agreed per project, usually a deposit to start and the balance on delivery. Final files and full handover are released after agreed payment is complete.</p>
    <h2 className="mt-12 text-3xl">Client material</h2>
    <p className="mt-4 max-w-3xl text-muted-foreground">You confirm you have the right to use text, images, logos and other material you supply. We are not responsible for claims on material you provide.</p>
    <h2 className="mt-12 text-3xl">Ownership</h2>
    <p className="mt-4 max-w-3xl text-muted-foreground">After full payment, the final deliverables agreed in the proposal belong to you. Our tools, templates and know how remain ours. We may show finished work in our portfolio unless we agree otherwise in writing.</p>
    <h2 className="mt-12 text-3xl">Timelines and delays</h2>
    <p className="mt-4 max-w-3xl text-muted-foreground">Timelines depend on timely feedback, content and approvals from your side. Delays in feedback move delivery dates by the same amount.</p>
    <h2 className="mt-12 text-3xl">Support</h2>
    <p className="mt-4 max-w-3xl text-muted-foreground">Bugs in what we delivered are fixed within the support period stated in your proposal. New features and changes are quoted as new work.</p>
    <h2 className="mt-12 text-3xl">Contact</h2>
    <p className="mt-4">Questions about these terms: <a className="underline" href={`mailto:${site.email}`}>{site.email}</a></p>
  </section>;
}
