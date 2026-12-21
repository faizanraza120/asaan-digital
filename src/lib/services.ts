export type ServiceSection = { heading: string; paragraphs: string[] };
export type Service = {
  slug: string;
  name: string;
  title: string;
  description: string;
  intro: string;
  deliverables: string[];
  sections: ServiceSection[];
  faqs: { q: string; a: string }[];
  relatedBlog: string;
};

export const services: Service[] = [
  {
    slug: "ai-video-ads",
    name: "AI Video Ads",
    title: "AI Video Ads and UGC Ads | Asaan Digital Karachi",
    description:
      "Short AI video ads and UGC style ads for products and services, planned around one offer, one hook and one clear action. Made in Karachi, delivered worldwide.",
    intro:
      "A good video ad is not a film about your whole business. It is fifteen to sixty seconds that make one product easy to understand, easy to trust and easy to buy. Asaan Digital plans, writes and produces AI video ads and UGC style ads for shops, restaurants, brands and service businesses, starting from your real product photo and your real offer, so the ad looks like your business and not like a stock clip.",
    deliverables: [
      "One clear offer and hook written before production starts",
      "Vertical 9:16 video ready for Reels, TikTok, Shorts and Meta ads",
      "Voiceover, captions and on-screen text that can be read with sound off",
      "Your product kept recognisable, using your own photo as reference",
      "A final call to action that sends viewers to WhatsApp, your shop or your website",
    ],
    sections: [
      {
        heading: "Why short video ads work for small businesses",
        paragraphs: [
          "Most customers now meet a business first inside a phone feed, not on a website. A short video can show the product in use, answer the first objection and name the price or offer before the viewer scrolls away. That is why a clear fifteen second ad often brings more enquiries than a long polished film that nobody finishes.",
          "AI production has changed the cost of testing. Instead of booking a crew for every idea, we can produce several versions of an ad, test which hook brings real enquiries, and then spend more on the winner. The thinking still matters most: the offer, the first two seconds and the final instruction decide whether the ad sells.",
        ],
      },
      {
        heading: "How we make your ad",
        paragraphs: [
          "We start with your product, your customer and one action you want, such as a WhatsApp message or an order. Then we write a short script with a hook, the problem, the product in use, the result and the call to action. Every scene earns its place, and the camera angle changes every few seconds so the video never feels like a slideshow.",
          "You see the concept before final delivery, and the finished file is delivered in high quality for posting and advertising. If you already have footage, photos or a reference ad you like, send them. Matching a proven style is usually faster and safer than inventing a new one from nothing.",
        ],
      },
      {
        heading: "Honest advertising, no false claims",
        paragraphs: [
          "We do not invent results, reviews or before and after claims. Prices, delivery areas and offers in the ad must match what your business can actually provide. Honest ads protect your reputation and keep your ad accounts safe, and they convert better because the customer receives exactly what was promised.",
          "If a product needs a real person, real premises or real proof, we will tell you plainly and plan the ad around real material instead of pretending. That honesty is part of the service.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long does one AI video ad take?",
        a: "With a complete brief and your product photo ready, a short ad can usually be produced the same day. Larger sets and revisions take longer, and we confirm the time before starting.",
      },
      {
        q: "What do you need from me to start?",
        a: "Your product photo, the offer or price, who the customer is, and where the viewer should go next, such as WhatsApp or your website.",
      },
      {
        q: "Can you match a reference ad I like?",
        a: "Yes. Send the reference and we will study its structure, pacing and style, then build your version with your product and your message.",
      },
    ],
    relatedBlog: "ai-video-ads-for-restaurants",
  },
  {
    slug: "video-editing",
    name: "Video Editing",
    title: "Video Editing for Reels, Shorts and YouTube | Asaan Digital",
    description:
      "Professional video editing for short form and long form content: clean cuts, captions, sound design and pacing that keeps viewers watching.",
    intro:
      "Editing is where raw footage becomes a video people finish. Asaan Digital edits reels, shorts, ads and long form YouTube videos with clean cuts, readable captions, balanced sound and pacing that respects the viewer's time. Send your footage and your goal, and we return a video that is ready to post, not a file you still have to fix.",
    deliverables: [
      "Short form edits for Reels, TikTok and YouTube Shorts",
      "Long form YouTube edits with structure, chapters and clean audio",
      "Captions and kinetic text that support the message without clutter",
      "Music and sound effects mixed under the voice, never over it",
      "Export in the right size and quality for each platform",
    ],
    sections: [
      {
        heading: "What good editing actually does",
        paragraphs: [
          "Good editing removes everything that makes a viewer leave: dead air, repeated points, weak openings and unclear sound. It puts the strongest moment first, changes the visual every few seconds, and makes the main words readable on screen for people watching without sound.",
          "It also protects trust. Natural skin tones, honest product colours and voices that sound like real people matter more than heavy effects. A video that looks overproduced can make a small business feel distant, while a clean, confident edit makes it feel established.",
        ],
      },
      {
        heading: "Our editing process",
        paragraphs: [
          "We watch your footage fully before cutting, note the strongest moments, and build the structure around your goal: sales, subscribers, bookings or enquiries. Then we cut, caption, mix sound and grade colour, and export a review version for your approval.",
          "Revisions focus on real improvements: a stronger hook, clearer captions, tighter pacing. We keep project files organised so follow up videos in the same style are faster and consistent, which matters when you post every week.",
        ],
      },
      {
        heading: "Free sample before a long commitment",
        paragraphs: [
          "If you publish regularly, start with one sample edit from your own footage. You can judge the pacing, captions and sound on real material before committing to a monthly arrangement.",
          "Tell us your platform, posting rhythm and reference channels. The closer the brief, the closer the first cut will be to what you imagined.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which software do you edit in?",
        a: "Premiere Pro and After Effects for professional work, with CapCut where a fast social edit is the right tool. The result matters more than the tool.",
      },
      {
        q: "How fast is delivery?",
        a: "A short video is usually turned around quickly once footage and brief are complete. A ten minute video typically needs up to three days. We confirm before starting.",
      },
      {
        q: "Can you add captions in English or Urdu?",
        a: "Yes. Captions can be English, Urdu or Roman Urdu depending on your audience, and we keep them short enough to read at speed.",
      },
    ],
    relatedBlog: "meta-ads-creative-testing",
  },
  {
    slug: "graphic-design",
    name: "Graphic Design",
    title: "Graphic Design and Brand Design | Asaan Digital Karachi",
    description:
      "Social media design, brand identity, print design and marketing graphics that are clear at a glance and consistent across every post.",
    intro:
      "Design has one job before it looks beautiful: it must be understood in two seconds. Asaan Digital designs social media posts, brand identities, menus, packaging, banners and print material with clear hierarchy, honest colours and text people can actually read on a phone. Every design is built to support a message, an offer or a booking, not to decorate a feed.",
    deliverables: [
      "Social media post and story designs in your brand colours",
      "Logo use and brand identity systems that stay consistent",
      "Menus, flyers, banners and print ready files",
      "Ebook, presentation and document design",
      "Source files organised for future edits",
    ],
    sections: [
      {
        heading: "Clarity before decoration",
        paragraphs: [
          "A customer scrolling quickly gives your post about two seconds. In that time they should understand what is offered, who it is for and what to do next. That means one headline, one supporting line, one strong image and enough empty space for the eye to rest.",
          "Crowded designs with five fonts and ten offers do not look rich, they look uncertain. We design with restraint: aligned text, consistent spacing and colours chosen for contrast, so your business looks calm and professional next to louder competitors.",
        ],
      },
      {
        heading: "A system, not one off posts",
        paragraphs: [
          "One good post helps for a day. A design system helps for a year. We set your colours, fonts, headline style and layout rules once, then every new post, menu or banner looks like it belongs to the same business.",
          "That consistency is how small businesses start to look established. Customers remember the look, recognise your posts before reading the name, and trust the offer faster.",
        ],
      },
      {
        heading: "Print and digital from the same team",
        paragraphs: [
          "The same design can live on Instagram, a shop banner and a printed menu, but each version needs correct sizes, resolution and colour settings. We prepare files properly for each use so nothing prints blurry or crops badly.",
          "Send your existing logo and brand material if you have them. If you do not, we can start with a simple identity and grow it as the business grows.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you design logos?",
        a: "We build brand identity systems and can refine how your logo is used across posts and print. Tell us what you have and what you need, and we will advise honestly.",
      },
      {
        q: "What files do I receive?",
        a: "Ready to post images for social media, print ready PDFs where needed, and organised source files by agreement.",
      },
      {
        q: "Can you design in Urdu and English?",
        a: "Yes. Bilingual design is common for Pakistani businesses, and we keep both languages readable rather than squeezing one in as an afterthought.",
      },
    ],
    relatedBlog: "social-media-design-that-sells",
  },
  {
    slug: "social-media-marketing",
    name: "Social Media Marketing",
    title: "Social Media Management and Marketing | Asaan Digital",
    description:
      "Social media content, posting and Meta ads creative for businesses that want enquiries, with honest reporting and no bought followers.",
    intro:
      "Social media should bring enquiries, not just likes. Asaan Digital plans content, designs posts, edits reels and prepares ad creative for Facebook, Instagram, TikTok and YouTube, then reports what actually happened in plain language. We do not buy followers, fake engagement or promise viral results. We build a steady presence that makes your business easy to trust and easy to contact.",
    deliverables: [
      "Monthly content plan built around your offers and seasons",
      "Designed posts and edited reels ready to publish",
      "Captions written for your customer, with one clear action",
      "Meta ads creative testing on small, controlled budgets",
      "Simple monthly reporting: what was posted, what responded, what next",
    ],
    sections: [
      {
        heading: "Content that answers customer questions",
        paragraphs: [
          "The posts that bring enquiries usually answer a real question: price, location, how it works, what is included, how to order. We plan content around those questions, mixed with proof of work, product close ups and seasonal offers.",
          "Every post carries one action: message on WhatsApp, call, visit or order. When the action is clear and the reply is fast, social media stops being decoration and starts behaving like a sales channel.",
        ],
      },
      {
        heading: "Ads tested small and honestly",
        paragraphs: [
          "Paid ads work best when creative is tested before budget grows. We prepare several versions of an ad, run them to a small audience, and keep the version that earns real enquiries at a sensible cost.",
          "We report spend and response plainly. If an offer is not converting, we say so and fix the offer, the creative or the landing page instead of asking for more budget to hide the problem.",
        ],
      },
      {
        heading: "Consistency your customers can feel",
        paragraphs: [
          "Posting daily is less important than posting reliably with a recognisable look and a fast reply to messages. A page that answers quickly and looks cared for wins customers from a louder page that ignores enquiries.",
          "We can manage the full rhythm or support your own team with design and video. Either way, the accounts, content and customer relationships remain yours.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which platforms do you manage?",
        a: "Facebook, Instagram, TikTok, YouTube and Pinterest, chosen by where your customers actually are rather than by fashion.",
      },
      {
        q: "Do you guarantee sales or followers?",
        a: "No honest agency can guarantee that. We guarantee planned content, professional creative, clear reporting and steady improvement based on real response.",
      },
      {
        q: "Can you work with our in house team?",
        a: "Yes. Many clients keep posting and replies in house while we supply design, video and ad creative on a monthly rhythm.",
      },
    ],
    relatedBlog: "meta-ads-creative-testing",
  },
  {
    slug: "website-development",
    name: "Website Development",
    title: "Website Development for Small Businesses | Asaan Digital",
    description:
      "Fast, mobile friendly business websites with clear services, contact and WhatsApp actions, proper pages for trust, and SEO basics built in.",
    intro:
      "Your website is the one place online that you fully control. Asaan Digital builds fast, mobile friendly websites for businesses that need to look credible, explain their services clearly and turn visitors into enquiries. Every site includes the pages customers and Google expect: services, about, contact, privacy policy and terms, with a sitemap and clean structure from day one.",
    deliverables: [
      "Homepage and service pages written around customer questions",
      "About, contact, privacy policy, terms and disclaimer pages",
      "WhatsApp and call actions that are easy to find on mobile",
      "Fast loading pages with compressed images and clean code",
      "Sitemap, robots file and search basics for Google indexing",
    ],
    sections: [
      {
        heading: "Built for enquiries, not awards",
        paragraphs: [
          "A business website succeeds when a visitor understands the offer quickly and can contact you in one tap. We structure pages around that journey: what you do, who it helps, proof of work, price guidance where sensible, and a clear contact action on every page.",
          "Design supports that journey with readable text, strong contrast and layouts that work on the phones your customers actually use. Heavy effects that slow the page down are left out on purpose.",
        ],
      },
      {
        heading: "Trust pages and honest content",
        paragraphs: [
          "Customers check who you are before they message. A real about page, a working contact page and clear privacy and terms pages make a business feel established and safe to deal with. These pages also matter for advertising platforms that review your site.",
          "We write original content about your real services. Copied text, invented reviews and fake statistics damage trust and search rankings, so they never go on a site we build.",
        ],
      },
      {
        heading: "Ready for Google and future growth",
        paragraphs: [
          "Each site ships with a sitemap, robots file, descriptive page titles and internal links between related pages, so search engines can find and understand your content. A blog section can be added so useful articles bring visitors month after month.",
          "After launch we can help with updates, new pages and content. You own your domain and your site, and we explain what we built in plain language.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long does a business website take?",
        a: "A focused business site with service, about and contact pages is usually a matter of days once content and photos are ready. Larger stores and custom systems take longer and are quoted separately.",
      },
      {
        q: "Will my site work on mobile?",
        a: "Yes. Mobile is the first design target, because most visitors will arrive from a phone, often from social media or WhatsApp.",
      },
      {
        q: "Can you add a blog for Google traffic?",
        a: "Yes. We can add a blog with categories and article pages, and help plan useful topics your customers actually search for.",
      },
    ],
    relatedBlog: "website-for-small-business-pakistan",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
