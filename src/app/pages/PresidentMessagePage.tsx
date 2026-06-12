import { PageHeader } from "../components/PageHeader";
import presidentImg from "../../imports/Presedint.jpg";

const GREEN = "#1a4d2e";
const GOLD = "#c8a04a";

export function PresidentMessagePage() {
  return (
    <div>
      <PageHeader title="President's Message" subtitle="A message from the Central President of Anjuman-e-Araian Pakistan" breadcrumb={["Home", "Leadership", "President's Message"]} />

      <section style={{ maxWidth: 1000, margin: "0 auto", padding: "64px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 48, alignItems: "start" }} className="pres-grid">
          {/* Portrait */}
          <div style={{ textAlign: "center" }}>
            <div style={{ position: "relative", display: "inline-block" }}>
              <img
                src={presidentImg}
                alt="Central President Ch. Muhammad Rafiq"
                style={{ width: 240, height: 290, objectFit: "cover", objectPosition: "top", borderRadius: 12, border: `4px solid ${GOLD}`, display: "block", margin: "0 auto" }}
              />
              <div style={{ position: "absolute", bottom: -1, left: 0, right: 0, backgroundColor: GREEN, borderRadius: "0 0 10px 10px", padding: "10px 0" }}>
                <p style={{ color: GOLD, fontSize: 13, fontWeight: 700, margin: 0 }}>Central President</p>
              </div>
            </div>
            <h2 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, marginTop: 20, marginBottom: 4 }}>Ch. Muhammad Rafiq</h2>
            <p style={{ color: "#888", fontSize: 13 }}>Anjuman-e-Araian Pakistan</p>
            <div style={{ marginTop: 20, backgroundColor: "#f8f5ef", borderRadius: 10, padding: 20, textAlign: "left", border: `1px solid rgba(200,160,74,0.2)` }}>
              {[
                ["Term", "2024 – 2027"],
                ["Based in", "Lahore, Punjab"],
                ["Members", "500,000+"],
                ["Branches", "120+ Districts"],
              ].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid rgba(0,0,0,0.06)", fontSize: 13 }}>
                  <span style={{ color: "#888" }}>{k}</span>
                  <span style={{ color: GREEN, fontWeight: 600 }}>{v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Message */}
          <div>
            <div style={{ fontSize: 64, color: GOLD, lineHeight: 1, fontFamily: "Georgia, serif", marginBottom: -10, opacity: 0.4 }}>"</div>
            <p style={{ color: "#444", lineHeight: 1.95, fontSize: 15, marginBottom: 18 }}>
              In the name of Allah, the Most Gracious, the Most Merciful. Peace and blessings be upon the Holy Prophet Muhammad (PBUH), his family, and his companions.
            </p>
            <p style={{ color: "#444", lineHeight: 1.95, fontSize: 15, marginBottom: 18 }}>
              Dear members, well-wishers, and friends of the Araian community — it is with deep gratitude and humility that I address you as the Central President of Anjuman-e-Araian Pakistan. This is not merely an office I hold; it is a sacred trust placed upon me by hundreds of thousands of community members who look to this organization for unity, support, and representation.
            </p>
            <p style={{ color: "#444", lineHeight: 1.95, fontSize: 15, marginBottom: 18 }}>
              The Araian community has a proud and distinguished heritage. For generations, our forebears have tilled the land, defended the nation, and contributed to every field of national life. Today, our sons and daughters are doctors, engineers, judges, generals, and parliamentarians. We have every reason to hold our heads high.
            </p>
            <p style={{ color: "#444", lineHeight: 1.95, fontSize: 15, marginBottom: 18 }}>
              Yet there is much work to be done. Too many of our children still lack access to quality education. Too many of our elders live without adequate healthcare. Too many of our women lack the opportunity to fulfil their immense potential. It is our duty — mine and yours — to change this, together.
            </p>
            <p style={{ color: "#444", lineHeight: 1.95, fontSize: 15, marginBottom: 18 }}>
              In the coming three years, I have committed to doubling the scholarship programme, establishing permanent health desks in all 36 districts of Punjab, launching a legal aid cell in every provincial capital, and strengthening the Women's and Youth Wings of our organization. These are not promises — they are obligations I carry with me every single day.
            </p>
            <p style={{ color: "#444", lineHeight: 1.95, fontSize: 15, marginBottom: 18 }}>
              I call upon every member of the Araian community — whether you live in a village in Sheikhupura or a city in Dubai — to play your part. Register as a member. Contribute to the welfare fund. Mentor a young person. Stand up for your community. Together, we are invincible.
            </p>
            <p style={{ color: "#444", lineHeight: 1.95, fontSize: 15, marginBottom: 24 }}>
              May Allah bless our community with unity, prosperity, and righteous leadership. Pakistan Zindabad. Araian Community Zindabad.
            </p>
            <div style={{ borderTop: `2px solid ${GOLD}`, paddingTop: 20 }}>
              <p style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700 }}>Ch. Muhammad Rafiq</p>
              <p style={{ color: "#888", fontSize: 13 }}>Central President, Anjuman-e-Araian Pakistan</p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) { .pres-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
}
