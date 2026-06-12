import { PageHeader } from "../components/PageHeader";

const GREEN = "#1a4d2e";
const GOLD = "#c8a04a";

function MemberCard({ name, role, city, tier = 0 }: { name: string; role: string; city: string; tier?: number }) {
  const sizes = [{ w: 80, h: 80, nameSize: 16, border: 4 }, { w: 64, h: 64, nameSize: 14, border: 3 }, { w: 56, h: 56, nameSize: 13, border: 2 }];
  const s = sizes[Math.min(tier, 2)];
  return (
    <div style={{ textAlign: "center", padding: "16px 12px", backgroundColor: "white", borderRadius: 10, boxShadow: "0 2px 12px rgba(0,0,0,0.07)", border: `1px solid rgba(26,77,46,0.08)` }}>
      <div style={{ width: s.w, height: s.h, borderRadius: "50%", backgroundColor: GREEN, border: `${s.border}px solid ${GOLD}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 10px" }}>
        <span style={{ color: GOLD, fontFamily: "'Playfair Display', serif", fontSize: s.nameSize + 4, fontWeight: 700 }}>{name.split(" ")[1]?.[0] ?? name[0]}</span>
      </div>
      <p style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: s.nameSize, fontWeight: 700, lineHeight: 1.3, marginBottom: 3 }}>{name}</p>
      <p style={{ color: GOLD, fontSize: 11, fontWeight: 700, letterSpacing: "0.05em", marginBottom: 2 }}>{role}</p>
      <p style={{ color: "#999", fontSize: 11 }}>{city}</p>
    </div>
  );
}

function Connector() {
  return <div style={{ width: 2, height: 32, backgroundColor: `rgba(26,77,46,0.2)`, margin: "0 auto" }} />;
}

function HLine({ count }: { count: number }) {
  if (count <= 1) return null;
  return <div style={{ height: 2, backgroundColor: `rgba(26,77,46,0.15)`, margin: "0 auto", width: `${(count - 1) * 100}%`, maxWidth: "90%" }} />;
}

export function CabinetPage() {
  return (
    <div>
      <PageHeader title="Cabinet Members" subtitle="Organizational hierarchy of the Central Cabinet" breadcrumb={["Home", "Leadership", "Cabinet Members"]} />

      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "56px 24px" }}>
        <p style={{ color: "#666", fontSize: 15, lineHeight: 1.9, textAlign: "center", marginBottom: 48 }}>
          The Central Cabinet of Anjuman-e-Araian Pakistan is elected democratically every three years by registered members at the Annual General Meeting.
        </p>

        {/* Tier 1 — President */}
        <div style={{ maxWidth: 280, margin: "0 auto" }}>
          <MemberCard name="Ch. Muhammad Rafiq" role="Central President" city="Lahore" tier={0} />
        </div>
        <Connector />

        {/* Tier 2 — Senior VP + Gen Sec */}
        <div style={{ display: "flex", justifyContent: "center", gap: 32, flexWrap: "wrap", marginBottom: 0 }}>
          {[
            { name: "Ch. Imran Butt", role: "Senior Vice President", city: "Gujranwala" },
            { name: "Ch. Tariq Mahmood", role: "General Secretary", city: "Faisalabad" },
            { name: "Ch. Asif Nawaz", role: "Finance Secretary", city: "Sialkot" },
          ].map((m) => (
            <div key={m.name} style={{ width: 200 }}>
              <MemberCard {...m} tier={1} />
            </div>
          ))}
        </div>
        <Connector />

        {/* Tier 3 — VPs */}
        <div style={{ marginBottom: 8 }}>
          <p style={{ textAlign: "center", color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Vice Presidents</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 14 }} className="vp-grid">
            {[
              { name: "Ch. Khalid Rana", role: "VP — Punjab North", city: "Rawalpindi" },
              { name: "Ch. Sajjad Ali", role: "VP — Punjab South", city: "Multan" },
              { name: "Ch. Zahoor Ahmad", role: "VP — Sindh", city: "Karachi" },
              { name: "Ch. Naveed Butt", role: "VP — KPK", city: "Peshawar" },
              { name: "Ch. Riaz Khattak", role: "VP — AJ&K", city: "Muzaffarabad" },
            ].map((m) => <MemberCard key={m.name} {...m} tier={2} />)}
          </div>
        </div>
        <Connector />

        {/* Tier 4 — Secretaries */}
        <div>
          <p style={{ textAlign: "center", color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Secretaries & Joint Secretaries</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }} className="sec-grid">
            {[
              { name: "Ch. Babar Nawaz", role: "Deputy Gen. Secretary", city: "Lahore" },
              { name: "Ch. Usman Akhtar", role: "Joint Secretary", city: "Gujranwala" },
              { name: "Ch. Sohail Butt", role: "Deputy Finance Sec.", city: "Faisalabad" },
              { name: "Ch. Adnan Raza", role: "Information Secretary", city: "Lahore" },
              { name: "Ch. Faisal Javed", role: "Org. Secretary", city: "Multan" },
              { name: "Ch. Ali Hassan", role: "Welfare Secretary", city: "Sialkot" },
              { name: "Ch. Bilal Mehmood", role: "Education Secretary", city: "Rawalpindi" },
              { name: "Ch. Zain Iqbal", role: "Youth Secretary", city: "Lahore" },
            ].map((m) => <MemberCard key={m.name} {...m} tier={2} />)}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) { .vp-grid { grid-template-columns: repeat(3, 1fr) !important; } .sec-grid { grid-template-columns: repeat(3, 1fr) !important; } }
        @media (max-width: 600px) { .vp-grid, .sec-grid { grid-template-columns: repeat(2, 1fr) !important; } }
      `}</style>
    </div>
  );
}
