import { PageHeader } from "../components/PageHeader";

const GREEN = "#1a4d2e";
const GOLD = "#c8a04a";

const advisors = [
  { name: "Justice (R) Ch. Hamid Khan", expertise: "Constitutional Law", org: "Former Judge, Supreme Court of Pakistan", city: "Islamabad" },
  { name: "Dr. Ch. Pervez Aslam", expertise: "Healthcare & Public Health", org: "Ex-DG Health, Government of Punjab", city: "Lahore" },
  { name: "Prof. Ch. Riaz Ahmad", expertise: "Education Policy", org: "Former VC, University of Agriculture Faisalabad", city: "Faisalabad" },
  { name: "Lt. Gen. (R) Ch. Tariq", expertise: "Defence & Security", org: "Retired Lieutenant General, Pakistan Army", city: "Rawalpindi" },
  { name: "Ch. Arif Habib", expertise: "Finance & Investment", org: "Chartered Accountant, Former FBR Commissioner", city: "Karachi" },
  { name: "Dr. Ch. Nadia Iqbal", expertise: "Women Empowerment", org: "Director, Punjab Women Empowerment Package", city: "Lahore" },
  { name: "Ch. Zubair Ahmad", expertise: "Agriculture & Land", org: "Ex-Chairman, Agricultural Development Bank", city: "Multan" },
  { name: "Ch. Naveed Butt", expertise: "International Relations", org: "Former Ambassador, Pakistan Foreign Service", city: "Islamabad" },
  { name: "Prof. Ch. Amjad Ali", expertise: "Islamic Jurisprudence", org: "Professor, International Islamic University", city: "Islamabad" },
  { name: "Ch. Salman Ghani", expertise: "Media & Communications", org: "Senior Journalist, Dawn Media Group", city: "Lahore" },
  { name: "Dr. Ch. Asim Raza", expertise: "Technology & Innovation", org: "CEO, Punjab Information Technology Board", city: "Lahore" },
  { name: "Ch. Shakeel Munir", expertise: "Social Welfare", org: "Former Secretary, Social Welfare Dept., Punjab", city: "Lahore" },
];

export function AdvisoryBoardPage() {
  return (
    <div>
      <PageHeader title="Advisory Board" subtitle="Distinguished experts guiding our strategic direction" breadcrumb={["Home", "Leadership", "Advisory Board"]} />
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "56px 24px" }}>
        <p style={{ color: "#666", fontSize: 15, lineHeight: 1.9, textAlign: "center", marginBottom: 48, maxWidth: 660, marginLeft: "auto", marginRight: "auto" }}>
          The Advisory Board comprises eminent personalities from diverse fields who volunteer their expertise to guide the organization's policies, programs, and strategic decisions.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} className="adv-grid">
          {advisors.map((a) => (
            <div key={a.name} style={{ backgroundColor: "white", borderRadius: 12, padding: "24px 22px", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: `1px solid rgba(26,77,46,0.08)`, display: "flex", gap: 16, alignItems: "flex-start" }}>
              <div style={{ width: 52, height: 52, borderRadius: "50%", backgroundColor: GREEN, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ color: GOLD, fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700 }}>{a.name.split(" ").slice(-2)[0]?.[0]}</span>
              </div>
              <div>
                <p style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 700, lineHeight: 1.3, marginBottom: 4 }}>{a.name}</p>
                <span style={{ display: "inline-block", backgroundColor: "#f0f7f3", color: GREEN, fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 10, marginBottom: 6 }}>{a.expertise}</span>
                <p style={{ color: "#666", fontSize: 12, lineHeight: 1.6, marginBottom: 3 }}>{a.org}</p>
                <p style={{ color: "#aaa", fontSize: 12 }}>{a.city}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <style>{`@media (max-width: 900px) { .adv-grid { grid-template-columns: 1fr 1fr !important; } } @media (max-width: 560px) { .adv-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
