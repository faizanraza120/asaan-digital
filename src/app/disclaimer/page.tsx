import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer | Asaan Digital",
  description:
    "Disclaimer for asaandigital.online: educational content, no guaranteed results, external links and advertising disclosure.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <section className="px-6 py-24 md:px-10">
      <h1 className="display text-4xl md:text-6xl">Disclaimer</h1>
      <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
        The information on asaandigital.online is published by Asaan Digital,
        a creative studio based in Karachi, Pakistan, for general educational
        and informational purposes.
      </p>
      <h2 className="mt-14 text-3xl">No guaranteed results</h2>
      <p className="mt-4 max-w-3xl text-muted-foreground">
        Our articles and service pages describe methods we use in video,
        design, websites, social media and automation. They do not guarantee
        sales, traffic, rankings, advertising approval or income. Results
        depend on your offer, market, budget and follow through. Any examples
        are illustrative and are not promises of future performance.
      </p>
      <h2 className="mt-14 text-3xl">Professional advice</h2>
      <p className="mt-4 max-w-3xl text-muted-foreground">
        Content on this site is not legal, financial or tax advice. For
        decisions in those areas, consult a qualified professional in your
        country.
      </p>
      <h2 className="mt-14 text-3xl">External links</h2>
      <p className="mt-4 max-w-3xl text-muted-foreground">
        We link to external websites and tools that we believe are useful. We
        do not control those sites and are not responsible for their content,
        availability or privacy practices. Visiting external links is at your
        own discretion.
      </p>
      <h2 className="mt-14 text-3xl">Advertising and affiliate disclosure</h2>
      <p className="mt-4 max-w-3xl text-muted-foreground">
        This site may display advertising served by Google AdSense or similar
        networks, and may contain affiliate links to tools we genuinely use.
        If you buy through an affiliate link, we may earn a commission at no
        extra cost to you. Advertising and affiliate relationships never change
        our honest opinion in articles. We do not sell placements disguised as
        editorial content.
      </p>
      <h2 className="mt-14 text-3xl">Accuracy</h2>
      <p className="mt-4 max-w-3xl text-muted-foreground">
        We work to keep information accurate and up to date, but tools,
        platforms and prices change. If you find an error, please tell us
        through the <a className="underline" href="/contact">contact page</a>{" "}
        and we will correct it.
      </p>
    </section>
  );
}
