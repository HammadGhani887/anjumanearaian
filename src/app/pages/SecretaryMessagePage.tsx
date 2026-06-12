import { PageHeader } from "../components/PageHeader";

const GREEN = "#1a4d2e";
const GOLD = "#c8a04a";

export function SecretaryMessagePage() {
  return (
    <div>
      <PageHeader title="General Secretary" subtitle="Profile & Message from the General Secretary" breadcrumb={["Home", "Leadership", "General Secretary"]} />
      <section style={{ maxWidth: 1000, margin: "0 auto", padding: "64px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: 48, alignItems: "start" }} className="sec-grid">
          <div style={{ textAlign: "center" }}>
            <div style={{ position: "relative", display: "inline-block" }}>
              <img
                src="https://images.unsplash.com/photo-1723051963745-d10d43248655?w=260&h=300&fit=crop&auto=format"
                alt="General Secretary Ch. Tariq Mahmood"
                style={{ width: 220, height: 265, objectFit: "cover", objectPosition: "top", borderRadius: 12, border: `4px solid ${GOLD}`, display: "block", margin: "0 auto" }}
              />
              <div style={{ position: "absolute", bottom: -1, left: 0, right: 0, backgroundColor: GREEN, borderRadius: "0 0 10px 10px", padding: "10px 0" }}>
                <p style={{ color: GOLD, fontSize: 13, fontWeight: 700, margin: 0 }}>General Secretary</p>
              </div>
            </div>
            <h2 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, marginTop: 20, marginBottom: 4 }}>Ch. Tariq Mahmood</h2>
            <p style={{ color: "#888", fontSize: 13 }}>Anjuman-e-Araian Pakistan</p>
            <div style={{ marginTop: 20, backgroundColor: "#f8f5ef", borderRadius: 10, padding: 20, textAlign: "left", border: `1px solid rgba(200,160,74,0.2)` }}>
              {[["Term", "2024 – 2027"], ["Based in", "Faisalabad"], ["Education", "LLB, University of Punjab"], ["Experience", "22 years community service"]].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid rgba(0,0,0,0.06)", fontSize: 13 }}>
                  <span style={{ color: "#888" }}>{k}</span>
                  <span style={{ color: GREEN, fontWeight: 600 }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 60, color: GOLD, lineHeight: 1, fontFamily: "Georgia, serif", marginBottom: -10, opacity: 0.4 }}>"</div>
            <p style={{ color: "#444", lineHeight: 1.95, fontSize: 15, marginBottom: 18 }}>
              Bismillah-ir-Rahman-ir-Rahim. Dear community members and colleagues, as the General Secretary of Anjuman-e-Araian Pakistan, I have the honour of managing the day-to-day affairs of this great organization and ensuring that the vision of our Central President is translated into concrete action on the ground.
            </p>
            <p style={{ color: "#444", lineHeight: 1.95, fontSize: 15, marginBottom: 18 }}>
              My office serves as the central coordination point for all 120 district branches. We process membership registrations, coordinate elections, manage welfare applications, and facilitate communication between the leadership and the community. It is demanding work — but deeply rewarding.
            </p>
            <p style={{ color: "#444", lineHeight: 1.95, fontSize: 15, marginBottom: 18 }}>
              I am particularly proud of the digital transformation we have initiated in recent years. Our online membership portal, digital scholarship application system, and social media outreach have connected us to a younger, more tech-savvy generation of Araian youth who are the future of this organization.
            </p>
            <p style={{ color: "#444", lineHeight: 1.95, fontSize: 15, marginBottom: 18 }}>
              My commitment to transparency and accountability is absolute. Every rupee of community funds is tracked, audited, and reported. Our books are open. Our decisions are documented. We owe nothing less to the trust our members place in us.
            </p>
            <p style={{ color: "#444", lineHeight: 1.95, fontSize: 15, marginBottom: 24 }}>
              I invite every member of our community to stay engaged, attend your district meetings, and bring your ideas and grievances to us. This organization exists to serve you — and we can only do so if you are part of it. Together, let us build the Anjuman-e-Araian our founding fathers dreamed of.
            </p>
            <div style={{ borderTop: `2px solid ${GOLD}`, paddingTop: 20 }}>
              <p style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700 }}>Ch. Tariq Mahmood</p>
              <p style={{ color: "#888", fontSize: 13 }}>General Secretary, Anjuman-e-Araian Pakistan</p>
            </div>
          </div>
        </div>
      </section>
      <style>{`@media (max-width: 768px) { .sec-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
