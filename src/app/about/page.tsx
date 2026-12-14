import type { Metadata } from "next";
export const metadata: Metadata = { title: "About Asaan Digital", description: "Asaan Digital is a Karachi creative studio for websites, mobile apps, SaaS, web games, AI video, brand design, content and business automation.", alternates: { canonical: "/about" } };
const services = ["Websites and landing pages","Web apps and SaaS products","Mobile apps","Web games","AI video ads and UGC ads","Video editing and motion graphics","Graphic design and print design","Social media content and management","AI automation and chatbots","Ebooks, comics and 2D and 3D animation"];
export default function AboutPage() {
  return <section className="px-6 py-24 md:px-10">
    <h1 className="display text-4xl md:text-6xl">About Asaan Digital</h1>
    <p className="mt-6 max-w-3xl text-lg text-muted-foreground">Asaan Digital is a creative studio based in Karachi, Pakistan. We help businesses look clear, sound clear and sell with confidence. One team covers strategy, design, build and growth, so nothing gets lost between specialists.</p>
    <h2 className="mt-14 text-3xl">The people</h2>
    <h3 className="mt-6 text-xl">Faizan Raza, Founder</h3>
    <p className="mt-2 max-w-3xl text-muted-foreground">AI Creative Director with 5 plus years of creative experience and 3 years of AI creative work. Faizan leads websites, systems, automation, AI video and design. He also trains students in digital skills.</p>
    <h3 className="mt-6 text-xl">Zeeshan Raza, Co Founder</h3>
    <p className="mt-2 max-w-3xl text-muted-foreground">Zeeshan leads strategy, content and client direction, keeping every project focused on the business goal behind it.</p>
    <h2 className="mt-14 text-3xl">What we do</h2>
    <ul className="mt-6 grid max-w-3xl gap-3 md:grid-cols-2">{services.map((s)=><li key={s} className="border border-line px-4 py-3">{s}</li>)}</ul>
    <h2 className="mt-14 text-3xl">How we work</h2>
    <ol className="mt-6 max-w-3xl space-y-4 text-muted-foreground">
      <li><strong className="text-foreground">1. Discover.</strong> We learn what you do, who it is for and what needs to change.</li>
      <li><strong className="text-foreground">2. Shape.</strong> We turn the direction into a focused creative and technical plan with clear scope and price.</li>
      <li><strong className="text-foreground">3. Create.</strong> Design, content and systems come together in a working experience you can review.</li>
      <li><strong className="text-foreground">4. Grow.</strong> We launch, learn from real response and keep improving the parts that matter.</li>
    </ol>
    <h2 className="mt-14 text-3xl">Where we work</h2>
    <p className="mt-4 max-w-3xl text-muted-foreground">We are based in Karachi and work remotely with businesses worldwide, available in US and UK working hours. Start with one small project, judge the quality and speed, then grow with us. You grow, we grow.</p>
    <p className="mt-8"><a className="underline" href="/contact">Contact Asaan Digital</a></p>
  </section>;
}
