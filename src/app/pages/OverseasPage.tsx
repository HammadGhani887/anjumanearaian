import { PageHeader } from "../components/PageHeader";
import { Globe, Phone, Mail } from "lucide-react";

const GREEN = "#1a4d2e";
const GOLD = "#c8a04a";

const chapters = [
  { country: "United Kingdom", flag: "🇬🇧", city: "Birmingham", established: "2005", coordinator: "Ch. Shahid Hussain", phone: "+44 121 000 0000", email: "uk@anjumanearaian.org", members: 3200 },
  { country: "Saudi Arabia", flag: "🇸🇦", city: "Riyadh & Jeddah", established: "2007", coordinator: "Ch. Naveed Ahmad", phone: "+966 50 000 0000", email: "ksa@anjumanearaian.org", members: 8500 },
  { country: "United Arab Emirates", flag: "🇦🇪", city: "Dubai & Abu Dhabi", established: "2008", coordinator: "Ch. Zubair Rafiq", phone: "+971 50 000 0000", email: "uae@anjumanearaian.org", members: 6200 },
  { country: "United States", flag: "🇺🇸", city: "New York & Chicago", established: "2010", coordinator: "Ch. Imran Chaudhry", phone: "+1 718 000 0000", email: "usa@anjumanearaian.org", members: 1800 },
  { country: "Canada", flag: "🇨🇦", city: "Toronto & Vancouver", established: "2012", coordinator: "Ch. Asim Butt", phone: "+1 416 000 0000", email: "canada@anjumanearaian.org", members: 950 },
  { country: "Norway", flag: "🇳🇴", city: "Oslo", established: "2015", coordinator: "Ch. Tariq Mehmood", phone: "+47 000 00000", email: "norway@anjumanearaian.org", members: 420 },
  { country: "Italy", flag: "🇮🇹", city: "Milan & Rome", established: "2016", coordinator: "Ch. Kashif Ali", phone: "+39 02 000 0000", email: "italy@anjumanearaian.org", members: 680 },
  { country: "Australia", flag: "🇦🇺", city: "Sydney & Melbourne", established: "2018", coordinator: "Ch. Bilal Akhtar", phone: "+61 2 0000 0000", email: "australia@anjumanearaian.org", members: 540 },
];

const totalOverseas = chapters.reduce((s, c) => s + c.members, 0);

export function OverseasPage() {
  return (
    <div>
      <PageHeader title="Overseas Members" subtitle="Araian community chapters around the world" breadcrumb={["Home", "Overseas Members"]} />

      <section style={{ backgroundColor: GREEN, padding: "40px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, textAlign: "center" }} className="overseas-stats">
          {[
            { value: "8", label: "Countries" },
            { value: chapters.length.toString(), label: "Active Chapters" },
            { value: totalOverseas.toLocaleString() + "+", label: "Overseas Members" },
            { value: "2005", label: "First Chapter Founded" },
          ].map((s) => (
            <div key={s.label}>
              <div style={{ color: GOLD, fontFamily: "'Playfair Display', serif", fontSize: 36, fontWeight: 700 }}>{s.value}</div>
              <div style={{ color: "rgba(255,255,255,0.75)", fontSize: 14, marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "56px 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <h2 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 30, fontWeight: 700 }}>Our Global Chapters</h2>
          <div style={{ width: 56, height: 3, backgroundColor: GOLD, borderRadius: 2, margin: "12px auto 0" }} />
          <p style={{ color: "#666", fontSize: 15, marginTop: 16, maxWidth: 560, marginLeft: "auto", marginRight: "auto" }}>
            Wherever Araian community members go, they carry their values and their organization with them. Our overseas chapters provide a home away from home.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 }} className="chapters-grid">
          {chapters.map((ch) => (
            <div key={ch.country} style={{ backgroundColor: "white", borderRadius: 12, boxShadow: "0 2px 14px rgba(0,0,0,0.07)", border: `1px solid rgba(26,77,46,0.08)`, overflow: "hidden" }}>
              <div style={{ backgroundColor: "#f8f5ef", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `3px solid ${GOLD}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span style={{ fontSize: 36 }}>{ch.flag}</span>
                  <div>
                    <h3 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, margin: 0 }}>{ch.country}</h3>
                    <p style={{ color: "#888", fontSize: 13, margin: 0 }}>{ch.city}</p>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ color: GOLD, fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, lineHeight: 1 }}>{ch.members.toLocaleString()}</div>
                  <div style={{ color: "#999", fontSize: 11 }}>members</div>
                </div>
              </div>
              <div style={{ padding: "16px 24px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
                  <div>
                    <p style={{ color: "#aaa", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 2 }}>Chapter Coordinator</p>
                    <p style={{ color: GREEN, fontSize: 14, fontWeight: 600 }}>{ch.coordinator}</p>
                  </div>
                  <div>
                    <p style={{ color: "#aaa", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 2 }}>Established</p>
                    <p style={{ color: "#555", fontSize: 14 }}>{ch.established}</p>
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <a href={`tel:${ch.phone}`} style={{ display: "flex", alignItems: "center", gap: 8, color: "#555", fontSize: 13, textDecoration: "none" }}>
                    <Phone size={13} color={GOLD} /> {ch.phone}
                  </a>
                  <a href={`mailto:${ch.email}`} style={{ display: "flex", alignItems: "center", gap: 8, color: "#555", fontSize: 13, textDecoration: "none" }}>
                    <Mail size={13} color={GOLD} /> {ch.email}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Join overseas */}
        <div style={{ marginTop: 56, backgroundColor: "#f0f7f3", borderRadius: 14, padding: "36px 40px", border: `1px solid rgba(26,77,46,0.12)`, display: "grid", gridTemplateColumns: "1fr auto", gap: 24, alignItems: "center" }} className="join-overseas">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
              <Globe size={28} color={GREEN} />
              <h3 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, margin: 0 }}>Live Overseas? Join Your Local Chapter</h3>
            </div>
            <p style={{ color: "#555", fontSize: 15, lineHeight: 1.8 }}>
              If you are an Araian community member living abroad and don't see your country listed, you can register as an overseas member and help us establish a new chapter. Contact us at <strong>overseas@anjumanearaian.org</strong>.
            </p>
          </div>
          <a href="/contact" style={{ backgroundColor: GREEN, color: "white", padding: "12px 28px", borderRadius: 8, fontSize: 14, fontWeight: 700, textDecoration: "none", whiteSpace: "nowrap", textTransform: "uppercase", letterSpacing: "0.06em" }}>
            Register Now
          </a>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) { .overseas-stats, .chapters-grid { grid-template-columns: 1fr 1fr !important; } .join-overseas { grid-template-columns: 1fr !important; } }
        @media (max-width: 500px) { .overseas-stats, .chapters-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
}
