import { PageHeader } from "../components/PageHeader";
import { FileText, Download, BookOpen, Shield, Scale } from "lucide-react";

const GREEN = "#1a4d2e";
const GOLD = "#c8a04a";

const chapters = [
  { num: "I", title: "Name, Address & Objectives", desc: "Defines the official name, registered address, and founding objectives of the organization." },
  { num: "II", title: "Membership", desc: "Eligibility, categories of membership, registration process, fees, and rights of members." },
  { num: "III", title: "Central Executive Committee", desc: "Composition, powers, duties, election procedure, and term of the Central Executive Committee." },
  { num: "IV", title: "Office Bearers", desc: "Roles and responsibilities of the President, Vice Presidents, General Secretary, and Finance Secretary." },
  { num: "V", title: "District & Local Bodies", desc: "Formation, powers, and accountability of district, tehsil, and union council level bodies." },
  { num: "VI", title: "Women & Youth Wings", desc: "Structure and mandate of the Women's Wing and Youth Wing of the organization." },
  { num: "VII", title: "Finance & Accounts", desc: "Management of funds, audit requirements, financial year, and reporting obligations." },
  { num: "VIII", title: "Elections", desc: "Procedure for free, fair and transparent elections at all levels of the organization." },
  { num: "IX", title: "Amendments", desc: "Procedure for amending the constitution, requiring a two-thirds majority in General Assembly." },
  { num: "X", title: "Dissolution", desc: "Conditions under which the organization may be dissolved and disposal of assets." },
];

export function ConstitutionPage() {
  return (
    <div>
      <PageHeader title="Constitution & Memorandum" subtitle="The foundational document governing Anjuman-e-Araian Pakistan" breadcrumb={["Home", "About", "Constitution"]} />

      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "56px 24px" }}>
        {/* Download cards */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24, marginBottom: 56 }} className="doc-grid">
          {[
            { icon: FileText, title: "Constitution of Anjuman-e-Araian", desc: "Complete constitution including all amendments up to 2024.", lang: "English & Urdu", size: "2.4 MB" },
            { icon: BookOpen, title: "Memorandum of Association", desc: "Official memorandum filed with the Registrar of Societies, Punjab.", lang: "English", size: "1.1 MB" },
            { icon: Shield, title: "Rules & Regulations", desc: "Supplementary rules governing day-to-day operations and conduct.", lang: "Urdu", size: "0.9 MB" },
          ].map(({ icon: Icon, title, desc, lang, size }) => (
            <div key={title} style={{ backgroundColor: "#f8f5ef", borderRadius: 12, padding: 28, border: `1px solid rgba(200,160,74,0.25)`, textAlign: "center" }}>
              <div style={{ backgroundColor: GREEN, width: 60, height: 60, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                <Icon size={26} color={GOLD} />
              </div>
              <h3 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, marginBottom: 10, lineHeight: 1.4 }}>{title}</h3>
              <p style={{ color: "#666", fontSize: 13, lineHeight: 1.7, marginBottom: 12 }}>{desc}</p>
              <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 18, fontSize: 12, color: "#888" }}>
                <span>📄 {lang}</span>
                <span>📦 {size}</span>
              </div>
              <button
                style={{ display: "flex", alignItems: "center", gap: 8, backgroundColor: GREEN, color: "white", border: "none", borderRadius: 6, padding: "10px 20px", fontSize: 13, fontWeight: 700, cursor: "pointer", margin: "0 auto", letterSpacing: "0.05em" }}
                onClick={() => alert("PDF download would be available here. Please upload the PDF file to enable downloads.")}
              >
                <Download size={15} /> Download PDF
              </button>
            </div>
          ))}
        </div>

        {/* Chapter overview */}
        <div style={{ marginBottom: 48 }}>
          <h2 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, marginBottom: 8 }}>Chapter Overview</h2>
          <div style={{ width: 56, height: 3, backgroundColor: GOLD, borderRadius: 2, marginBottom: 32 }} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }} className="chapters-grid">
            {chapters.map((ch) => (
              <div key={ch.num} style={{ display: "flex", gap: 16, padding: "16px 20px", backgroundColor: "white", borderRadius: 8, border: `1px solid rgba(26,77,46,0.08)`, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
                <div style={{ minWidth: 44, height: 44, borderRadius: "50%", backgroundColor: GREEN, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ color: GOLD, fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700 }}>{ch.num}</span>
                </div>
                <div>
                  <p style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 600, marginBottom: 4 }}>{ch.title}</p>
                  <p style={{ color: "#666", fontSize: 13, lineHeight: 1.7 }}>{ch.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Viewer placeholder */}
        <div style={{ backgroundColor: "#f0f4f1", borderRadius: 12, padding: "40px 24px", textAlign: "center", border: `2px dashed rgba(26,77,46,0.2)` }}>
          <Scale size={40} color={GREEN} style={{ margin: "0 auto 16px" }} />
          <h3 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, marginBottom: 10 }}>Online PDF Viewer</h3>
          <p style={{ color: "#666", fontSize: 14, lineHeight: 1.8, maxWidth: 480, margin: "0 auto 20px" }}>
            The interactive PDF viewer will display the full constitution here once the document is uploaded by the administrator. Members can read and navigate the document online without downloading.
          </p>
          <button
            style={{ backgroundColor: GREEN, color: "white", border: "none", borderRadius: 6, padding: "10px 28px", fontSize: 14, fontWeight: 700, cursor: "pointer" }}
            onClick={() => alert("Admin can upload the PDF from the Admin panel.")}
          >
            View Full Document
          </button>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) { .doc-grid { grid-template-columns: 1fr !important; } .chapters-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
}
