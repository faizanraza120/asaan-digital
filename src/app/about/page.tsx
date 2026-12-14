import type { Metadata } from "next";
export const metadata: Metadata = { title: "About Asaan Digital", description: "Asaan Digital is a Karachi creative studio for websites, AI video, brand design, content and business automation.", alternates: { canonical: "/about" } };
export default function AboutPage() {
  return <section className="px-6 py-24 md:px-10"><h1 className="display text-4xl md:text-6xl">About Asaan Digital</h1><h2 className="mt-10 text-2xl">Who we are</h2><p className="mt-4 max-w-2xl text-muted-foreground">Asaan Digital is a creative studio led by Faizan Raza with Zeeshan Raza as co founder. We work with businesses worldwide in US and UK hours.</p><h2 className="mt-10 text-2xl">What we do</h2><p className="mt-4 max-w-2xl text-muted-foreground">Websites, web apps, mobile apps, SaaS products, web games, AI video, brand design, content and business automation.</p></section>;
}
