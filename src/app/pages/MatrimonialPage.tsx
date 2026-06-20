import { useState, useEffect } from "react";
import { PageHeader } from "../components/PageHeader";
import { Heart, CheckCircle, Upload, MessageCircle, DollarSign, Star } from "lucide-react";
import { getMatrimonials, saveMatrimonials, MatrimonialProfile } from "../lib/matrimonialStore";
import { getSiteSettings } from "../lib/settingsStore";
import { MultiImageUpload } from "../components/ui/MultiImageUpload";

const GREEN = "#1a4d2e";
const GOLD = "#c8a04a";

const blank = {
  name: "", age: "", gender: "Male", city: "", education: "", profession: "",
  familyBackground: "", requirements: "", contact: "", photoUrl: "", paymentProofUrl: "",
  additionalPhotos: [] as string[], packageId: ""
};

export function MatrimonialPage() {
  const settings = getSiteSettings();
  const [form, setForm] = useState(blank);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!form.packageId && settings.matrimonialPackages && settings.matrimonialPackages.length > 0) {
      setForm(f => ({ ...f, packageId: settings.matrimonialPackages![0].id }));
    }
  }, [settings.matrimonialPackages]);

  const f = (key: string, val: string) => {
    setForm((p) => ({ ...p, [key]: val }));
    if (errors[key]) {
      setErrors((err) => ({ ...err, [key]: "" }));
    }
  };

  const handleFileUpload = (key: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setErrors((err) => ({ ...err, [key]: "File size must be less than 2MB" }));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      f(key, reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Name is required.";
    if (!form.age.trim()) errs.age = "Age is required.";
    if (!form.city.trim()) errs.city = "City is required.";
    if (!form.education.trim()) errs.education = "Education is required.";
    if (!form.profession.trim()) errs.profession = "Profession is required.";
    if (!form.contact.trim()) errs.contact = "Contact number is required.";
    if (!form.paymentProofUrl) errs.paymentProofUrl = "Payment proof/receipt is required.";

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      window.scrollTo({ top: 200, behavior: "smooth" });
      return;
    }

    const list = getMatrimonials();
    const newProfile: MatrimonialProfile = {
      id: `mat_${Date.now()}`,
      name: form.name,
      gender: form.gender,
      age: form.age,
      city: form.city,
      education: form.education,
      profession: form.profession,
      familyBackground: form.familyBackground,
      contact: form.contact,
      requirements: form.requirements,
      photoUrl: form.photoUrl,
      paymentProofUrl: form.paymentProofUrl,
      additionalPhotos: form.additionalPhotos,
      packageId: form.packageId,
      status: "pending",
      paymentStatus: "pending",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    saveMatrimonials([...list, newProfile]);
    setSubmitted(true);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "10px 14px", border: `1px solid rgba(26,77,46,0.2)`,
    borderRadius: 7, fontSize: 14, boxSizing: "border-box", fontFamily: "'Poppins', sans-serif"
  };
  const labelStyle: React.CSSProperties = { display: "block", color: GREEN, fontSize: 13, fontWeight: 700, marginBottom: 6 };

  return (
    <div>
      <PageHeader title="Matrimonial Service" subtitle="A trusted platform for Araian community members seeking a life partner" breadcrumb={["Home", "Matrimonial"]} />

      {/* Notice */}
      <div style={{ backgroundColor: "#f0f7f3", borderTop: `3px solid ${GOLD}`, padding: "24px 24px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", gap: 14, alignItems: "flex-start" }}>
          <Heart size={22} color={GOLD} style={{ flexShrink: 0, marginTop: 2 }} />
          <p style={{ color: "#444", fontSize: 14, lineHeight: 1.8, margin: 0 }}>
            This matrimonial service is provided exclusively for members of the Araian community. <strong>All submissions are strictly confidential and will only be visible to authorized administrators.</strong> We do not publish matrimonial profiles publicly without explicit written consent.
          </p>
        </div>
      </div>

      <section style={{ maxWidth: 900, margin: "0 auto", padding: "56px 24px" }}>
        {submitted ? (
          <div style={{ textAlign: "center", padding: "64px 0" }}>
            <CheckCircle size={56} color={GREEN} style={{ margin: "0 auto 16px" }} />
            <h3 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, marginBottom: 10 }}>Profile Submitted!</h3>
            <p style={{ color: "#666", fontSize: 15, lineHeight: 1.8, maxWidth: 520, margin: "0 auto" }}>
              Thank you! Your matrimonial profile and payment receipt have been securely submitted to the Anjuman Matrimonial Committee. We will verify your details and contact you shortly. May Allah bless you in your search.
            </p>
          </div>
        ) : (
          <>
            <div style={{ textAlign: "center", marginBottom: 40 }}>
              <h2 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, marginBottom: 6 }}>Register Matrimonial Profile</h2>
              <div style={{ width: 56, height: 3, backgroundColor: GOLD, borderRadius: 2, margin: "0 auto 16px" }} />
              <p style={{ color: "#666", fontSize: 14, lineHeight: 1.8 }}>
                Please fill in the details below. Select a package and follow the payment instructions to verify your profile.
              </p>
            </div>

            {/* Package Selection */}
            {settings.matrimonialPackages && settings.matrimonialPackages.length > 0 && (
              <div style={{ marginBottom: 32 }}>
                <h3 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Select Package</h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 16 }}>
                  {settings.matrimonialPackages.map(pkg => (
                    <div 
                      key={pkg.id} 
                      onClick={() => f("packageId", pkg.id)}
                      style={{ 
                        border: `2px solid ${form.packageId === pkg.id ? GOLD : "#eee"}`, 
                        borderRadius: 12, padding: 20, cursor: "pointer", 
                        backgroundColor: form.packageId === pkg.id ? "#fff9ef" : "white",
                        position: "relative", transition: "all 0.2s"
                      }}
                    >
                      {pkg.isFeatured && (
                        <span style={{ position: "absolute", top: -10, right: 16, backgroundColor: GOLD, color: "white", fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 20, display: "flex", alignItems: "center", gap: 4 }}>
                          <Star size={12} fill="white" /> Featured
                        </span>
                      )}
                      <h4 style={{ margin: "0 0 8px 0", color: GREEN, fontSize: 16, fontWeight: 700 }}>{pkg.name}</h4>
                      <div style={{ color: GOLD, fontSize: 20, fontWeight: 700, fontFamily: "'Playfair Display', serif", marginBottom: 12 }}>{pkg.fee}</div>
                      {pkg.description && <p style={{ color: "#666", fontSize: 13, margin: 0, lineHeight: 1.5 }}>{pkg.description}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Payment info block */}
            <div style={{ backgroundColor: "#fff9ef", border: `1px solid rgba(200,160,74,0.3)`, borderRadius: 12, padding: "24px 28px", marginBottom: 32 }}>
              <h4 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, margin: "0 0 10px 0", display: "flex", alignItems: "center", gap: 8 }}>
                <DollarSign size={20} color={GOLD} /> Fee Payment Instructions
              </h4>
              <p style={{ color: "#555", fontSize: 13, lineHeight: 1.7, margin: "0 0 16px 0" }}>
                Please transfer the fee for your selected package to any of the accounts below. Take a screenshot or photo of the receipt to upload in this form.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, fontSize: 13 }} className="payment-cols">
                {settings.paymentMethods && settings.paymentMethods.length > 0 ? (
                  settings.paymentMethods.map(pm => (
                    <div key={pm.id} style={{ backgroundColor: "white", padding: 16, borderRadius: 8, border: "1px solid #eee", boxShadow: "0 2px 4px rgba(0,0,0,0.02)" }}>
                      <strong style={{ color: GREEN, display: "block", marginBottom: 4 }}>{pm.bankName}</strong>
                      <span style={{ color: "#666", display: "block", marginBottom: 2 }}>Title: {pm.accountTitle}</span>
                      <strong style={{ color: "#333", fontSize: 14 }}>{pm.accountNo}</strong>
                    </div>
                  ))
                ) : (
                  <div style={{ backgroundColor: "white", padding: 12, borderRadius: 6, border: "1px solid #eee" }}>
                    No payment methods configured yet.
                  </div>
                )}
              </div>
            </div>

            <form onSubmit={handleSubmit} style={{ backgroundColor: "white", borderRadius: 14, padding: "36px 32px", boxShadow: "0 4px 24px rgba(0,0,0,0.07)", border: `1px solid rgba(26,77,46,0.08)` }}>
              <h3 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, marginBottom: 20, paddingBottom: 10, borderBottom: `2px solid #f0f0f0` }}>Candidate Information</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }} className="form-2col">
                <div>
                  <label style={labelStyle}>Full Name *</label>
                  <input style={inputStyle} value={form.name} onChange={(e) => f("name", e.target.value)} placeholder="Candidate's Name" />
                  {errors.name && <span style={{ color: "#dc2626", fontSize: 12 }}>{errors.name}</span>}
                </div>
                <div>
                  <label style={labelStyle}>Age *</label>
                  <input type="number" min={18} max={70} style={inputStyle} value={form.age} onChange={(e) => f("age", e.target.value)} placeholder="e.g. 26" />
                  {errors.age && <span style={{ color: "#dc2626", fontSize: 12 }}>{errors.age}</span>}
                </div>
                <div>
                  <label style={labelStyle}>Gender *</label>
                  <select style={inputStyle} value={form.gender} onChange={(e) => f("gender", e.target.value)}>
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>City / Location *</label>
                  <input style={inputStyle} value={form.city} onChange={(e) => f("city", e.target.value)} placeholder="e.g. Faisalabad" />
                  {errors.city && <span style={{ color: "#dc2626", fontSize: 12 }}>{errors.city}</span>}
                </div>
                <div>
                  <label style={labelStyle}>Education *</label>
                  <input style={inputStyle} value={form.education} onChange={(e) => f("education", e.target.value)} placeholder="e.g. BS Software Engineering" />
                  {errors.education && <span style={{ color: "#dc2626", fontSize: 12 }}>{errors.education}</span>}
                </div>
                <div>
                  <label style={labelStyle}>Profession *</label>
                  <input style={inputStyle} value={form.profession} onChange={(e) => f("profession", e.target.value)} placeholder="e.g. Software Engineer, Doctor" />
                  {errors.profession && <span style={{ color: "#dc2626", fontSize: 12 }}>{errors.profession}</span>}
                </div>
                <div style={{ gridColumn: "span 2" }}>
                  <label style={labelStyle}>Contact / WhatsApp Number *</label>
                  <input style={inputStyle} value={form.contact} onChange={(e) => f("contact", e.target.value)} placeholder="e.g. +92 300 123 4567" />
                  {errors.contact && <span style={{ color: "#dc2626", fontSize: 12 }}>{errors.contact}</span>}
                </div>
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Family Background and Details</label>
                <textarea rows={3} style={{ ...inputStyle, resize: "vertical" }} value={form.familyBackground} onChange={(e) => f("familyBackground", e.target.value)} placeholder="Describe family roots, siblings, father's occupation, etc." />
              </div>

              <div style={{ marginBottom: 24 }}>
                <label style={labelStyle}>Partner Requirements / Proposal Details</label>
                <textarea rows={3} style={{ ...inputStyle, resize: "vertical" }} value={form.requirements} onChange={(e) => f("requirements", e.target.value)} placeholder="Age, education, city preferences, etc." />
              </div>

              {/* Upload Files */}
              <h3 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, marginBottom: 20, paddingBottom: 10, borderBottom: `2px solid #f0f0f0` }}>Document and Payment Upload</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }} className="form-2col">
                <div>
                  <label style={labelStyle}>Candidate Photo (Optional)</label>
                  <label style={{ display: "block", border: `2px dashed ${form.photoUrl ? GOLD : "rgba(26,77,46,0.2)"}`, borderRadius: 10, padding: "16px 12px", textAlign: "center", cursor: "pointer", backgroundColor: form.photoUrl ? "#fff9ef" : "#fafaf8" }}>
                    {form.photoUrl ? (
                      <img src={form.photoUrl} alt="candidate preview" style={{ width: "100%", height: 90, objectFit: "contain", borderRadius: 6 }} />
                    ) : (
                      <div>
                        <Upload size={22} color="#9ca3af" style={{ margin: "0 auto 6px" }} />
                        <p style={{ color: "#9ca3af", fontSize: 12, margin: 0 }}>Click to upload Photo</p>
                      </div>
                    )}
                    <input type="file" accept="image/*" style={{ display: "none" }} onChange={handleFileUpload("photoUrl")} />
                  </label>
                </div>

                <div>
                  <label style={labelStyle}>Payment Proof Receipt *</label>
                  <label style={{ display: "block", border: `2px dashed ${form.paymentProofUrl ? GOLD : "rgba(26,77,46,0.2)"}`, borderRadius: 10, padding: "16px 12px", textAlign: "center", cursor: "pointer", backgroundColor: form.paymentProofUrl ? "#fff9ef" : "#fafaf8" }}>
                    {form.paymentProofUrl ? (
                      <img src={form.paymentProofUrl} alt="payment proof preview" style={{ width: "100%", height: 90, objectFit: "contain", borderRadius: 6 }} />
                    ) : (
                      <div>
                        <Upload size={22} color="#9ca3af" style={{ margin: "0 auto 6px" }} />
                        <p style={{ color: "#9ca3af", fontSize: 12, margin: 0 }}>Upload Payment Receipt</p>
                      </div>
                    )}
                    <input type="file" accept="image/*" style={{ display: "none" }} onChange={handleFileUpload("paymentProofUrl")} />
                  </label>
                  {errors.paymentProofUrl && <span style={{ color: "#dc2626", fontSize: 12 }}>{errors.paymentProofUrl}</span>}
                </div>
              </div>

              <div style={{ marginBottom: 24 }}>
                <MultiImageUpload
                  label="Additional Candidate Photos (Optional)"
                  images={form.additionalPhotos}
                  onChange={(imgs) => f("additionalPhotos", imgs as any)}
                />
              </div>

              {/* Live Preview Card */}
              <div style={{ backgroundColor: "#f8f5ef", border: "1px solid rgba(26,77,46,0.1)", borderRadius: 12, padding: 24, marginBottom: 32 }}>
                <h4 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, margin: "0 0 12px 0" }}>Live Card Preview</h4>
                <div style={{ backgroundColor: "white", borderRadius: 8, padding: 18, border: `1px solid ${GOLD}`, boxShadow: "0 2px 10px rgba(0,0,0,0.05)", display: "flex", gap: 16, flexWrap: "wrap" }}>
                  <div style={{ width: 80, height: 80, borderRadius: "50%", backgroundColor: "#f0f7f3", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: 0 }}>
                    {form.photoUrl ? (
                      <img src={form.photoUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    ) : (
                      <Heart size={24} color={GREEN} />
                    )}
                  </div>
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <h5 style={{ color: GREEN, fontSize: 16, fontWeight: 700, margin: "0 0 4px 0" }}>{form.name || "Candidate Name"}</h5>
                    <p style={{ color: "#777", fontSize: 12, margin: "0 0 8px 0" }}>{form.gender} | {form.age || "—"} Years | {form.city || "—"}</p>
                    <p style={{ fontSize: 13, color: "#444", margin: "0 0 4px 0" }}><strong>Education:</strong> {form.education || "—"}</p>
                    <p style={{ fontSize: 13, color: "#444", margin: "0 0 8px 0" }}><strong>Profession:</strong> {form.profession || "—"}</p>
                    {form.requirements && <p style={{ fontSize: 12, color: "#666", margin: 0, fontStyle: "italic" }}>Requirements: {form.requirements}</p>}
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <button type="submit" style={{ backgroundColor: GREEN, color: "white", border: "none", borderRadius: 8, padding: "12px 36px", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
                  Submit Matrimonial Profile
                </button>
              </div>
            </form>
          </>
        )}
      </section>

      <style>{`
        @media (max-width: 640px) {
          .form-2col, .payment-cols {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
