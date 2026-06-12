import { useState, useEffect } from "react";
import { Link } from "react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import slide1 from "../../imports/1.jpg";
import slide2 from "../../imports/2.jpg";
import slide3 from "../../imports/3.jpg";
import announcementImg from "../../imports/announcement.jpg";
import presidentImg from "../../imports/Presedint.jpg";

const GREEN = "#1a4d2e";
const GOLD = "#c8a04a";

const previousUpdates = [
  {
    src: "https://images.unsplash.com/photo-1652085287594-f51d192445b4?w=400&h=260&fit=crop&auto=format",
    alt: "Community welfare distribution",
    caption: "Welfare Distribution — Lahore, May 2026",
  },
  {
    src: "https://images.unsplash.com/photo-1775111909728-da4fe88824f5?w=400&h=260&fit=crop&auto=format",
    alt: "Group meeting indoors",
    caption: "District Meeting — Faisalabad, April 2026",
  },
  {
    src: "https://images.unsplash.com/photo-1573939705721-9fa2cdcda901?w=400&h=260&fit=crop&auto=format",
    alt: "Community gathering",
    caption: "Eid Milan — Gujranwala, March 2026",
  },
  {
    src: "https://images.unsplash.com/photo-1774977869375-3412bc661c1c?w=400&h=260&fit=crop&auto=format",
    alt: "Youth gathering outdoor",
    caption: "Youth Wing Meeting — Sialkot, Feb 2026",
  },
];

const galleryPhotos = [
  {
    src: "https://images.unsplash.com/photo-1577214382660-a347368c7325?w=400&h=280&fit=crop&auto=format",
    alt: "Annual convention gathering",
    caption: "Annual Convention 2025",
  },
  {
    src: "https://images.unsplash.com/photo-1603491656337-3b491147917c?w=400&h=280&fit=crop&auto=format",
    alt: "Anjuman central office building",
    caption: "Central Office — Lahore",
  },
  {
    src: "https://images.unsplash.com/photo-1608020932658-d0e19a69580b?w=400&h=280&fit=crop&auto=format",
    alt: "Heritage mosque visit",
    caption: "Heritage Site Tour 2025",
  },
  {
    src: "https://images.unsplash.com/photo-1778864875245-889778df1988?w=400&h=280&fit=crop&auto=format",
    alt: "Leaders discussing outdoors",
    caption: "Leadership Walk — Islamabad",
  },
];

function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div style={{ textAlign: "center", marginBottom: 32 }}>
      {subtitle && (
        <p style={{ color: GOLD, fontFamily: "'Poppins', sans-serif", fontSize: 12, letterSpacing: "0.12em", fontWeight: 700, textTransform: "uppercase", marginBottom: 6 }}>
          {subtitle}
        </p>
      )}
      <h2 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 700, lineHeight: 1.3 }}>
        {title}
      </h2>
      <div style={{ backgroundColor: GREEN, height: 3, width: 56, margin: "12px auto 0", borderRadius: 2 }} />
    </div>
  );
}

function ReadMoreBtn({ to = "/" }: { to?: string }) {
  return (
    <Link
      to={to}
      style={{
        display: "inline-block",
        backgroundColor: GREEN,
        color: "white",
        fontFamily: "'Poppins', sans-serif",
        fontSize: 12,
        fontWeight: 700,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        padding: "7px 20px",
        borderRadius: 3,
        marginTop: 12,
        textDecoration: "none",
      }}
    >
      Read More
    </Link>
  );
}

const slides = [
  { src: slide1, alt: "Anjuman-e-Araian leadership group photo" },
  { src: slide2, alt: "Anjuman-e-Araian community event" },
  { src: slide3, alt: "Anjuman-e-Araian official gathering" },
];

