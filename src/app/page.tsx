import Link from "next/link";
import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/sections/About";
import { Difference } from "@/components/sections/Difference";
import { Faq } from "@/components/sections/Faq";
import { Founders } from "@/components/sections/Founders";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { Work } from "@/components/sections/Work";
import { services } from "@/lib/services";
import { blogArticles } from "@/lib/blog";

export default function Page() {
  const latest = blogArticles.slice(0, 6);
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Work />
      <Process />
      <Difference />
      <Founders />
      <section className="mx-auto max-w-6xl px-6 py-20">
        <p className="label-xs">Services in detail</p>
        <h2 className="display mt-3 text-4xl md:text-6xl">Har service, saaf detail ke sath</h2>
        <p className="mt-4 max-w-2xl text-lg opacity-80">
          AI video ads, video editing, graphic design, social media aur websites.
          Har page par deliverables, process aur aam sawalon ke jawab likhe hain.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-purple-400/60 hover:bg-purple-500/10">
              <h3 className="display text-2xl">{s.name}</h3>
              <p className="mt-3 leading-relaxed opacity-80">{s.description}</p>
              <p className="mt-5 font-semibold text-purple-300">Detail parhein →</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <p className="label-xs">Blog</p>
        <h2 className="display mt-3 text-4xl md:text-6xl">Blog se seekhein</h2>
        <p className="mt-4 max-w-2xl text-lg opacity-80">
          Small business owners ke liye practical guides: video ads, design, social
          media, websites aur automation.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {latest.map((a) => (
            <Link key={a.slug} href={`/blog/${a.slug}`} className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-purple-400/60 hover:bg-purple-500/10">
              <p className="label-xs">{a.category}</p>
              <h3 className="display mt-3 text-xl leading-snug">{a.title}</h3>
              <p className="mt-3 leading-relaxed opacity-80">{a.description}</p>
            </Link>
          ))}
        </div>
        <p className="mt-8">
          <Link href="/blog" className="font-semibold text-purple-300">Saaray articles parhein →</Link>
        </p>
      </section>
      <Faq />
      <TrustStrip />
    </>
  );
}
