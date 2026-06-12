import { PageHeader } from "../components/PageHeader";

const GREEN = "#1a4d2e";
const GOLD = "#c8a04a";

const founders = [
  { name: "Ch. Ghulam Muhammad", role: "Founding President", city: "Lahore", period: "1947–1955", desc: "The visionary leader who convened the first gathering of Araian community elders in August 1947 and drafted the founding charter of the organization." },
  { name: "Ch. Abdul Ghafoor", role: "Co-Founder & Secretary", city: "Gujranwala", period: "1947–1960", desc: "Served as the first General Secretary, establishing the organizational structure and opening the first three district branches." },
  { name: "Ch. Muhammad Din", role: "Founding Treasurer", city: "Faisalabad", period: "1947–1952", desc: "Set up the community welfare fund and introduced the first membership fee structure that sustained the organization in its early years." },
  { name: "Ch. Noor Muhammad", role: "Founding Patron", city: "Sialkot", period: "1947–1965", desc: "A prominent agriculturalist and businessman who provided significant financial support to the fledgling organization in its formative years." },
];

const patrons = [
  { name: "Ch. Akhtar Hussain", role: "Patron-in-Chief", city: "Lahore", contribution: "Donated the land for the Anjuman Central Office in 1972." },
  { name: "Ch. Riaz Ahmad", role: "Life Patron", city: "Multan", contribution: "Established the first scholarship endowment fund of Rs. 10 million." },
  { name: "Ch. Ejaz Butt", role: "Distinguished Patron", city: "Rawalpindi", contribution: "Funded the construction of the Anjuman Community Centre, Rawalpindi." },
  { name: "Ch. Nasir Iqbal", role: "Life Patron", city: "Karachi", contribution: "Founded the Sindh chapter and funded the first medical camp in Hyderabad." },
  { name: "Ch. Khalid Mehmood", role: "Distinguished Patron", city: "Faisalabad", contribution: "Donated the Anjuman library and reading room in Faisalabad." },
  { name: "Ch. Amjad Ali", role: "Life Patron", city: "Gujranwala", contribution: "Supported over 500 students through his personal scholarship fund." },
];

export function FoundersPage() {
  return (
    <div>
      <PageHeader title="Founders & Patrons" subtitle="Honouring those who built this organization from nothing" breadcrumb={["Home", "Leadership", "Founders & Patrons"]} />

      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "56px 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <h2 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 30, fontWeight: 700 }}>Founding Members (1947)</h2>
          <div style={{ width: 56, height: 3, backgroundColor: GOLD, borderRadius: 2, margin: "12px auto 0" }} />
          <p style={{ color: "#666", fontSize: 15, marginTop: 16, maxWidth: 600, marginLeft: "auto", marginRight: "auto" }}>
            These pioneering individuals came together in the turbulent days of Pakistan's founding to establish a lasting institution for the Araian community.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 28, marginBottom: 64 }} className="founders-grid">
          {founders.map((f) => (
            <div key={f.name} style={{ backgroundColor: "#f8f5ef", borderRadius: 12, padding: 28, border: `1px solid rgba(200,160,74,0.2)`, display: "flex", gap: 20 }}>
              <div style={{ flexShrink: 0 }}>
                <div style={{ width: 64, height: 64, borderRadius: "50%", backgroundColor: GREEN, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ color: GOLD, fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700 }}>{f.name.split(" ")[1]?.[0]}</span>
                </div>
              </div>
              <div>
                <h3 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, marginBottom: 3 }}>{f.name}</h3>
                <p style={{ color: GOLD, fontSize: 13, fontWeight: 700, marginBottom: 2 }}>{f.role}</p>
                <p style={{ color: "#888", fontSize: 12, marginBottom: 10 }}>{f.city} · {f.period}</p>
                <p style={{ color: "#555", fontSize: 13, lineHeight: 1.8 }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <h2 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 30, fontWeight: 700 }}>Distinguished Patrons</h2>
          <div style={{ width: 56, height: 3, backgroundColor: GOLD, borderRadius: 2, margin: "12px auto 0" }} />
          <p style={{ color: "#666", fontSize: 15, marginTop: 16, maxWidth: 600, marginLeft: "auto", marginRight: "auto" }}>
            Our patrons have made extraordinary contributions that have shaped the organization and improved countless lives.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }} className="patrons-grid">
          {patrons.map((p) => (
            <div key={p.name} style={{ backgroundColor: "white", borderRadius: 10, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", borderTop: `3px solid ${GOLD}`, textAlign: "center" }}>
              <div style={{ width: 52, height: 52, borderRadius: "50%", backgroundColor: "#f0f7f3", border: `2px solid ${GREEN}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
                <span style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700 }}>{p.name.split(" ")[1]?.[0]}</span>
              </div>
              <h3 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, marginBottom: 3 }}>{p.name}</h3>
              <p style={{ color: GOLD, fontSize: 12, fontWeight: 700, marginBottom: 2 }}>{p.role}</p>
              <p style={{ color: "#888", fontSize: 12, marginBottom: 10 }}>{p.city}</p>
              <p style={{ color: "#666", fontSize: 13, lineHeight: 1.7 }}>{p.contribution}</p>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) { .founders-grid { grid-template-columns: 1fr !important; } .patrons-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 500px) { .patrons-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
}