export function HomePage() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ backgroundColor: "#fff" }}>

      {/* ── Hero Slider ── */}
      <section style={{ position: "relative", width: "100%", overflow: "hidden", lineHeight: 0 }}>
        {slides.map((slide, i) => (
          <img
            key={i}
            src={slide.src}
            alt={slide.alt}
            style={{
              position: i === 0 ? "relative" : "absolute",
              inset: 0,
              width: "100%",
              height: i === 0 ? "auto" : "100%",
              opacity: i === current ? 1 : 0,
              transition: "opacity 0.9s ease",
              display: "block",
            }}
          />
        ))}

        {/* Prev / Next */}
        <button
          onClick={() => setCurrent((c) => (c - 1 + slides.length) % slides.length)}
          aria-label="Previous"
          style={{
            position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)",
            zIndex: 10, background: "rgba(0,0,0,0.35)", border: "none", borderRadius: "50%",
            width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", color: "white",
          }}
        >
          <ChevronLeft size={22} />
        </button>
        <button
          onClick={() => setCurrent((c) => (c + 1) % slides.length)}
          aria-label="Next"
          style={{
            position: "absolute", right: 16, top: "50%", transform: "translateY(-50%)",
            zIndex: 10, background: "rgba(0,0,0,0.35)", border: "none", borderRadius: "50%",
            width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", color: "white",
          }}
        >
          <ChevronRight size={22} />
        </button>

        {/* Dots */}
        <div style={{ position: "absolute", bottom: 12, left: "50%", transform: "translateX(-50%)", zIndex: 10, display: "flex", gap: 8 }}>
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Slide ${i + 1}`}
              style={{
                width: i === current ? 24 : 8, height: 8, borderRadius: 4,
                border: "none", cursor: "pointer", transition: "width 0.3s ease",
                backgroundColor: i === current ? "#c8a04a" : "rgba(255,255,255,0.6)",
              }}
            />
          ))}
        </div>
      </section>

      {/* ── Recent Update + President's Message ── */}
      <section style={{ backgroundColor: "#fff", padding: "48px 0" }}>
        <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 40, alignItems: "start" }}
          className="grid-responsive-2col"
        >
          {/* Left — Recent Update */}
          <div>
            <h3 style={{ fontFamily: "'Poppins', sans-serif", fontSize: 22, fontWeight: 700, borderBottom: `2px solid ${GREEN}`, paddingBottom: 8, marginBottom: 18, color: "#222" }}>
              RECENT <span style={{ color: GREEN }}>UPDATE</span>
            </h3>
            <div style={{ marginBottom: 14 }}>
              <img
                src={announcementImg}
                alt="Recent community announcement"
                style={{ width: "100%", height: 220, objectFit: "cover", objectPosition: "top", borderRadius: 4, display: "block" }}
              />
            </div>
            <p style={{ color: GOLD, fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>
              June 10, 2026
            </p>
            <h4 style={{ color: "#1a1a1a", fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 600, lineHeight: 1.4, marginBottom: 8 }}>
              Annual General Meeting of Anjuman-e-Araian Scheduled for July 2026
            </h4>
            <p style={{ color: "#555", fontFamily: "'Poppins', sans-serif", fontSize: 13, lineHeight: 1.8, marginBottom: 4 }}>
              The Central Executive Committee of Anjuman-e-Araian has announced the date of the Annual General Meeting. All members, office bearers, and district presidents are requested to attend and participate in the proceedings. Key agenda items include budget approval, election schedules, and welfare program reviews.
            </p>
            <ReadMoreBtn to="/news" />
          </div>

          {/* Right — President's Message */}
          <div>
            <h3 style={{
              color: GREEN,
              fontFamily: "'Playfair Display', serif",
              fontSize: 22,
              fontWeight: 700,
              borderBottom: `2px solid ${GREEN}`,
              paddingBottom: 8,
              marginBottom: 18,
            }}>
              President's <span style={{ color: GREEN }}>Message</span>
            </h3>
            <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
              <img
                src={presidentImg}
                alt="President Ch. Muhammad Rafiq"
                style={{ width: 130, height: 155, objectFit: "cover", objectPosition: "top", borderRadius: 4, flexShrink: 0, border: `3px solid ${GOLD}` }}
              />
              <div>
                <p style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Ch. Muhammad Rafiq</p>
                <p style={{ color: "#888", fontFamily: "'Poppins', sans-serif", fontSize: 12, marginBottom: 10 }}>Central President, Anjuman-e-Araian Pakistan</p>
                <p style={{ color: "#555", fontFamily: "'Poppins', sans-serif", fontSize: 13, lineHeight: 1.85 }}>
                  In the name of Allah, the Most Gracious, the Most Merciful. Dear members and well-wishers of the Araian community — it is my honour to address you as your Central President.
                </p>
              </div>
            </div>
            <p style={{ color: "#555", fontFamily: "'Poppins', sans-serif", fontSize: 13, lineHeight: 1.85, marginTop: 14 }}>
              Our community has always stood tall through unity, discipline, and a spirit of service. Since 1947, Anjuman-e-Araian has served as the backbone of our social, educational, and economic development. I am proud of the sacrifices made by those who came before us and inspired by the energy and dedication of our youth today.
            </p>
            <p style={{ color: "#555", fontFamily: "'Poppins', sans-serif", fontSize: 13, lineHeight: 1.85, marginTop: 10 }}>
              In the coming year, our priorities are expanding the scholarship programme, establishing new welfare desks in every tehsil, and strengthening the women and youth wings. Together, we will continue to make our community proud.
            </p>
            <ReadMoreBtn to="/president-message" />
          </div>
        </div>
      </section>

      {/* ── Previous Updates ── */}
      <section style={{ backgroundColor: "#f8f5ef", padding: "48px 0" }}>
        <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 24px" }}>
          <SectionTitle title="Previous Updates" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }} className="grid-4col">
            {previousUpdates.map((item) => (
              <div
                key={item.caption}
                style={{ backgroundColor: "#fff", borderRadius: 6, overflow: "hidden", boxShadow: "0 2px 10px rgba(0,0,0,0.07)", cursor: "pointer" }}
                className="hover-lift"
              >
                <div style={{ overflow: "hidden", height: 160 }}>
                  <img
                    src={item.src}
                    alt={item.alt}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.4s ease" }}
                    className="img-zoom"
                  />
                </div>
                <div style={{ padding: "10px 12px" }}>
                  <p style={{ color: GREEN, fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600, lineHeight: 1.5 }}>
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 28 }}>
            <Link to="/news" style={{ display: "inline-block", border: `2px solid ${GREEN}`, color: GREEN, fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", padding: "8px 28px", borderRadius: 3, textDecoration: "none" }}>
              View All Updates
            </Link>
          </div>
        </div>
      </section>

      {/* ── Recent Meeting Section ── */}
      <section style={{ padding: "56px 0", backgroundColor: "#fff" }}>
        <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 24px" }}>
          <SectionTitle title="Recent Meeting Anjuman e Arabian" subtitle="Community Affairs" />

          <div
            style={{
              backgroundColor: "#f5ede0",
              borderRadius: 8,
              padding: "36px 40px",
              position: "relative",
              overflow: "hidden",
              border: `1px solid rgba(200,160,74,0.25)`,
            }}
          >
            {/* Watermark emblem */}
            <div style={{
              position: "absolute",
              right: 40,
              top: "50%",
              transform: "translateY(-50%)",
              width: 220,
              height: 220,
              borderRadius: "50%",
              border: `6px solid rgba(26,77,46,0.07)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              pointerEvents: "none",
            }}>
              <span style={{ color: "rgba(26,77,46,0.06)", fontFamily: "'Amiri', serif", fontSize: 110, fontWeight: 700, lineHeight: 1 }}>ع</span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 36, alignItems: "start", position: "relative", zIndex: 1 }} className="meeting-grid">
              {/* Text content */}
              <div>
                <p style={{ color: "#333", fontFamily: "'Poppins', sans-serif", fontSize: 14, lineHeight: 1.95, marginBottom: 16 }}>
                  A high-level meeting of the Central Executive Committee of Anjuman-e-Araian Pakistan was held at the Central Secretariat, Lahore. The meeting was presided over by the Central President, Ch. Muhammad Rafiq, and was attended by senior vice presidents, general secretaries, and district presidents from across Punjab, Sindh, and Khyber Pakhtunkhwa.
                </p>
                <p style={{ color: "#333", fontFamily: "'Poppins', sans-serif", fontSize: 14, lineHeight: 1.95, marginBottom: 16 }}>
                  The agenda of the meeting included a comprehensive review of welfare activities conducted in the past quarter, progress reports on the ongoing scholarship programme, expansion plans for the medical assistance scheme, and the upcoming Annual General Meeting logistics.
                </p>
                <p style={{ color: "#333", fontFamily: "'Poppins', sans-serif", fontSize: 14, lineHeight: 1.95, marginBottom: 16 }}>
                  The Central President commended the tireless efforts of district-level workers and emphasized the need to strengthen the organizational structure at the union council level. He directed all provincial coordinators to hold sub-divisional meetings before the end of the month to mobilize grassroots participation.
                </p>
                <p style={{ color: "#333", fontFamily: "'Poppins', sans-serif", fontSize: 14, lineHeight: 1.95 }}>
                  The meeting concluded with a unanimous resolution to accelerate the youth membership drive and a special vote of thanks for the outgoing Finance Secretary, Ch. Imran Butt, for his distinguished service to the organization.
                </p>
                <ReadMoreBtn to="/news" />
              </div>

              {/* Meeting image */}
              <div style={{ flexShrink: 0 }}>
                <img
                  src="https://images.unsplash.com/photo-1778864874442-d5ab28793824?w=320&h=240&fit=crop&auto=format"
                  alt="Committee meeting in session"
                  style={{ width: "100%", height: 220, objectFit: "cover", borderRadius: 6, display: "block", border: `3px solid rgba(200,160,74,0.4)` }}
                />
                <p style={{ color: "#888", fontFamily: "'Poppins', sans-serif", fontSize: 11, textAlign: "center", marginTop: 8, fontStyle: "italic" }}>
                  Central Executive Committee Meeting — Lahore, June 2026
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Events Gallery ── */}
      <section style={{ backgroundColor: "#f8f5ef", padding: "48px 0 64px" }}>
        <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 24px" }}>
          <SectionTitle title="Events Gallery" subtitle="Moments & Memories" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }} className="grid-4col">
            {galleryPhotos.map((photo, i) => (
              <div
                key={i}
                style={{ borderRadius: 6, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.09)", cursor: "pointer", position: "relative" }}
                className="hover-lift"
              >
                <div style={{ overflow: "hidden", height: 180 }}>
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.4s ease" }}
                    className="img-zoom"
                  />
                </div>
                <div style={{ padding: "10px 12px", backgroundColor: "#fff" }}>
                  <p style={{ color: GREEN, fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 600 }}>
                    {photo.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 28 }}>
            <Link to="/media" style={{ display: "inline-block", backgroundColor: GREEN, color: "white", fontFamily: "'Poppins', sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", padding: "9px 28px", borderRadius: 3, textDecoration: "none" }}>
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .grid-responsive-2col {
            grid-template-columns: 1fr !important;
          }
          .grid-4col {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .meeting-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 500px) {
          .grid-4col {
            grid-template-columns: 1fr !important;
          }
        }
        .hover-lift:hover {
          transform: translateY(-3px);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          box-shadow: 0 8px 24px rgba(0,0,0,0.13) !important;
        }
        .img-zoom:hover {
          transform: scale(1.06);
        }
      `}</style>
    </div>
  );
}
