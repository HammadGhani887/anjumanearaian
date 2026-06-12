import { useState } from "react";
import { PageHeader } from "../components/PageHeader";
import { useAdmin } from "../context/AdminContext";
import { Plus, Trash2, X, Image, Play } from "lucide-react";

const GREEN = "#1a4d2e";
const GOLD = "#c8a04a";

interface MediaItem { id: string; title: string; date: string; type: "photo" | "video"; url: string; caption: string; }

const defaultMedia: MediaItem[] = [
  { id: "1", title: "Annual Convention 2025", date: "2025-09-15", type: "photo", url: "https://images.unsplash.com/photo-1652085287594-f51d192445b4?w=600&h=400&fit=crop&auto=format", caption: "Grand Annual Convention at Expo Centre, Lahore" },
  { id: "2", title: "Scholarship Ceremony 2025", date: "2025-08-10", type: "photo", url: "https://images.unsplash.com/photo-1573939705721-9fa2cdcda901?w=600&h=400&fit=crop&auto=format", caption: "450 students receiving scholarships" },
  { id: "3", title: "Free Medical Camp Gujranwala", date: "2025-07-20", type: "photo", url: "https://images.unsplash.com/photo-1577214382660-a347368c7325?w=600&h=400&fit=crop&auto=format", caption: "Medical camp serving 2,000+ patients" },
  { id: "4", title: "Youth Wing Meeting", date: "2025-06-12", type: "photo", url: "https://images.unsplash.com/photo-1774977869375-3412bc661c1c?w=600&h=400&fit=crop&auto=format", caption: "Youth Wing leadership gathering" },
  { id: "5", title: "AGM 2025 Proceedings", date: "2025-07-15", type: "photo", url: "https://images.unsplash.com/photo-1778864874442-d5ab28793824?w=600&h=400&fit=crop&auto=format", caption: "Annual General Meeting in session" },
  { id: "6", title: "Community Mosque Visit", date: "2025-05-30", type: "photo", url: "https://images.unsplash.com/photo-1603491656337-3b491147917c?w=600&h=400&fit=crop&auto=format", caption: "Heritage tour — Badshahi Mosque Lahore" },
  { id: "7", title: "District Office Inauguration", date: "2025-04-18", type: "photo", url: "https://images.unsplash.com/photo-1608020932658-d0e19a69580b?w=600&h=400&fit=crop&auto=format", caption: "New branch office inaugurated in Dera Ghazi Khan" },
  { id: "8", title: "Welfare Distribution Drive", date: "2025-03-10", type: "photo", url: "https://images.unsplash.com/photo-1775111909728-da4fe88824f5?w=600&h=400&fit=crop&auto=format", caption: "Ration distribution for 500 families" },
];

const blank = (): Omit<MediaItem, "id"> => ({ title: "", date: new Date().toISOString().slice(0, 10), type: "photo", url: "", caption: "" });

