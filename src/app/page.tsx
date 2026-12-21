import Link from "next/link";
import { services } from "@/lib/services";
import { blogArticles } from "@/lib/blog";

const teal = "#ffffff";
const grey = "#0a0a0f";
const accent = "#a55eea";

export default function Page() {
  const latest = blogArticles.slice(0, 6);
  return (
    <div style={{ background: grey, color: teal, fontFamily: "inherit" }}>
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "72px 24px 40px" }}>
        <p style={{ letterSpacing: 3, fontSize: 13, textTransform: "uppercase", color: accent, fontWeight: 700 }}>
          Asaan Digital · Karachi, Pakistan
        </p>
        <h1 className="display" style={{ fontSize: "clamp(56px, 11vw, 148px)", lineHeight: 0.95, margin: "12px 0", fontWeight: 900 }}>
          PORTFOLIO
        </h1>
        <p style={{ fontSize: "clamp(20px, 3vw, 30px)", maxWidth: 820, lineHeight: 1.45 }}>
          AI video ads, video editing, graphic design, social media and websites for
          small businesses that want enquiries, not just likes. One clear offer, one
          clear message, one clear next step for your customer.
        </p>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 28, fontFamily: "inherit" }}>
          <a href="https://wa.me/447756625772" style={{ background: "#7b2fbe", color: "#fff", padding: "14px 26px", borderRadius: 999, textDecoration: "none", fontWeight: 700 }}>
            WhatsApp par baat karein
          </a>
          <Link href="/services" style={{ border: `2px solid ${teal}`, color: teal, padding: "12px 24px", borderRadius: 999, textDecoration: "none", fontWeight: 700 }}>
            Saari services dekhein
          </Link>
        </div>
      </section>

      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "30px 24px" }}>
        <h2 className="display" style={{ fontSize: "clamp(34px, 5vw, 56px)", margin: "0 0 8px" }}>Hum kya banate hain</h2>
        <p style={{ maxWidth: 760, lineHeight: 1.6, fontSize: 18 }}>
          Har service ka apna page hai jahan deliverables, process aur aam sawalon ke
          jawab saaf likhe hain. Koi jhooti claims nahi, koi invented results nahi.
          Jo kaam hoga, wohi pehle bata kar hoga.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18, marginTop: 26 }}>
          {services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} style={{ background: "#16161f", border: `1px solid ${teal}33`, borderRadius: 18, padding: 24, textDecoration: "none", color: teal }}>
              <h3 className="display" style={{ margin: "0 0 10px", fontSize: 26 }}>{s.name}</h3>
              <p style={{ lineHeight: 1.55, margin: 0 }}>{s.description}</p>
              <p style={{ color: accent, fontWeight: 700, marginTop: 16 }}>Detail parhein →</p>
            </Link>
          ))}
        </div>
      </section>

      <section style={{ background: "#7b2fbe", color: "#ffffff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "56px 24px" }}>
          <h2 className="display" style={{ fontSize: "clamp(34px, 5vw, 56px)", margin: "0 0 14px" }}>Kaam ka tareeqa</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 22, lineHeight: 1.6, fontSize: 17 }}>
            <p><strong>1. Samjho.</strong> Pehle aap ka product, customer aur offer samjhte hain. Bina samjhe design shuru nahi hota.</p>
            <p><strong>2. Banao.</strong> Script, design ya website ka pehla version aap ko dikhaya jata hai, phir aap ki feedback par theek hota hai.</p>
            <p><strong>3. Lagao.</strong> Final file posting aur advertising ke liye tayyar milti hai, sahi size aur sahi format mein.</p>
            <p><strong>4. Behtar karo.</strong> Jo version zyada enquiries laye, usi ko aage barhaya jata hai. Guess nahi, result dekha jata hai.</p>
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "50px 24px" }}>
        <h2 className="display" style={{ fontSize: "clamp(34px, 5vw, 56px)", margin: "0 0 8px" }}>Blog se seekhein</h2>
        <p style={{ maxWidth: 760, lineHeight: 1.6, fontSize: 18 }}>
          Small business owners ke liye practical guides: video ads, design, social
          media, websites aur automation. Har article mein wohi baat jo asal kaam mein
          istemal hoti hai.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18, marginTop: 24 }}>
          {latest.map((a) => (
            <Link key={a.slug} href={`/blog/${a.slug}`} style={{ background: "#16161f", border: `1px solid ${teal}33`, borderRadius: 18, padding: 22, textDecoration: "none", color: teal }}>
              <p style={{ color: accent, fontWeight: 700, fontSize: 13, letterSpacing: 2, textTransform: "uppercase", margin: "0 0 8px" }}>{a.category}</p>
              <h3 className="display" style={{ margin: "0 0 8px", fontSize: 22, lineHeight: 1.3 }}>{a.title}</h3>
              <p style={{ lineHeight: 1.55, margin: 0 }}>{a.description}</p>
            </Link>
          ))}
        </div>
        <p style={{ marginTop: 24, fontFamily: "inherit" }}>
          <Link href="/blog" style={{ color: teal, fontWeight: 700 }}>Saaray articles parhein →</Link>
        </p>
      </section>

      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "10px 24px 70px" }}>
        <h2 className="display" style={{ fontSize: "clamp(34px, 5vw, 56px)", margin: "0 0 12px" }}>Team</h2>
        <p style={{ maxWidth: 820, lineHeight: 1.65, fontSize: 18 }}>
          Asaan Digital Karachi se chalta hai. Founder Muhammad Faizan Raza Qadri AI
          creative direction, video aur design lead karte hain. Delivery team mein Sir
          Ahmed software design aur Sir Faiz website, app aur game development sambhalte
          hain. Aap ko seedha unhi logon se baat hoti hai jo kaam karte hain.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 18, marginTop: 26, maxWidth: 700 }}>
          <div style={{ background: "#16161f", borderRadius: 18, padding: 18 }}>
            <img src="/team/faizan-raza.jpg" alt="Faizan Raza, Founder of Asaan Digital" style={{ width: "100%", borderRadius: 12, aspectRatio: "1", objectFit: "cover" }} />
            <h3 className="display" style={{ margin: "14px 0 4px", fontSize: 24 }}>Faizan Raza</h3>
            <p style={{ margin: 0, lineHeight: 1.5 }}>Founder. AI creative direction, video aur design.</p>
          </div>
          <div style={{ background: "#16161f", borderRadius: 18, padding: 18 }}>
            <img src="/team/zeeshan-raza.jpg" alt="Zeeshan Raza, Co Founder of Asaan Digital" style={{ width: "100%", borderRadius: 12, aspectRatio: "1", objectFit: "cover" }} />
            <h3 className="display" style={{ margin: "14px 0 4px", fontSize: 24 }}>Zeeshan Raza</h3>
            <p style={{ margin: 0, lineHeight: 1.5 }}>Co Founder. Strategy, content aur client direction.</p>
          </div>
        </div>
        <p style={{ marginTop: 20 }}>
          <Link href="/about" style={{ color: teal, fontWeight: 700 }}>Humare baare mein</Link>
          {" · "}
          <Link href="/contact" style={{ color: teal, fontWeight: 700 }}>Contact</Link>
          {" · "}
          <Link href="/privacy-policy" style={{ color: teal, fontWeight: 700 }}>Privacy Policy</Link>
          {" · "}
          <Link href="/terms" style={{ color: teal, fontWeight: 700 }}>Terms</Link>
          {" · "}
          <Link href="/disclaimer" style={{ color: teal, fontWeight: 700 }}>Disclaimer</Link>
        </p>
      </section>
    </div>
  );
}
