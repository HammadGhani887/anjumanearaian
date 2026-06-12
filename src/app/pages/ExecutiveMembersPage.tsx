import { PageHeader } from "../components/PageHeader";

const GREEN = "#1a4d2e";
const GOLD = "#c8a04a";

const members = [
  { name: "Ch. Mushtaq Ahmad", role: "Executive Member", city: "Lahore", province: "Punjab" },
  { name: "Ch. Pervez Akhtar", role: "Executive Member", city: "Faisalabad", province: "Punjab" },
  { name: "Ch. Shaukat Ali", role: "Executive Member", city: "Gujranwala", province: "Punjab" },
  { name: "Ch. Rao Nadeem", role: "Executive Member", city: "Rawalpindi", province: "Punjab" },
  { name: "Ch. Shakeel Butt", role: "Executive Member", city: "Sialkot", province: "Punjab" },
  { name: "Ch. Ansar Mehmood", role: "Executive Member", city: "Multan", province: "Punjab" },
  { name: "Ch. Wasim Akhtar", role: "Executive Member", city: "Bahawalpur", province: "Punjab" },
  { name: "Ch. Tanveer Hussain", role: "Executive Member", city: "Sargodha", province: "Punjab" },
  { name: "Ch. Kamran Akbar", role: "Executive Member", city: "Karachi", province: "Sindh" },
  { name: "Ch. Javed Iqbal", role: "Executive Member", city: "Hyderabad", province: "Sindh" },
  { name: "Ch. Qaiser Raza", role: "Executive Member", city: "Peshawar", province: "KPK" },
  { name: "Ch. Irfan Shah", role: "Executive Member", city: "Abbottabad", province: "KPK" },
  { name: "Ch. Tariq Khattak", role: "Executive Member", city: "Quetta", province: "Balochistan" },
  { name: "Ch. Shahid Awan", role: "Executive Member", city: "Mirpur", province: "AJ&K" },
  { name: "Ch. Nabeel Chaudhry", role: "Executive Member", city: "Islamabad", province: "Federal" },
  { name: "Ch. Aamir Butt", role: "Executive Member", city: "Lahore", province: "Punjab" },
  { name: "Ch. Rehman Bhatti", role: "Executive Member", city: "Okara", province: "Punjab" },
  { name: "Ch. Salman Qureshi", role: "Executive Member", city: "Sahiwal", province: "Punjab" },
];

const provinces = ["All", "Punjab", "Sindh", "KPK", "Balochistan", "AJ&K", "Federal"];

import { useState } from "react";

export function ExecutiveMembersPage() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? members : members.filter((m) => m.province === filter);

  return (
    <div>
      <PageHeader title="Executive Members" subtitle="Elected representatives of the Central Executive Committee" breadcrumb={["Home", "Leadership", "Executive Members"]} />
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "56px 24px" }}>
        {/* Filter */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center", marginBottom: 40 }}>
          {provinces.map((p) => (
            <button key={p} onClick={() => setFilter(p)} style={{
              padding: "8px 20px", borderRadius: 30, border: `2px solid ${GREEN}`, cursor: "pointer",
              backgroundColor: filter === p ? GREEN : "transparent",
              color: filter === p ? "white" : GREEN,
              fontFamily: "'Poppins', sans-serif", fontSize: 13, fontWeight: 700,
            }}>
              {p}
            </button>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }} className="exec-grid">
          {filtered.map((m) => (
            <div key={m.name} style={{ backgroundColor: "white", borderRadius: 10, padding: "22px 16px", textAlign: "center", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: `1px solid rgba(26,77,46,0.08)`, transition: "transform 0.2s" }}>
              <div style={{ width: 58, height: 58, borderRadius: "50%", backgroundColor: GREEN, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px", border: `3px solid ${GOLD}` }}>
                <span style={{ color: GOLD, fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700 }}>{m.name.split(" ")[1]?.[0]}</span>
              </div>
              <p style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 14, fontWeight: 700, marginBottom: 3, lineHeight: 1.4 }}>{m.name}</p>
              <p style={{ color: GOLD, fontSize: 11, fontWeight: 700, marginBottom: 3 }}>{m.role}</p>
              <p style={{ color: "#888", fontSize: 12 }}>{m.city}</p>
              <span style={{ display: "inline-block", backgroundColor: "#f0f7f3", color: GREEN, fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 10, marginTop: 6 }}>{m.province}</span>
            </div>
          ))}
        </div>
        <p style={{ textAlign: "center", color: "#999", fontSize: 13, marginTop: 24 }}>Showing {filtered.length} of {members.length} executive members</p>
      </section>
      <style>{`@media (max-width: 900px) { .exec-grid { grid-template-columns: repeat(3,1fr) !important; } } @media (max-width: 600px) { .exec-grid { grid-template-columns: repeat(2,1fr) !important; } }`}</style>
    </div>
  );
}