export function MediaPage() {
  const { isAdmin } = useAdmin();
  const [items, setItems] = useState<MediaItem[]>(() => {
    try { return JSON.parse(localStorage.getItem("araian_media") || "null") ?? defaultMedia; } catch { return defaultMedia; }
  });
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(blank());
  const [err, setErr] = useState("");
  const [filterType, setFilterType] = useState<"all" | "photo" | "video">("all");

  const save = (updated: MediaItem[]) => { setItems(updated); localStorage.setItem("araian_media", JSON.stringify(updated)); };
  const submit = () => {
    if (!form.title || !form.url) { setErr("Title and URL are required."); return; }
    save([{ ...form, id: Date.now().toString() }, ...items]);
    setForm(blank()); setShowForm(false); setErr("");
  };
  const del = (id: string) => { if (confirm("Delete?")) save(items.filter((i) => i.id !== id)); };

  const visible = filterType === "all" ? items : items.filter((i) => i.type === filterType);
  const lightboxItem = items.find((i) => i.id === lightbox);

  return (
    <div>
      <PageHeader title="Media Gallery" subtitle="Photos and videos from Anjuman-e-Araian events and activities" breadcrumb={["Home", "News & Events", "Media"]} />
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "56px 24px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
          <div style={{ display: "flex", gap: 8 }}>
            {(["all", "photo", "video"] as const).map((t) => (
              <button key={t} onClick={() => setFilterType(t)} style={{ padding: "7px 20px", borderRadius: 30, border: `2px solid ${GREEN}`, cursor: "pointer", backgroundColor: filterType === t ? GREEN : "transparent", color: filterType === t ? "white" : GREEN, fontSize: 13, fontWeight: 700, textTransform: "capitalize" }}>{t === "all" ? "All" : t + "s"}</button>
            ))}
          </div>
          {isAdmin && (
            <button onClick={() => setShowForm(true)} style={{ display: "flex", alignItems: "center", gap: 8, backgroundColor: GOLD, color: "#1a1a1a", border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
              <Plus size={16} /> Add Media
            </button>
          )}
        </div>

        {/* Upload modal */}
        {showForm && (
          <div style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.5)", zIndex: 500, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
            <div style={{ backgroundColor: "white", borderRadius: 14, padding: 32, width: "100%", maxWidth: 520 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <h3 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, margin: 0 }}>Add Media</h3>
                <button onClick={() => setShowForm(false)} style={{ background: "none", border: "none", cursor: "pointer" }}><X size={22} /></button>
              </div>
              {err && <p style={{ color: "red", fontSize: 13, marginBottom: 12 }}>{err}</p>}
              {[{ key: "title", label: "Title *", type: "text" }, { key: "date", label: "Date", type: "date" }, { key: "url", label: "Image URL *", type: "url" }, { key: "caption", label: "Caption", type: "text" }].map(({ key, label, type }) => (
                <div key={key} style={{ marginBottom: 14 }}>
                  <label style={{ display: "block", color: GREEN, fontSize: 13, fontWeight: 700, marginBottom: 5 }}>{label}</label>
                  <input type={type} value={form[key as keyof typeof form]} onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                    style={{ width: "100%", padding: "10px 14px", border: `1px solid rgba(26,77,46,0.25)`, borderRadius: 7, fontSize: 14, boxSizing: "border-box" }} />
                </div>
              ))}
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", color: GREEN, fontSize: 13, fontWeight: 700, marginBottom: 5 }}>Type</label>
                <div style={{ display: "flex", gap: 12 }}>
                  {(["photo", "video"] as const).map((t) => (
                    <label key={t} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 14 }}>
                      <input type="radio" checked={form.type === t} onChange={() => setForm((f) => ({ ...f, type: t }))} />
                      {t === "photo" ? <Image size={15} /> : <Play size={15} />} {t.charAt(0).toUpperCase() + t.slice(1)}
                    </label>
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", gap: 12 }}>
                <button onClick={submit} style={{ flex: 1, backgroundColor: GREEN, color: "white", border: "none", borderRadius: 8, padding: "12px 0", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>Upload</button>
                <button onClick={() => setShowForm(false)} style={{ flex: 1, backgroundColor: "#f0f0f0", color: "#444", border: "none", borderRadius: 8, padding: "12px 0", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>Cancel</button>
              </div>
            </div>
          </div>
        )}

        {/* Lightbox */}
        {lightbox && lightboxItem && (
          <div style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.92)", zIndex: 500, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }} onClick={() => setLightbox(null)}>
            <button style={{ position: "absolute", top: 16, right: 16, background: "none", border: "none", color: "white", cursor: "pointer" }}><X size={32} /></button>
            <div onClick={(e) => e.stopPropagation()} style={{ maxWidth: 900, width: "100%" }}>
              <img src={lightboxItem.url} alt={lightboxItem.caption} style={{ width: "100%", maxHeight: "80vh", objectFit: "contain", borderRadius: 8 }} />
              <p style={{ color: "rgba(255,255,255,0.8)", textAlign: "center", marginTop: 12, fontSize: 14 }}>{lightboxItem.caption}</p>
            </div>
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }} className="media-grid">
          {visible.map((item) => (
            <div key={item.id} style={{ borderRadius: 10, overflow: "hidden", cursor: "pointer", boxShadow: "0 2px 12px rgba(0,0,0,0.08)", position: "relative" }} className="media-card" onClick={() => setLightbox(item.id)}>
              <div style={{ height: 180, overflow: "hidden", position: "relative" }}>
                <img src={item.url} alt={item.caption} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.4s ease" }} className="media-img" />
                {item.type === "video" && (
                  <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "rgba(0,0,0,0.3)" }}>
                    <Play size={36} color="white" fill="white" />
                  </div>
                )}
              </div>
              <div style={{ padding: "10px 12px", backgroundColor: "white" }}>
                <p style={{ color: GREEN, fontSize: 12, fontWeight: 600, lineHeight: 1.4 }}>{item.title}</p>
                <p style={{ color: "#aaa", fontSize: 11, marginTop: 2 }}>{new Date(item.date).toLocaleDateString()}</p>
              </div>
              {isAdmin && (
                <button onClick={(e) => { e.stopPropagation(); del(item.id); }} style={{ position: "absolute", top: 6, right: 6, backgroundColor: "rgba(0,0,0,0.5)", border: "none", borderRadius: "50%", width: 28, height: 28, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "white" }}>
                  <Trash2 size={13} />
                </button>
              )}
            </div>
          ))}
        </div>
        {visible.length === 0 && <div style={{ textAlign: "center", color: "#999", padding: "48px 0" }}>No media items found.</div>}
      </section>
      <style>{`
        .media-card:hover .media-img { transform: scale(1.06); }
        @media (max-width: 900px) { .media-grid { grid-template-columns: repeat(3,1fr) !important; } }
        @media (max-width: 600px) { .media-grid { grid-template-columns: repeat(2,1fr) !important; } }
      `}</style>
    </div>
  );
}
