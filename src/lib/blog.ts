import type { BlogArticle } from "./blog-types";
import { moreBlogArticles } from "./blog-more";
export type { BlogArticle, BlogSection } from "./blog-types";

export const blogCategories = [
  "AI Video Ads",
  "Websites",
  "Graphic Design",
  "Social Media",
  "Automation",
] as const;

export const authorIntro =
  "I am Muhammad Faizan Raza Qadri, founder of Asaan Digital in Karachi, Pakistan. I help businesses with AI video, websites, design, social media and automation, and I write these guides from the practical work of planning, making and improving content for real offers.";

const coreBlogArticles: BlogArticle[] = [
  {
    slug: "ai-video-ads-for-restaurants",
    category: "AI Video Ads",
    title: "AI Video Ads for Restaurants: A Practical Starting Guide",
    description:
      "How a restaurant can plan a short AI video ad around one dish, one offer and one clear order action, without a full shoot day.",
    intro:
      "A restaurant video ad does not need to show the whole menu. It needs to make one dish look worth ordering, then tell the viewer exactly what to do next. AI video tools make that first test faster and cheaper to produce, but the thinking still has to be right before any clip is generated.",
    sections: [
      {
        heading: "Start with one dish, not the full menu",
        paragraphs: [
          "Pick the dish people already ask about, the one with the best margin, or the one that photographs well with steam, sauce or a cheese pull. A single hero dish gives the viewer one clear memory. Showing ten items in fifteen seconds usually leaves no memory at all.",
          "Write the offer in one line before you make anything: the dish, who it is for, and how to order. If that line is unclear, the video will be unclear too, no matter how good the visuals look.",
        ],
      },
      {
        heading: "Hook in the first two seconds",
        paragraphs: [
          "Open on the finished dish close up, not on a logo. Steam rising, sauce being poured or the first bite tells the viewer instantly that this is food worth stopping for. Logos belong at the end, once attention is earned.",
          "Put the main words on screen as well as in the voiceover. Many people watch with the sound off, so the dish name and the order action should be readable without audio.",
        ],
      },
      {
        heading: "Show the journey from kitchen to table",
        paragraphs: [
          "A simple five beat structure works well: the craving, the fresh preparation, the plating, the first bite, and the final hero shot with your restaurant name. Each beat only needs about three seconds in a fifteen second ad.",
          "Change the angle at every beat. A close up, then hands working, then a top shot, then people at the table. Movement and new angles are what keep a short ad feeling alive instead of like a slideshow.",
        ],
      },
      {
        heading: "Use your real dish photo when you can",
        paragraphs: [
          "AI visuals are useful for mood and motion, but your actual dish is what the customer will receive. If you have a good photo of the real plate, use it as the reference or the final frame so expectations match reality.",
          "Keep prices, timings and delivery claims accurate. A beautiful ad that promises something the kitchen cannot deliver creates complaints, not loyal customers.",
        ],
      },
      {
        heading: "End with one clear order action",
        paragraphs: [
          "Finish with one instruction only: message on WhatsApp, call to order, or visit today. Two or three competing instructions split attention and reduce response.",
          "Make sure the number or link in the ad actually works and that someone replies quickly. A fast, polite reply is part of the ad, even though it happens after the video ends.",
        ],
      },
      {
        heading: "Test small, then improve the winner",
        paragraphs: [
          "Make two or three versions with different opening shots or different dishes, run them to a small local audience, and watch which one earns real enquiries, not just likes. Then put more budget behind the version that brings orders.",
          "Keep notes on what you tested. Over a few weeks those notes become your own playbook for which dishes, hooks and offers your customers respond to.",
        ],
      },
    ],
    related: ["meta-ads-creative-testing", "social-media-design-that-sells"],
  },
  {
    slug: "website-for-small-business-pakistan",
    category: "Websites",
    title: "Website for a Small Business in Pakistan: What It Must Do",
    description:
      "The essential pages, trust signals and contact actions a small business website in Pakistan needs before spending on design extras.",
    intro:
      "Many small businesses in Pakistan run on WhatsApp and social media alone. That works until a customer wants to check prices, location or credibility and finds nothing solid. A simple website fixes that gap and gives every ad, post and visiting card a permanent home.",
    sections: [
      {
        heading: "Say what you sell in the first screen",
        paragraphs: [
          "A visitor should understand your offer within a few seconds: what you sell, who it is for, and where you serve. Put that in plain words at the top of the home page, with one button to contact you.",
          "Avoid clever slogans that hide the actual service. Clear beats clever when a customer is deciding between you and the next search result.",
        ],
      },
      {
        heading: "Keep the essential pages complete",
        paragraphs: [
          "A small business site needs a home page, an about page, a services or products page, a contact page, and basic privacy and terms pages. Each page should hold real information, not placeholder text.",
          "Complete pages help customers trust you and help search engines understand what your business does. Empty pages do the opposite on both counts.",
        ],
      },
      {
        heading: "Make contact effortless on mobile",
        paragraphs: [
          "Most visitors will arrive on a phone. Your WhatsApp button, phone number and location should be one tap away, and forms should ask only for what you truly need.",
          "Test the site on a mid range phone with ordinary mobile data. If it loads slowly or buttons are hard to tap, customers leave before they ever message you.",
        ],
      },
      {
        heading: "Show proof without inventing it",
        paragraphs: [
          "Real photos of your work, your shop, your team and your process build more trust than stock images. If you have genuine customer reviews, show them with names where permission allows.",
          "Never invent testimonials, client logos or sales numbers. One discovered fake claim can damage a small business far more than having no claims at all.",
        ],
      },
      {
        heading: "Own your domain and your content",
        paragraphs: [
          "Register the domain in your own name and keep the logins safe. Your website, photos and customer enquiries are business assets, and they should stay under your control if you ever change developer.",
          "Keep a simple backup habit: copies of your pages, images and important documents stored somewhere you control.",
        ],
      },
      {
        heading: "Connect the site to your daily marketing",
        paragraphs: [
          "Put the website link on your social profiles, Google Business Profile, packaging and receipts. Every post and ad then points to a page you own instead of a feed that disappears.",
          "Add one useful article or update at a time about questions customers actually ask. Steady, honest content builds search visibility far better than a burst of thin pages.",
        ],
      },
    ],
    related: ["ai-chatbot-for-business-enquiries", "social-media-design-that-sells"],
  },
  {
    slug: "social-media-design-that-sells",
    category: "Graphic Design",
    title: "Social Media Design That Sells: Clarity Before Decoration",
    description:
      "Design rules for social media posts that people can read on a phone, remember, and act on, from headline size to one clear offer.",
    intro:
      "A social media post competes with everything else in the feed, on a small screen, for about one second. Design that sells is not the busiest design. It is the one a person can understand instantly and remember when they are ready to buy.",
    sections: [
      {
        heading: "One post, one message",
        paragraphs: [
          "Decide the single thing the post must communicate: one product, one offer, or one idea. When a poster tries to say five things, the reader usually remembers none of them.",
          "If you have more to say, make a second post. A series of clear posts beats one crowded poster every time.",
        ],
      },
      {
        heading: "Make the headline readable on a phone",
        paragraphs: [
          "Check every design at phone size before publishing. The headline should be readable without zooming, and the price or offer should not hide in small text at the bottom.",
          "Strong contrast matters more than fashionable colours. Light text needs a dark, calm background behind it, and busy photos need a plain panel for the words.",
        ],
      },
      {
        heading: "Show the product, not just the discount",
        paragraphs: [
          "People buy the outcome: the meal on the table, the frame on the wall, the outfit being worn. Show the product in use, then add the offer.",
          "A big percentage off means little if the viewer cannot tell what the product is or why they would want it.",
        ],
      },
      {
        heading: "Keep a recognisable brand system",
        paragraphs: [
          "Use the same colours, fonts and logo placement across posts so people recognise your business while scrolling. Consistency is what turns individual posts into a brand.",
          "Keep templates for your common post types, such as offers, new arrivals and customer questions. Templates save time and keep quality steady.",
        ],
      },
      {
        heading: "End with a simple next step",
        paragraphs: [
          "Tell the viewer what to do: message to order, comment a keyword, or visit the shop. Put that instruction where the eye lands last, usually the bottom corner.",
          "Make sure the action is easy. If ordering needs five steps, most interested people will quietly drop off.",
        ],
      },
      {
        heading: "Review what actually brought enquiries",
        paragraphs: [
          "Once a month, look at which posts brought messages and orders, not just likes. Note the headline style, product and offer that worked.",
          "Repeat the patterns that bring enquiries and retire the ones that only look pretty. That review habit is where design starts paying for itself.",
        ],
      },
    ],
    related: ["meta-ads-creative-testing", "ai-video-ads-for-restaurants"],
  },
  {
    slug: "meta-ads-creative-testing",
    category: "Social Media",
    title: "Meta Ads Creative Testing: Small Budgets, Clear Answers",
    description:
      "A simple way to test three ad creatives on a small budget, judge them by enquiries and orders, and scale only what works.",
    intro:
      "Most small advertisers guess which ad will work, spend on one design, and learn nothing. Creative testing replaces guessing with a small, structured comparison: a few versions, one audience, and a decision based on enquiries rather than opinions.",
    sections: [
      {
        heading: "Test one variable at a time",
        paragraphs: [
          "Make three versions that differ in one clear way, such as the opening shot of a video or the headline on an image. If everything changes at once, you cannot tell what caused the result.",
          "Keep the offer, price and audience the same across versions. The creative is the only thing being tested.",
        ],
      },
      {
        heading: "Start with a small, honest budget",
        paragraphs: [
          "A modest daily budget for a few days is enough to see which version earns attention and messages. The goal of the test is information, not instant scale.",
          "Decide your stop rule before you start, for example pausing a version that spends a set amount with no enquiries. Rules decided in advance protect you from hopeful spending.",
        ],
      },
      {
        heading: "Judge by enquiries, not likes",
        paragraphs: [
          "Likes and views show attention, but messages, calls and orders show intent. A video with fewer views that brings real buyers is the winner.",
          "Track cost per enquiry and, where you can, cost per order. Compare that cost with your margin so you know whether scaling makes money or loses it.",
        ],
      },
      {
        heading: "Use Ads Manager, not only the boost button",
        paragraphs: [
          "Ads Manager lets you choose an objective such as messages, set the audience properly, and see results per creative. Boosting a post is simpler but gives you far less control and weaker data.",
          "Choose the objective that matches the action you want. If you want WhatsApp orders, optimise for messages, not engagement.",
        ],
      },
      {
        heading: "Fix the reply process before scaling",
        paragraphs: [
          "Ads bring enquiries; your replies turn them into orders. Answer quickly, keep prices and delivery details ready to paste, and make payment and ordering steps simple.",
          "If replies are slow or confusing, even a winning ad will look like it failed. Fix the conversation before increasing the budget.",
        ],
      },
      {
        heading: "Scale the winner, refresh the rest",
        paragraphs: [
          "Increase budget gradually on the winning creative and watch whether enquiry cost stays healthy. Sudden large jumps can disturb delivery and results.",
          "Keep making fresh versions based on the winner. Audiences tire of seeing the same ad, so a steady supply of new hooks keeps results alive.",
        ],
      },
    ],
    related: ["ai-video-ads-for-restaurants", "social-media-design-that-sells"],
  },
  {
    slug: "ai-chatbot-for-business-enquiries",
    category: "Automation",
    title: "AI Chatbot for Business Enquiries: Helpful, Honest, Human Backed",
    description:
      "What an AI chatbot should handle for a small business, what it must never promise, and how to set up a clean human handoff.",
    intro:
      "Customers message at all hours and expect a fast first reply. An AI chatbot can answer routine questions instantly and collect the details your team needs, as long as it stays honest about what it is and hands over to a person at the right moment.",
    sections: [
      {
        heading: "Start with the questions you already get",
        paragraphs: [
          "List the questions customers ask every week: prices, timings, location, delivery areas and how to order. Those answers become the chatbot knowledge base.",
          "Write answers the way your best staff member would say them: short, polite and complete, with the next step included.",
        ],
      },
      {
        heading: "Collect details, not just conversation",
        paragraphs: [
          "A good enquiry bot asks for the name, what the customer needs, and how to reach them, then passes that summary to your team. That turns a chat into a lead you can act on.",
          "Keep the questions few. Every extra question loses some people, so ask only what changes what you do next.",
        ],
      },
      {
        heading: "Be honest that it is automated",
        paragraphs: [
          "Tell customers they are chatting with an assistant and that a person will follow up. Honesty protects trust, and most customers accept automation when it is fast and useful.",
          "Never let the bot invent prices, discounts, stock or delivery promises. If it does not know, it should say so and pass the question to your team.",
        ],
      },
      {
        heading: "Design the human handoff",
        paragraphs: [
          "Decide which topics always go to a person: complaints, custom orders, payments and anything the bot cannot answer confidently. The handoff should include the chat summary so the customer does not repeat themselves.",
          "Set a clear response promise for handoffs, such as a reply within working hours, and keep it. A bot that collects enquiries nobody reads is worse than no bot.",
        ],
      },
      {
        heading: "Connect it to where enquiries already arrive",
        paragraphs: [
          "Put the chatbot where customers already message you, such as your website or social profiles, and link it from posts and ads. One clear entry point beats scattered links.",
          "Make sure notifications reach the person responsible. Test the full journey yourself, from first message to your team receiving the lead.",
        ],
      },
      {
        heading: "Review chats and improve weekly",
        paragraphs: [
          "Read a sample of conversations each week. Note questions the bot handled badly and add better answers or clearer handoff rules.",
          "Small weekly improvements compound. Within a month the bot should handle your routine enquiries smoothly and leave your team free for the conversations that need a person.",
        ],
      },
    ],
    related: ["website-for-small-business-pakistan", "meta-ads-creative-testing"],
  },
];

export const blogArticles: BlogArticle[] = [...coreBlogArticles, ...moreBlogArticles];

export function getArticle(slug: string) {
  return blogArticles.find((a) => a.slug === slug);
}
