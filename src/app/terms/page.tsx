import type { Metadata } from "next";
export const metadata: Metadata = { title: "Terms of Service", description: "Basic terms for working with Asaan Digital.", alternates: { canonical: "/terms" } };
export default function TermsPage() {
  return <section className="px-6 py-24 md:px-10"><h1 className="display text-4xl md:text-6xl">Terms of Service</h1><h2 className="mt-10 text-2xl">Project work</h2><p className="mt-4 max-w-2xl text-muted-foreground">Scope, price and timeline are agreed in writing before work starts. Changes outside the agreed scope may change price and timeline.</p><h2 className="mt-10 text-2xl">Payment and delivery</h2><p className="mt-4 max-w-2xl text-muted-foreground">Payment terms are agreed per project. Final files are delivered after agreed payment is complete.</p></section>;
}
