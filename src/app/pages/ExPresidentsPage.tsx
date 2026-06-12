import { PageHeader } from "../components/PageHeader";

const GREEN = "#1a4d2e";
const GOLD = "#c8a04a";

const exPresidents = [
  { name: "Ch. Ghulam Muhammad", period: "1947–1955", city: "Lahore", highlight: "Founded the organization and established its constitutional framework." },
  { name: "Ch. Allah Ditta", period: "1955–1962", city: "Gujranwala", highlight: "Expanded branches to all districts of West Punjab." },
  { name: "Ch. Fazal Din", period: "1962–1968", city: "Faisalabad", highlight: "Launched the first community welfare fund." },
  { name: "Ch. Muhammad Yusuf", period: "1968–1975", city: "Sialkot", highlight: "Led post-1971 relief operations for displaced families." },
  { name: "Ch. Abdul Qadir", period: "1975–1982", city: "Multan", highlight: "Established the first women's welfare desk." },
  { name: "Ch. Iqbal Ahmad", period: "1982–1989", city: "Lahore", highlight: "Inaugurated the Anjuman Central Office building." },
  { name: "Ch. Munir Hussain", period: "1989–1996", city: "Rawalpindi", highlight: "Formalized the scholarship programme into a structured endowment." },
  { name: "Ch. Shahbaz Butt", period: "1996–2003", city: "Lahore", highlight: "Launched the first overseas chapter in the United Kingdom." },
  { name: "Ch. Zulfiqar Ali", period: "2003–2010", city: "Gujranwala", highlight: "Oversaw expansion to Sindh, KPK, and Balochistan." },
  { name: "Ch. Asif Nawaz", period: "2010–2017", city: "Faisalabad", highlight: "Digitized membership records and launched the official website." },
  { name: "Ch. Imran Butt", period: "2017–2024", city: "Lahore", highlight: "Doubled the scholarship fund and established the legal aid cell." },
];

export function ExPresidentsPage() {
  return (
    <div>
      <PageHeader title="Ex-Presidents" subtitle="Honouring the leaders who served before us" breadcrumb={["Home", "Leadership", "Ex-Presidents"]} />

      <section style={{ maxWidth: 1000, margin: "0 auto", padding: "56px 24px" }}>
        <p style={{ color: "#666", fontSize: 15, lineHeight: 1.9, textAlign: "center", marginBottom: 48, maxWidth: 640, marginLeft: "auto", marginRight: "auto" }}>
          Anjuman-e-Araian Pakistan has been led by eleven distinguished presidents since its founding in 1947. Each one has left an indelible mark on the organization and the community it serves.
        </p>

        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "'Poppins', sans-serif" }}>
            <thead>
              <tr style={{ backgroundColor: GREEN }}>
                {["#", "Name", "Tenure", "Home City", "Key Achievement"].map((h) => (
                  <th key={h} style={{ color: "white", padding: "14px 16px", textAlign: "left", fontSize: 13, fontWeight: 700, letterSpacing: "0.05em" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {exPresidents.map((p, i) => (
                <tr key={p.name} style={{ backgroundColor: i % 2 === 0 ? "#f8f5ef" : "white", borderBottom: "1px solid rgba(0,0,0,0.05)" }}>
                  <td style={{ padding: "14px 16px", color: GOLD, fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700 }}>{String(i + 1).padStart(2, "0")}</td>
                  <td style={{ padding: "14px 16px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ width: 40, height: 40, borderRadius: "50%", backgroundColor: GREEN, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <span style={{ color: GOLD, fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700 }}>{p.name.split(" ")[1]?.[0]}</span>
                      </div>
                      <span style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 600 }}>{p.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: "14px 16px", color: "#444", fontSize: 13, fontWeight: 600 }}>{p.period}</td>
                  <td style={{ padding: "14px 16px", color: "#666", fontSize: 13 }}>{p.city}</td>
                  <td style={{ padding: "14px 16px", color: "#555", fontSize: 13, lineHeight: 1.6 }}>{p.highlight}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ marginTop: 48, backgroundColor: "#f0f7f3", borderRadius: 12, padding: "28px 32px", border: `1px solid rgba(26,77,46,0.1)`, textAlign: "center" }}>
          <p style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 600, margin: 0 }}>
            "Every president who served before us laid another brick in the foundation of this great organization. We honour their memory by continuing their work."
          </p>
          <p style={{ color: GOLD, fontSize: 13, fontWeight: 700, marginTop: 10 }}>— Ch. Muhammad Rafiq, Central President</p>
        </div>
      </section>
    </div>
  );
}
