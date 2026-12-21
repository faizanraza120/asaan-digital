import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getService, services } from "@/lib/services";
import { getArticle } from "@/lib/blog";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.title,
      description: service.description,
      url: `/services/${service.slug}`,
      type: "website",
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const article = getArticle(service.relatedBlog);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    provider: {
      "@type": "Organization",
      name: "Asaan Digital",
      url: "https://asaandigital.online",
      address: { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "PK" },
    },
    areaServed: "Worldwide",
  };
  return (
    <section className="px-6 py-24 md:px-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <p className="label-xs mb-4">
        <a href="/services">Services</a> / {service.name}
      </p>
      <h1 className="display max-w-4xl text-4xl md:text-6xl">{service.name}</h1>
      <p className="mt-6 max-w-3xl text-lg text-muted-foreground">{service.intro}</p>

      <h2 className="mt-14 text-3xl">What you receive</h2>
      <ul className="mt-6 grid max-w-3xl gap-3">
        {service.deliverables.map((d) => (
          <li key={d} className="border border-line px-4 py-3">{d}</li>
        ))}
      </ul>

      {service.sections.map((section) => (
        <div key={section.heading}>
          <h2 className="mt-14 max-w-3xl text-3xl">{section.heading}</h2>
          {section.paragraphs.map((p) => (
            <p key={p.slice(0, 40)} className="mt-4 max-w-3xl text-muted-foreground">{p}</p>
          ))}
        </div>
      ))}

      <h2 className="mt-14 text-3xl">Common questions</h2>
      {service.faqs.map((f) => (
        <div key={f.q}>
          <h3 className="mt-8 max-w-3xl text-xl">{f.q}</h3>
          <p className="mt-2 max-w-3xl text-muted-foreground">{f.a}</p>
        </div>
      ))}

      <h2 className="mt-14 text-3xl">Start with one small project</h2>
      <p className="mt-4 max-w-3xl text-muted-foreground">
        Tell us what you sell, who it is for and what result you want. We will
        reply with a clear scope and price before any work begins. You grow,
        we grow.
      </p>
      <p className="mt-6 flex flex-wrap gap-4">
        <a className="underline" href="https://wa.me/447756625772">Message on WhatsApp</a>
        <a className="underline" href="/contact">Contact page</a>
        <a className="underline" href="/services">All services</a>
        {article ? (
          <a className="underline" href={`/blog/${article.slug}`}>Read: {article.title}</a>
        ) : null}
      </p>
    </section>
  );
}
