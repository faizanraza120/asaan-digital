import type { Metadata } from "next";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services | Asaan Digital Karachi",
  description:
    "AI video ads, video editing, graphic design, social media marketing and website development from Asaan Digital, a creative studio in Karachi, Pakistan.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <section className="px-6 py-24 md:px-10">
      <h1 className="display text-4xl md:text-6xl">Services</h1>
      <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
        Asaan Digital is a creative studio based in Karachi, Pakistan, working
        remotely with businesses worldwide. One team covers strategy, design,
        build and growth, so your video, design, website and social media all
        tell the same story. Start with one small project, judge the quality
        and speed, then grow with us.
      </p>
      <ul className="mt-12 grid max-w-4xl gap-4">
        {services.map((s) => (
          <li key={s.slug} className="border border-line px-5 py-4">
            <a className="text-2xl underline" href={`/services/${s.slug}`}>{s.name}</a>
            <p className="mt-2 text-muted-foreground">{s.description}</p>
          </li>
        ))}
      </ul>
      <h2 className="mt-14 text-3xl">How every project starts</h2>
      <ol className="mt-6 max-w-3xl space-y-4 text-muted-foreground">
        <li><strong className="text-foreground">1. Discover.</strong> We learn what you sell, who it is for and what needs to change.</li>
        <li><strong className="text-foreground">2. Shape.</strong> You receive a focused plan with clear scope and price before work begins.</li>
        <li><strong className="text-foreground">3. Create.</strong> Design, video and systems come together in work you can review.</li>
        <li><strong className="text-foreground">4. Grow.</strong> We launch, learn from real response and improve what matters.</li>
      </ol>
      <p className="mt-10 max-w-3xl text-muted-foreground">
        Read practical guides on our <a className="underline" href="/blog">blog</a>,
        learn <a className="underline" href="/about">about the studio</a>, or{" "}
        <a className="underline" href="/contact">contact us</a> to start.
      </p>
    </section>
  );
}
