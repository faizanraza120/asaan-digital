import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { authorIntro, blogArticles, getArticle } from "@/lib/blog";

export function generateStaticParams() {
  return blogArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: `${article.title} | Asaan Digital`,
    description: article.description,
    alternates: { canonical: `/blog/${article.slug}` },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const related = article.related
    .map((s) => getArticle(s))
    .filter((a) => a !== undefined);

  return (
    <article className="px-6 py-24 md:px-10">
      <p className="label-xs">{article.category}</p>
      <h1 className="display mt-4 max-w-4xl text-4xl md:text-6xl">
        {article.title}
      </h1>
      <p className="mt-6 max-w-3xl text-muted-foreground">{authorIntro}</p>
      <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
        {article.intro}
      </p>
      {article.sections.map((section) => (
        <div key={section.heading}>
          <h2 className="mt-14 max-w-3xl text-3xl">{section.heading}</h2>
          {section.paragraphs.map((p) => (
            <p key={p.slice(0, 40)} className="mt-4 max-w-3xl text-muted-foreground">
              {p}
            </p>
          ))}
        </div>
      ))}
      <h2 className="mt-14 max-w-3xl text-3xl">Keep reading</h2>
      <ul className="mt-6 max-w-3xl list-disc space-y-2 pl-6">
        {related.map((a) => (
          <li key={a.slug}>
            <a className="underline" href={`/blog/${a.slug}`}>
              {a.title}
            </a>
          </li>
        ))}
        <li>
          <a className="underline" href="/blog">
            All articles on the Asaan Digital blog
          </a>
        </li>
      </ul>
      <h2 className="mt-14 max-w-3xl text-3xl">Work with Asaan Digital</h2>
      <p className="mt-4 max-w-3xl text-muted-foreground">
        Based in Karachi, Pakistan and working remotely worldwide. Tell us
        what you sell and what you need, and we will reply with clear next
        steps, scope and price.
      </p>
      <p className="mt-6 flex flex-wrap gap-4">
        <a className="underline" href="https://wa.me/447756625772">
          Message on WhatsApp
        </a>
        <a className="underline" href="/contact">
          Contact page
        </a>
      </p>
    </article>
  );
}
