import type { Metadata } from "next";
import { site } from "@/lib/site";
export const metadata: Metadata = { title: "Contact Asaan Digital", description: "Contact Asaan Digital in Karachi for websites, mobile apps, SaaS, web games, AI video, design and automation projects.", alternates: { canonical: "/contact" } };
export default function ContactPage() {
  return <section className="px-6 py-24 md:px-10">
    <h1 className="display text-4xl md:text-6xl">Contact Asaan Digital</h1>
    <p className="mt-6 max-w-3xl text-lg text-muted-foreground">Tell us what you want to build or grow. A website, a mobile app, a SaaS product, a web game, an AI video ad or a full brand and content system. We reply with clear next steps, scope and price.</p>
    <h2 className="mt-14 text-3xl">Ways to reach us</h2>
    <ul className="mt-6 max-w-3xl space-y-4">
      <li>Email: <a className="underline" href={`mailto:${site.email}`}>{site.email}</a></li>
      <li>WhatsApp: <a className="underline" href="https://wa.me/447756625772">+44 7756 625772</a></li>
      <li>Phone: <a className="underline" href="tel:+923074744921">+92 307 4744921</a></li>
      <li>Book a call: <a className="underline" href={site.bookingUrl}>{site.bookingLabel}</a></li>
      <li>Freelancer: <a className="underline" href="https://www.freelancer.com/u/cpstechsol">freelancer.com/u/cpstechsol</a></li>
    </ul>
    <h2 className="mt-14 text-3xl">Follow Asaan Digital</h2>
    <ul className="mt-6 max-w-3xl space-y-4">
      <li>Facebook: <a className="underline" href="https://www.facebook.com/profile.php?id=1148472461673223">Asaan Digital on Facebook</a></li>
      <li>X: <a className="underline" href="https://x.com/DigitalAsaan">x.com/DigitalAsaan</a></li>
      <li>Pinterest: <a className="underline" href="https://www.pinterest.com/razafaizan1230/">Asaan Digital on Pinterest</a></li>
      <li>Freelancer: <a className="underline" href="https://www.freelancer.com/u/cpstechsol">freelancer.com/u/cpstechsol</a></li>
    </ul>
    <h2 className="mt-14 text-3xl">What to send</h2>
    <ul className="mt-6 max-w-3xl list-disc space-y-2 pl-6 text-muted-foreground">
      <li>What you sell and who your customer is</li>
      <li>What you need built or improved</li>
      <li>Any example you like, with a link</li>
      <li>Your timeline and budget range</li>
    </ul>
    <h2 className="mt-14 text-3xl">Location and hours</h2>
    <p className="mt-4 max-w-3xl text-muted-foreground">Karachi, Pakistan. Remote worldwide, available in US and UK working hours. Small projects can start with a paid test, so you can judge quality and speed before a bigger commitment.</p>
  </section>;
}
