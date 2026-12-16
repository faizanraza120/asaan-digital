import type { Metadata } from "next";
import { blogArticles, blogCategories } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | Asaan Digital",
  description:
    "Practical guides from Asaan Digital Karachi on AI video ads, websites, graphic design, social media and business automation.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <section className="px-6 py-24 md:px-10">
      <h1 className="display text-4xl md:text-6xl">Blog</h1>
      <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
        Practical guides from Asaan Digital in Karachi, Pakistan. One clear
        topic at a time: AI video ads, websites, graphic design, social media
        and automation for businesses that want enquiries, not noise.
      </p>
      {blogCategories.map((category) => (
        <div key={category} className="mt-14">
          <h2 className="text-3xl">{category}</h2>
          <ul className="mt-6 grid max-w-3xl gap-4">
            {blogArticles
              .filter((a) => a.category === category)
              .map((a) => (
                <li key={a.slug} className="border border-line px-5 py-4">
                  <a className="text-xl underline" href={`/blog/${a.slug}`}>
                    {a.title}
                  </a>
                  <p className="mt-2 text-muted-foreground">{a.description}</p>
                </li>
              ))}
          </ul>
        </div>
      ))}
      <p className="mt-14 max-w-3xl text-muted-foreground">
        Want help applying any of this to your business?{" "}
        <a className="underline" href="/contact">
          Contact Asaan Digital
        </a>{" "}
        or message us on{" "}
        <a className="underline" href="https://wa.me/447756625772">
          WhatsApp
        </a>
        .
      </p>
    </section>
  );
}
