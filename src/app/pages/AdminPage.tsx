import { useState, useRef, useMemo, useEffect } from "react";
import { useNavigate, Link } from "react-router";
import { useAdmin } from "../context/AdminContext";
import { Shield, Eye, EyeOff, LogOut, Newspaper, CalendarDays, CheckCircle, XCircle, Clock, Edit2, Trash2, Plus, X, ArrowRight, Users, UserCheck, UserX, AlertCircle, Briefcase, DollarSign, MessageCircle, Heart, Globe, Settings, Image as ImageIcon, Crown, Star, Upload, ChevronLeft, ChevronRight, Phone, Mail, PieChart, BarChart3, Settings2 } from "lucide-react";
import { getNews, saveNews, getEvents, saveEvents, NewsItem, EventItem, statusColors, ContentStatus, paginateData } from "../lib/contentStore";
import { getMembers, saveMembers, generateMemberNo, statusColors as mStatusColors, Member, MemberStatus, MemberVisibility } from "../lib/memberStore";
import { getBusinesses, saveBusinesses, businessStatusColors, paymentStatusColors, Business, BusinessStatus, PaymentStatus, sponsorshipPackages } from "../lib/businessStore";
import { getMatrimonials, saveMatrimonials, matrimonialStatusColors, MatrimonialProfile, MatrimonialStatus, MatrimonialPaymentStatus } from "../lib/matrimonialStore";
import { RichTextEditor } from "../components/ui/RichTextEditor";
import { MultiImageUpload } from "../components/ui/MultiImageUpload";
import { ImageModal } from "../components/ui/ImageModal";
import { getLeadershipProfiles, saveLeadershipProfiles, getPresidentMessage, savePresidentMessage, getSecretaryMessage, saveSecretaryMessage, LeadershipProfile } from "../lib/leadershipStore";
import { getMediaGallery, saveMediaGallery, MediaItem } from "../lib/mediaStore";
import { getOverseasChapters, saveOverseasChapters, OverseasChapter } from "../lib/overseasStore";
import { getSiteSettings, saveSiteSettings, SiteSettings, PaymentMethod, MembershipTier } from "../lib/settingsStore";
import { getMessages, saveMessages, MessageRequest } from "../lib/messageStore";
import { getRevenueRecords, saveRevenueRecords, getProfitSharing, saveProfitSharing, RevenueRecord, ProfitSharingConfig, logRevenueRecord } from "../lib/revenueStore";

const GREEN = "#1a4d2e";
const GOLD = "#c8a04a";

function StatusBadge({ status }: { status: ContentStatus }) {
  const s = statusColors[status];
  return (
    <span style={{ backgroundColor: s.bg, color: s.text, fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20, display: "inline-flex", alignItems: "center", gap: 4, whiteSpace: "nowrap" }}>
      {status === "published" && <CheckCircle size={10} />}
      {status === "draft" && <Clock size={10} />}
      {status === "rejected" && <XCircle size={10} />}
      {s.label}
    </span>
  );
}

function actionBtn(color: string, subtle = false): React.CSSProperties {
  return { display: "inline-flex", alignItems: "center", gap: 4, backgroundColor: subtle ? "#f5f5f5" : `${color}15`, color: subtle ? "#555" : color, border: `1px solid ${subtle ? "#e5e5e5" : `${color}40`}`, borderRadius: 6, padding: "4px 10px", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "'Lato', sans-serif" };
}

// ── News mini-form ──────────────────────────────────────────────────────────
const blankNews = (): Omit<NewsItem, "id" | "createdAt" | "updatedAt"> => ({
  title: "", date: new Date().toISOString().slice(0, 10), category: "Announcement", body: "", status: "draft",
  images: [] as string[]
});

// ── Events mini-form ────────────────────────────────────────────────────────
const blankEvent = (): Omit<EventItem, "id" | "createdAt" | "updatedAt"> => ({
  title: "", date: "", time: "", location: "", category: "Meeting", desc: "", status: "draft",
  images: [] as string[]
});

// ── Login screen ─────────────────────────────────────────────────────────────
function LoginScreen() {
  const { login } = useAdmin();
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(password)) { setError(""); navigate("/admin"); }
    else setError("Incorrect password. Please try again.");
  };

  return (
    <div style={{ minHeight: "70vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, backgroundColor: "#f8f5ef" }}>
      <div style={{ backgroundColor: "white", borderRadius: 16, padding: "48px 40px", width: "100%", maxWidth: 440, boxShadow: "0 8px 40px rgba(0,0,0,0.1)" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 72, height: 72, borderRadius: "50%", backgroundColor: GREEN, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
            <Shield size={32} color={GOLD} />
          </div>
          <h2 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, marginBottom: 6 }}>Admin Login</h2>
          <p style={{ color: "#888", fontSize: 14 }}>Anjuman-e-Araian Content Management</p>
        </div>
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: "block", color: GREEN, fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Admin Password</label>
            <div style={{ position: "relative" }}>
              <input type={show ? "text" : "password"} value={password} onChange={(e) => { setPassword(e.target.value); setError(""); }} required placeholder="Enter admin password"
                style={{ width: "100%", padding: "12px 44px 12px 14px", border: `1px solid ${error ? "#dc2626" : "rgba(26,77,46,0.2)"}`, borderRadius: 8, fontSize: 14, boxSizing: "border-box", fontFamily: "'Lato', sans-serif" }} />
              <button type="button" onClick={() => setShow(!show)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#aaa" }}>
                {show ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {error && <p style={{ color: "#dc2626", fontSize: 12, marginTop: 6 }}>{error}</p>}
          </div>
          <button type="submit" style={{ width: "100%", backgroundColor: GREEN, color: "white", border: "none", borderRadius: 8, padding: "13px 0", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "'Lato', sans-serif", letterSpacing: "0.06em" }}>
            Login
          </button>
        </form>
        <p style={{ color: "#bbb", fontSize: 12, textAlign: "center", marginTop: 20 }}>Admin access is restricted to authorized personnel only.</p>
        <p style={{ color: "#bbb", fontSize: 11, textAlign: "center", marginTop: 8 }}>
          Hints: Admin: <strong>araian2026</strong> | Content: <strong>content2026</strong> | Welfare: <strong>welfare2026</strong>
        </p>
      </div>
    </div>
  );
}

// ── Dashboard ─────────────────────────────────────────────────────────────────
function Dashboard() {
  const [zoomImage, setZoomImage] = useState<string | null>(null);
  const { logout, role } = useAdmin();
  const navigate = useNavigate();
  const getInitialTab = () => {
    if (role === "welfare_manager") return "members";
    return "news";
  };
  const [tab, setTab] = useState<"news" | "events" | "members" | "businesses" | "matrimonial" | "leadership" | "media" | "overseas" | "settings" | "messages" | "analytics">(getInitialTab);

  // Messages state
  const [messages, setMessages] = useState<MessageRequest[]>(getMessages);
  const [messageFilter, setMessageFilter] = useState<"all" | "contact" | "forgot_password">("all");
  const [messageStatusFilter, setMessageStatusFilter] = useState<"all" | "unread" | "resolved">("unread");
  const [messagesPage, setMessagesPage] = useState(1);
  const persistMessages = (u: MessageRequest[]) => { setMessages(u); saveMessages(u); };
  const resolveMessage = (id: string) => persistMessages(messages.map((m) => m.id === id ? { ...m, status: "resolved", updatedAt: new Date().toISOString() } : m));
  const unresolveMessage = (id: string) => persistMessages(messages.map((m) => m.id === id ? { ...m, status: "unread", updatedAt: new Date().toISOString() } : m));

  // News state
  const [news, setNews] = useState<NewsItem[]>(getNews);
  const [showNewsForm, setShowNewsForm] = useState(false);
  const [editingNews, setEditingNews] = useState<NewsItem | null>(null);
  const [newsForm, setNewsForm] = useState(blankNews());
  const [newsErr, setNewsErr] = useState("");

  // Events state
  const [events, setEvents] = useState<EventItem[]>(getEvents);
  const [showEventForm, setShowEventForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState<EventItem | null>(null);
  const [eventForm, setEventForm] = useState(blankEvent());
  const [eventErr, setEventErr] = useState("");

  // News helpers
  const persistNews = (u: NewsItem[]) => { setNews(u); saveNews(u); };
  const openAddNews = () => { setEditingNews(null); setNewsForm(blankNews()); setNewsErr(""); setShowNewsForm(true); };
  const openEditNews = (item: NewsItem) => { setEditingNews(item); setNewsForm({ title: item.title, date: item.date, category: item.category, body: item.body, status: item.status, images: item.images || [] }); setNewsErr(""); setShowNewsForm(true); };
  const submitNews = () => {
    if (!newsForm.title || !newsForm.body) { setNewsErr("Title and content are required."); return; }
    const t = new Date().toISOString();
    if (editingNews) persistNews(news.map((n) => n.id === editingNews.id ? { ...n, ...newsForm, updatedAt: t } : n));
    else persistNews([{ ...newsForm, id: Date.now().toString(), createdAt: t, updatedAt: t }, ...news]);
    setShowNewsForm(false); setEditingNews(null); setNewsErr("");
  };
  const setNewsStatus = (id: string, status: ContentStatus) =>
    persistNews(news.map((n) => n.id === id ? { ...n, status, updatedAt: new Date().toISOString() } : n));
  const delNews = (id: string) => { if (confirm("Delete permanently?")) persistNews(news.filter((n) => n.id !== id)); };

  // Events helpers
  const persistEvents = (u: EventItem[]) => { setEvents(u); saveEvents(u); };
  const openAddEvent = () => { setEditingEvent(null); setEventForm(blankEvent()); setEventErr(""); setShowEventForm(true); };
  const openEditEvent = (item: EventItem) => { setEditingEvent(item); setEventForm({ title: item.title, date: item.date, time: item.time, location: item.location, category: item.category, desc: item.desc, status: item.status, images: item.images || [] }); setEventErr(""); setShowEventForm(true); };
  const submitEvent = () => {
    if (!eventForm.title || !eventForm.date || !eventForm.location) { setEventErr("Title, Date and Location are required."); return; }
    const t = new Date().toISOString();
    if (editingEvent) persistEvents(events.map((e) => e.id === editingEvent.id ? { ...e, ...eventForm, updatedAt: t } : e));
    else persistEvents([{ ...eventForm, id: Date.now().toString(), createdAt: t, updatedAt: t }, ...events]);
    setShowEventForm(false); setEditingEvent(null); setEventErr("");
  };
  const setEventStatus = (id: string, status: ContentStatus) =>
    persistEvents(events.map((e) => e.id === id ? { ...e, status, updatedAt: new Date().toISOString() } : e));
  const delEvent = (id: string) => { if (confirm("Delete permanently?")) persistEvents(events.filter((e) => e.id !== id)); };

  // Members state
  const [members, setMembers] = useState<Member[]>(getMembers);
  const [memberStatusFilter, setMemberStatusFilter] = useState<"all" | MemberStatus>("pending");
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [viewingMember, setViewingMember] = useState<Member | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [adminNote, setAdminNote] = useState("");

  const persistMembers = (u: Member[]) => { setMembers(u); saveMembers(u); };

  const approveMember = (id: string) => {
    const now = new Date().toISOString();
    const memberNo = generateMemberNo();
    persistMembers(members.map((m) => m.id === id ? { ...m, status: "approved", memberNo, approvedAt: now, updatedAt: now, rejectionReason: "" } : m));
    
    const m = members.find((x) => x.id === id);
    if (m) {
      const settings = getSiteSettings();
      const tier = settings.membershipTiers?.find((t) => t.type === m.membershipType);
      if (tier) {
        logRevenueRecord({ customerName: m.fullName, itemType: "membership", itemName: tier.name, feeString: tier.fee });
      }
    }
  };

  const rejectMember = (id: string) => {
    const now = new Date().toISOString();
    persistMembers(members.map((m) => m.id === id ? { ...m, status: "rejected", rejectionReason: rejectReason, updatedAt: now } : m));
    setRejectReason(""); setSelectedMember(null);
  };

  const setMemberStatus = (id: string, status: MemberStatus) =>
    persistMembers(members.map((m) => m.id === id ? { ...m, status, updatedAt: new Date().toISOString() } : m));

  const setMemberVisibility = (id: string, visibility: MemberVisibility) =>
    persistMembers(members.map((m) => m.id === id ? { ...m, visibility, updatedAt: new Date().toISOString() } : m));

  const toggleFeatureMember = (id: string) =>
    persistMembers(members.map((m) => m.id === id ? { ...m, isFeatured: !m.isFeatured, updatedAt: new Date().toISOString() } : m));

  const toggleFeaturePortalMember = (id: string) =>
    persistMembers(members.map((m) => m.id === id ? { ...m, isFeaturedPortal: !m.isFeaturedPortal, updatedAt: new Date().toISOString() } : m));

  const saveAdminNote = (id: string) => {
    persistMembers(members.map((m) => m.id === id ? { ...m, adminNote, updatedAt: new Date().toISOString() } : m));
    setAdminNote(""); setSelectedMember(null);
  };

  const delMember = (id: string) => { if (confirm("Permanently delete this member?")) persistMembers(members.filter((m) => m.id !== id)); };

  // Businesses state
  const [businesses, setBusinesses] = useState<Business[]>(getBusinesses);
  const [businessStatusFilter, setBusinessStatusFilter] = useState<"all" | BusinessStatus>("pending");
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);
  const [viewingBusiness, setViewingBusiness] = useState<Business | null>(null);
  const [businessRejectReason, setBusinessRejectReason] = useState("");

  const persistBusinesses = (u: Business[]) => { setBusinesses(u); saveBusinesses(u); };

  const approveBusiness = (id: string) => {
    const now = new Date().toISOString();
    persistBusinesses(businesses.map((b) => b.id === id ? { ...b, status: "approved", paymentStatus: "verified", updatedAt: now } : b));
    
    const b = businesses.find((x) => x.id === id);
    if (b) {
      const pkg = sponsorshipPackages[b.sponsorshipPackage];
      if (pkg) {
        logRevenueRecord({ customerName: b.businessName, itemType: "business_sponsorship", itemName: pkg.name, feeString: pkg.price });
      }
    }
  };

  const rejectBusiness = (id: string) => {
    const now = new Date().toISOString();
    persistBusinesses(businesses.map((b) => b.id === id ? { ...b, status: "rejected", adminNote: businessRejectReason, updatedAt: now } : b));
    setBusinessRejectReason(""); setSelectedBusiness(null);
  };

  const setBusinessPaymentStatus = (id: string, paymentStatus: PaymentStatus) => {
    const now = new Date().toISOString();
    persistBusinesses(businesses.map((b) => b.id === id ? { ...b, paymentStatus, updatedAt: now } : b));
  };

  const delBusiness = (id: string) => { if (confirm("Permanently delete this business?")) persistBusinesses(businesses.filter((b) => b.id !== id)); };

  // Matrimonial state
  const [matrimonials, setMatrimonials] = useState<MatrimonialProfile[]>(getMatrimonials);
  const [matrimonialStatusFilter, setMatrimonialStatusFilter] = useState<"all" | MatrimonialStatus>("pending");
  const [selectedMatrimonial, setSelectedMatrimonial] = useState<MatrimonialProfile | null>(null);
  const [viewingMatrimonial, setViewingMatrimonial] = useState<MatrimonialProfile | null>(null);
  const [matrimonialRejectReason, setMatrimonialRejectReason] = useState("");

  const persistMatrimonials = (u: MatrimonialProfile[]) => { setMatrimonials(u); saveMatrimonials(u); };

  const approveMatrimonial = (id: string) => {
    const now = new Date().toISOString();
    const m = matrimonials.find((x) => x.id === id);
    let isFeatured = m?.isFeatured || false;
    let packageName = "Profile Registration";
    let packageFee = "Rs. 1000 once";

    if (m && m.packageId) {
      const settings = getSiteSettings();
      const pkg = settings.matrimonialPackages?.find(p => p.id === m.packageId);
      if (pkg) {
        isFeatured = pkg.isFeatured;
        packageName = pkg.name;
        packageFee = pkg.fee;
      }
    }

    persistMatrimonials(matrimonials.map((mat) => mat.id === id ? { ...mat, status: "approved", paymentStatus: "verified", isFeatured, showOnPortal: true, updatedAt: now } : mat));
    
    if (m) {
      logRevenueRecord({ customerName: m.name, itemType: "matrimonial_featured", itemName: packageName, feeString: packageFee });
    }
  };

  const rejectMatrimonial = (id: string) => {
    const now = new Date().toISOString();
    persistMatrimonials(matrimonials.map((m) => m.id === id ? { ...m, status: "rejected", adminNote: matrimonialRejectReason, updatedAt: now } : m));
    setMatrimonialRejectReason(""); setSelectedMatrimonial(null);
  };

  const setMatrimonialPaymentStatus = (id: string, paymentStatus: MatrimonialPaymentStatus) => {
    const now = new Date().toISOString();
    persistMatrimonials(matrimonials.map((m) => m.id === id ? { ...m, paymentStatus, updatedAt: now } : m));
  };

  const toggleMatrimonialPortalShow = (id: string) => {
    const now = new Date().toISOString();
    persistMatrimonials(matrimonials.map((m) => m.id === id ? { ...m, showOnPortal: !m.showOnPortal, updatedAt: now } : m));
  };

  const toggleMatrimonialFeature = (id: string) => {
    const now = new Date().toISOString();
    persistMatrimonials(matrimonials.map((m) => m.id === id ? { ...m, isFeatured: !m.isFeatured, updatedAt: now } : m));
  };

  const delMatrimonial = (id: string) => { if (confirm("Permanently delete this matrimonial profile?")) persistMatrimonials(matrimonials.filter((m) => m.id !== id)); };

  // Pagination configuration
  const adminLimit = 10;
  const [newsPage, setNewsPage] = useState(1);
  const [eventsPage, setEventsPage] = useState(1);
  const [membersPage, setMembersPage] = useState(1);
  const [businessesPage, setBusinessesPage] = useState(1);
  const [matrimonialsPage, setMatrimonialsPage] = useState(1);

  // Reset pagination when active filter categories change
  useEffect(() => { setNewsPage(1); }, [news.length]);
  useEffect(() => { setEventsPage(1); }, [events.length]);
  useEffect(() => { setMembersPage(1); }, [memberStatusFilter]);
  useEffect(() => { setBusinessesPage(1); }, [businessStatusFilter]);
  useEffect(() => { setMatrimonialsPage(1); }, [matrimonialStatusFilter]);
  useEffect(() => { setMessagesPage(1); }, [messageFilter, messageStatusFilter]);

  // Memoized collections
  const sortedNews = useMemo(() => {
    return [...news].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [news]);
  const paginatedNews = useMemo(() => {
    return paginateData(sortedNews, newsPage, adminLimit);
  }, [sortedNews, newsPage]);

  const sortedEvents = useMemo(() => {
    return [...events].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [events]);
  const paginatedEvents = useMemo(() => {
    return paginateData(sortedEvents, eventsPage, adminLimit);
  }, [sortedEvents, eventsPage]);

  const filteredMembers = useMemo(() => {
    return members
      .filter((m) => memberStatusFilter === "all" || m.status === memberStatusFilter)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [members, memberStatusFilter]);
  const paginatedMembers = useMemo(() => {
    return paginateData(filteredMembers, membersPage, adminLimit);
  }, [filteredMembers, membersPage]);

  const filteredBusinesses = useMemo(() => {
    return businesses
      .filter((b) => businessStatusFilter === "all" || b.status === businessStatusFilter)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [businesses, businessStatusFilter]);
  const paginatedBusinesses = useMemo(() => {
    return paginateData(filteredBusinesses, businessesPage, adminLimit);
  }, [filteredBusinesses, businessesPage]);

  const filteredMatrimonials = useMemo(() => {
    return matrimonials
      .filter((m) => matrimonialStatusFilter === "all" || m.status === matrimonialStatusFilter)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [matrimonials, matrimonialStatusFilter]);
  const paginatedMatrimonials = useMemo(() => {
    return paginateData(filteredMatrimonials, matrimonialsPage, adminLimit);
  }, [filteredMatrimonials, matrimonialsPage]);

  const filteredMessages = useMemo(() => {
    return messages
      .filter((m) => messageFilter === "all" || m.type === messageFilter)
      .filter((m) => messageStatusFilter === "all" || m.status === messageStatusFilter)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [messages, messageFilter, messageStatusFilter]);
  const paginatedMessages = useMemo(() => {
    return paginateData(filteredMessages, messagesPage, adminLimit);
  }, [filteredMessages, messagesPage]);

  const stats = [
    { icon: Newspaper, label: "Total News", value: news.length, sub: `${news.filter((n) => n.status === "published").length} published` },
    { icon: CalendarDays, label: "Total Events", value: events.length, sub: `${events.filter((e) => e.status === "published").length} published` },
    { icon: Users, label: "Total Members", value: members.length, sub: `${members.filter((m) => m.status === "approved").length} approved` },
    { icon: Briefcase, label: "Total Businesses", value: businesses.length, sub: `${businesses.filter((b) => b.status === "pending").length} pending approval` },
    { icon: MessageCircle, label: "Total Messages", value: messages.length, sub: `${messages.filter((m) => m.status === "unread").length} unread` },
  ];

  return (
    <div style={{ backgroundColor: "#f8f5ef", minHeight: "100vh" }}>
      {/* Admin header bar */}
      <div style={{ backgroundColor: GREEN, padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 40, height: 40, borderRadius: "50%", backgroundColor: GOLD, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Shield size={20} color={GREEN} />
          </div>
          <div>
            <p style={{ color: "white", fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, margin: 0 }}>Admin Dashboard</p>
            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, margin: 0 }}>
              Anjuman-e-Araian Management — {role?.replace("_", " ").toUpperCase()}
            </p>
          </div>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Link to="/" style={{ color: "rgba(255,255,255,0.75)", fontSize: 13, textDecoration: "none", display: "flex", alignItems: "center", gap: 5 }}>
            <ArrowRight size={14} /> View Site
          </Link>
          <button onClick={() => { logout(); navigate("/"); }} style={{ display: "flex", alignItems: "center", gap: 8, backgroundColor: "rgba(255,255,255,0.1)", color: "white", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 8, padding: "8px 16px", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>
            <LogOut size={14} /> Logout
          </button>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 24px" }}>
        {/* Stats cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, marginBottom: 32 }} className="stats-grid">
          {stats.map(({ icon: Icon, label, value, sub }) => (
            <div key={label} style={{ backgroundColor: "white", borderRadius: 12, padding: "22px 24px", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", borderTop: `3px solid ${GOLD}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: "#f0f7f3", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon size={18} color={GREEN} />
                </div>
                <span style={{ color: "#888", fontSize: 13 }}>{label}</span>
              </div>
              <div style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 32, fontWeight: 700, lineHeight: 1 }}>{value}</div>
              <div style={{ color: "#aaa", fontSize: 12, marginTop: 4 }}>{sub}</div>
            </div>
          ))}
        </div>

        {/* Tab switcher */}
        <div style={{ display: "flex", gap: 0, marginBottom: 24, backgroundColor: "white", borderRadius: 10, padding: 4, boxShadow: "0 2px 8px rgba(0,0,0,0.05)", width: "fit-content", flexWrap: "wrap" }}>
          {(() => {
            const all = [
              ["news", "News and Announcements"],
              ["events", "Events"],
              ["members", `Members ${members.filter((m) => m.status === "pending").length > 0 ? `(${members.filter((m) => m.status === "pending").length} pending)` : ""}`],
              ["businesses", `Businesses ${businesses.filter((b) => b.status === "pending").length > 0 ? `(${businesses.filter((b) => b.status === "pending").length} pending)` : ""}`],
              ["matrimonial", `Matrimonial ${matrimonials.filter((m) => m.status === "pending").length > 0 ? `(${matrimonials.filter((m) => m.status === "pending").length} pending)` : ""}`],
              ["leadership", "Leadership"],
              ["media", "Media Gallery"],
              ["overseas", "Overseas Chapters"],
              ["settings", "Site Settings"],
              ["analytics", "Revenue Analytics"],
              ["messages", `Messages ${messages.filter((m) => m.status === "unread").length > 0 ? `(${messages.filter((m) => m.status === "unread").length} unread)` : ""}`],
            ] as const;

            const allowed = role === "content_manager"
              ? all.filter(([t]) => t === "news" || t === "events" || t === "media")
              : role === "welfare_manager"
              ? all.filter(([t]) => t === "members" || t === "businesses" || t === "matrimonial")
              : all;

            return allowed.map(([t, label]) => (
              <button key={t} onClick={() => setTab(t)} style={{ padding: "10px 24px", borderRadius: 8, border: "none", cursor: "pointer", backgroundColor: tab === t ? GREEN : "transparent", color: tab === t ? "white" : "#555", fontWeight: 700, fontSize: 14, fontFamily: "'Lato', sans-serif", position: "relative" }}>
                {label}
                {t === "members" && members.filter((m) => m.status === "pending").length > 0 && (
                  <span style={{ position: "absolute", top: 4, right: 4, width: 8, height: 8, borderRadius: "50%", backgroundColor: "#ef4444" }} />
                )}
                {t === "businesses" && businesses.filter((b) => b.status === "pending").length > 0 && (
                  <span style={{ position: "absolute", top: 4, right: 4, width: 8, height: 8, borderRadius: "50%", backgroundColor: "#ef4444" }} />
                )}
                {t === "matrimonial" && matrimonials.filter((m) => m.status === "pending").length > 0 && (
                  <span style={{ position: "absolute", top: 4, right: 4, width: 8, height: 8, borderRadius: "50%", backgroundColor: "#ef4444" }} />
                )}
                {t === "messages" && messages.filter((m) => m.status === "unread").length > 0 && (
                  <span style={{ position: "absolute", top: 4, right: 4, width: 8, height: 8, borderRadius: "50%", backgroundColor: "#ef4444" }} />
                )}
              </button>
            ));
          })()}
        </div>

        {/* ── NEWS TAB ── */}
        {tab === "news" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h2 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, margin: 0 }}>
                News and Announcements <span style={{ color: "#aaa", fontSize: 16, fontWeight: 400 }}>({news.length})</span>
              </h2>
              <button onClick={openAddNews} style={{ display: "flex", alignItems: "center", gap: 8, backgroundColor: GREEN, color: "white", border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
                <Plus size={16} /> Add Article
              </button>
            </div>

            <div style={{ backgroundColor: "white", borderRadius: 12, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "'Lato', sans-serif" }}>
                <thead>
                  <tr style={{ backgroundColor: "#f8f5ef" }}>
                    {["Title", "Category", "Date", "Status", "Actions"].map((h) => (
                      <th key={h} style={{ padding: "14px 16px", textAlign: "left", fontSize: 12, fontWeight: 700, color: "#888", letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {paginatedNews.data.map((item, i) => (
                    <tr key={item.id} style={{ borderTop: "1px solid #f5f5f5", backgroundColor: i % 2 === 0 ? "white" : "#fafafa" }}>
                      <td style={{ padding: "14px 16px", maxWidth: 320 }}>
                        <p style={{ color: GREEN, fontSize: 14, fontWeight: 600, margin: 0, lineHeight: 1.4 }}>{item.title}</p>
                        <p style={{ color: "#aaa", fontSize: 12, margin: "3px 0 0" }}>{item.body.slice(0, 60)}…</p>
                      </td>
                      <td style={{ padding: "14px 16px", whiteSpace: "nowrap" }}>
                        <span style={{ backgroundColor: "#f0f7f3", color: GREEN, fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 8 }}>{item.category}</span>
                      </td>
                      <td style={{ padding: "14px 16px", color: "#666", fontSize: 13, whiteSpace: "nowrap" }}>{new Date(item.date).toLocaleDateString()}</td>
                      <td style={{ padding: "14px 16px" }}><StatusBadge status={item.status} /></td>
                      <td style={{ padding: "14px 16px" }}>
                        <div style={{ display: "flex", gap: 6, flexWrap: "nowrap" }}>
                          <button onClick={() => openEditNews(item)} style={actionBtn("#3b82f6")} title="Edit"><Edit2 size={12} /></button>
                          {item.status !== "published" && <button onClick={() => setNewsStatus(item.id, "published")} style={actionBtn("#15803d")} title="Publish"><CheckCircle size={12} /></button>}
                          {item.status === "published" && <button onClick={() => setNewsStatus(item.id, "draft")} style={actionBtn("#854d0e")} title="Unpublish"><EyeOff size={12} /></button>}
                          {item.status !== "rejected" && <button onClick={() => setNewsStatus(item.id, "rejected")} style={actionBtn("#b91c1c")} title="Reject"><XCircle size={12} /></button>}
                          {item.status === "rejected" && <button onClick={() => setNewsStatus(item.id, "draft")} style={actionBtn("#854d0e")} title="Restore to Draft"><Clock size={12} /></button>}
                          <button onClick={() => delNews(item.id)} style={actionBtn("#6b7280", true)} title="Delete"><Trash2 size={12} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {news.length === 0 && <div style={{ textAlign: "center", padding: 40, color: "#aaa" }}>No articles yet. Add one above.</div>}
              {paginatedNews.totalPages > 0 && (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 24px", borderTop: "1px solid #f5f5f5", fontFamily: "'Lato', sans-serif" }}>
                  <span style={{ fontSize: 13, color: "#666" }}>Showing page {newsPage} of {paginatedNews.totalPages}</span>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button disabled={newsPage === 1} onClick={() => setNewsPage(p => Math.max(p - 1, 1))} style={actionBtn(GREEN, newsPage === 1)}><ChevronLeft size={14} /> Prev</button>
                    <button disabled={!paginatedNews.hasMore} onClick={() => setNewsPage(p => Math.min(p + 1, paginatedNews.totalPages))} style={actionBtn(GREEN, !paginatedNews.hasMore)}>Next <ChevronRight size={14} /></button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── EVENTS TAB ── */}
        {tab === "events" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h2 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, margin: 0 }}>
                Events <span style={{ color: "#aaa", fontSize: 16, fontWeight: 400 }}>({events.length})</span>
              </h2>
              <button onClick={openAddEvent} style={{ display: "flex", alignItems: "center", gap: 8, backgroundColor: GREEN, color: "white", border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
                <Plus size={16} /> Add Event
              </button>
            </div>

            <div style={{ backgroundColor: "white", borderRadius: 12, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "'Lato', sans-serif" }}>
                <thead>
                  <tr style={{ backgroundColor: "#f8f5ef" }}>
                    {["Title", "Date / Time", "Location", "Category", "Status", "Actions"].map((h) => (
                      <th key={h} style={{ padding: "14px 16px", textAlign: "left", fontSize: 12, fontWeight: 700, color: "#888", letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {paginatedEvents.data.map((ev, i) => (
                    <tr key={ev.id} style={{ borderTop: "1px solid #f5f5f5", backgroundColor: i % 2 === 0 ? "white" : "#fafafa" }}>
                      <td style={{ padding: "14px 16px", maxWidth: 240 }}>
                        <p style={{ color: GREEN, fontSize: 14, fontWeight: 600, margin: 0, lineHeight: 1.4 }}>{ev.title}</p>
                      </td>
                      <td style={{ padding: "14px 16px", color: "#666", fontSize: 13, whiteSpace: "nowrap" }}>
                        <div>{new Date(ev.date).toLocaleDateString()}</div>
                        {ev.time && <div style={{ color: "#aaa", fontSize: 12 }}>{ev.time}</div>}
                      </td>
                      <td style={{ padding: "14px 16px", color: "#666", fontSize: 13, maxWidth: 180 }}>{ev.location}</td>
                      <td style={{ padding: "14px 16px", whiteSpace: "nowrap" }}>
                        <span style={{ backgroundColor: "#f0f7f3", color: GREEN, fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 8 }}>{ev.category}</span>
                      </td>
                      <td style={{ padding: "14px 16px" }}><StatusBadge status={ev.status} /></td>
                      <td style={{ padding: "14px 16px" }}>
                        <div style={{ display: "flex", gap: 6 }}>
                          <button onClick={() => openEditEvent(ev)} style={actionBtn("#3b82f6")} title="Edit"><Edit2 size={12} /></button>
                          {ev.status !== "published" && <button onClick={() => setEventStatus(ev.id, "published")} style={actionBtn("#15803d")} title="Publish"><CheckCircle size={12} /></button>}
                          {ev.status === "published" && <button onClick={() => setEventStatus(ev.id, "draft")} style={actionBtn("#854d0e")} title="Unpublish"><EyeOff size={12} /></button>}
                          {ev.status !== "rejected" && <button onClick={() => setEventStatus(ev.id, "rejected")} style={actionBtn("#b91c1c")} title="Reject"><XCircle size={12} /></button>}
                          {ev.status === "rejected" && <button onClick={() => setEventStatus(ev.id, "draft")} style={actionBtn("#854d0e")} title="Restore"><Clock size={12} /></button>}
                          <button onClick={() => delEvent(ev.id)} style={actionBtn("#6b7280", true)} title="Delete"><Trash2 size={12} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {events.length === 0 && <div style={{ textAlign: "center", padding: 40, color: "#aaa" }}>No events yet. Add one above.</div>}
              {paginatedEvents.totalPages > 0 && (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 24px", borderTop: "1px solid #f5f5f5", fontFamily: "'Lato', sans-serif" }}>
                  <span style={{ fontSize: 13, color: "#666" }}>Showing page {eventsPage} of {paginatedEvents.totalPages}</span>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button disabled={eventsPage === 1} onClick={() => setEventsPage(p => Math.max(p - 1, 1))} style={actionBtn(GREEN, eventsPage === 1)}><ChevronLeft size={14} /> Prev</button>
                    <button disabled={!paginatedEvents.hasMore} onClick={() => setEventsPage(p => Math.min(p + 1, paginatedEvents.totalPages))} style={actionBtn(GREEN, !paginatedEvents.hasMore)}>Next <ChevronRight size={14} /></button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── MEMBERS TAB ── */}
        {tab === "members" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
              <h2 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, margin: 0 }}>
                Member Registrations <span style={{ color: "#aaa", fontSize: 16, fontWeight: 400 }}>({members.length})</span>
              </h2>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {(["all", "pending", "approved", "rejected", "inactive"] as const).map((s) => {
                  const count = s === "all" ? members.length : members.filter((m) => m.status === s).length;
                  const sc = s !== "all" ? mStatusColors[s] : null;
                  return (
                    <button key={s} onClick={() => setMemberStatusFilter(s)} style={{ padding: "6px 14px", borderRadius: 20, border: `1px solid ${memberStatusFilter === s ? GREEN : "#ddd"}`, cursor: "pointer", backgroundColor: memberStatusFilter === s ? GREEN : "white", color: memberStatusFilter === s ? "white" : "#555", fontSize: 12, fontWeight: 600, textTransform: "capitalize" }}>
                      {s === "all" ? "All" : s} ({count})
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ backgroundColor: "white", borderRadius: 12, overflow: "auto", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "'Lato', sans-serif", minWidth: 900 }}>
                <thead>
                  <tr style={{ backgroundColor: "#f8f5ef" }}>
                    {["Member", "Contact", "Location", "Type", "Status", "Visibility", "Actions"].map((h) => (
                      <th key={h} style={{ padding: "14px 14px", textAlign: "left", fontSize: 12, fontWeight: 700, color: "#888", letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {paginatedMembers.data.map((m, i) => {
                    const sc = mStatusColors[m.status];
                    return (
                      <tr key={m.id} style={{ borderTop: "1px solid #f5f5f5", backgroundColor: i % 2 === 0 ? "white" : "#fafafa" }}>
                        <td style={{ padding: "12px 14px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            {m.photoUrl
                              ? <img src={m.photoUrl} alt={m.fullName} style={{ width: 36, height: 36, borderRadius: "50%", objectFit: "cover", flexShrink: 0 }} />
                              : <div style={{ width: 36, height: 36, borderRadius: "50%", backgroundColor: "#f0f7f3", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><span style={{ color: GREEN, fontWeight: 700, fontSize: 14 }}>{m.fullName[0]}</span></div>
                            }
                            <div>
                              <p style={{ color: GREEN, fontSize: 13, fontWeight: 700, margin: 0 }}>{m.fullName}</p>
                              <p style={{ color: "#aaa", fontSize: 11, margin: "2px 0 0" }}>CNIC: {m.cnic}</p>
                              {m.memberNo && <p style={{ color: GOLD, fontSize: 11, fontWeight: 700, margin: "2px 0 0" }}>{m.memberNo}</p>}
                            </div>
                          </div>
                        </td>
                        <td style={{ padding: "12px 14px" }}>
                          <p style={{ fontSize: 12, color: "#444", margin: 0 }}>{m.email}</p>
                          <p style={{ fontSize: 12, color: "#888", margin: "3px 0 0" }}>{m.phone}</p>
                        </td>
                        <td style={{ padding: "12px 14px", fontSize: 12, color: "#555" }}>{m.city}, {m.province}</td>
                        <td style={{ padding: "12px 14px" }}>
                          <span style={{ backgroundColor: "#f0f7f3", color: GREEN, fontSize: 11, fontWeight: 700, padding: "3px 8px", borderRadius: 8, textTransform: "capitalize" }}>{m.membershipType}</span>
                        </td>
                        <td style={{ padding: "12px 14px" }}>
                          <span style={{ backgroundColor: sc.bg, color: sc.text, fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20 }}>{sc.label}</span>
                          {m.status === "rejected" && m.rejectionReason && (
                            <p style={{ color: "#b91c1c", fontSize: 11, margin: "4px 0 0", maxWidth: 140 }}>{m.rejectionReason}</p>
                          )}
                        </td>
                        <td style={{ padding: "12px 14px" }}>
                          <button
                            onClick={() => setMemberVisibility(m.id, m.visibility === "public" ? "private" : "public")}
                            style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 10px", borderRadius: 6, border: "1px solid #ddd", backgroundColor: m.visibility === "public" ? "#dcfce7" : "#f3f4f6", color: m.visibility === "public" ? "#15803d" : "#6b7280", fontSize: 11, fontWeight: 700, cursor: "pointer" }}
                          >
                            {m.visibility === "public" ? <><Eye size={11} /> Public</> : <><EyeOff size={11} /> Private</>}
                          </button>
                        </td>
                        <td style={{ padding: "12px 14px" }}>
                          <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                            <button onClick={() => setViewingMember(m)} style={actionBtn("#6366f1")} title="View Details"><Eye size={12} /> View</button>
                            {m.status === "pending" && <>
                              <button onClick={() => approveMember(m.id)} style={actionBtn("#15803d")} title="Approve"><UserCheck size={12} /> Approve</button>
                              <button onClick={() => { setSelectedMember(m); setRejectReason(""); }} style={actionBtn("#b91c1c")} title="Reject"><UserX size={12} /> Reject</button>
                            </>}
                            {m.status === "approved" && <>
                              <button onClick={() => toggleFeatureMember(m.id)} style={actionBtn(m.isFeatured ? "#c8a04a" : "#6b7280")} title="Feature on Website">
                                <Star size={12} fill={m.isFeatured ? "#c8a04a" : "none"} /> Web
                              </button>
                              <button onClick={() => toggleFeaturePortalMember(m.id)} style={actionBtn(m.isFeaturedPortal ? "#0284c7" : "#6b7280")} title="Feature on Member Portal">
                                <Users size={12} /> Portal
                              </button>
                              <button onClick={() => setMemberStatus(m.id, "inactive")} style={actionBtn("#854d0e")} title="Deactivate"><EyeOff size={12} /> Deactivate</button>
                            </>}
                            {m.status === "inactive" && <button onClick={() => setMemberStatus(m.id, "approved")} style={actionBtn("#15803d")} title="Reactivate"><CheckCircle size={12} /> Reactivate</button>}
                            {m.status === "rejected" && <button onClick={() => setMemberStatus(m.id, "pending")} style={actionBtn("#854d0e")} title="Re-review"><Clock size={12} /> Re-review</button>}
                            <button onClick={() => delMember(m.id)} style={actionBtn("#6b7280", true)} title="Delete"><Trash2 size={12} /></button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {filteredMembers.length === 0 && (
                <div style={{ textAlign: "center", padding: 48, color: "#aaa" }}>No members in this category.</div>
              )}
              {paginatedMembers.totalPages > 0 && (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 24px", borderTop: "1px solid #f5f5f5", fontFamily: "'Lato', sans-serif" }}>
                  <span style={{ fontSize: 13, color: "#666" }}>Showing page {membersPage} of {paginatedMembers.totalPages}</span>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button disabled={membersPage === 1} onClick={() => setMembersPage(p => Math.max(p - 1, 1))} style={actionBtn(GREEN, membersPage === 1)}><ChevronLeft size={14} /> Prev</button>
                    <button disabled={!paginatedMembers.hasMore} onClick={() => setMembersPage(p => Math.min(p + 1, paginatedMembers.totalPages))} style={actionBtn(GREEN, !paginatedMembers.hasMore)}>Next <ChevronRight size={14} /></button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── BUSINESSES TAB ── */}
        {tab === "businesses" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
              <h2 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, margin: 0 }}>
                Business Directory Submissions <span style={{ color: "#aaa", fontSize: 16, fontWeight: 400 }}>({businesses.length})</span>
              </h2>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {(["all", "pending", "approved", "rejected"] as const).map((s) => {
                  const count = s === "all" ? businesses.length : businesses.filter((b) => b.status === s).length;
                  return (
                    <button key={s} onClick={() => setBusinessStatusFilter(s)} style={{ padding: "6px 14px", borderRadius: 20, border: `1px solid ${businessStatusFilter === s ? GREEN : "#ddd"}`, cursor: "pointer", backgroundColor: businessStatusFilter === s ? GREEN : "white", color: businessStatusFilter === s ? "white" : "#555", fontSize: 12, fontWeight: 600, textTransform: "capitalize" }}>
                      {s === "all" ? "All" : s} ({count})
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ backgroundColor: "white", borderRadius: 12, overflow: "auto", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "'Lato', sans-serif", minWidth: 900 }}>
                <thead>
                  <tr style={{ backgroundColor: "#f8f5ef" }}>
                    {["Business", "Owner/Contact", "Location", "Package", "Status", "Payment Status", "Actions"].map((h) => (
                      <th key={h} style={{ padding: "14px 14px", textAlign: "left", fontSize: 12, fontWeight: 700, color: "#888", letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {paginatedBusinesses.data.map((b, i) => {
                    const sc = businessStatusColors[b.status];
                    const pc = paymentStatusColors[b.paymentStatus];
                    return (
                      <tr key={b.id} style={{ borderTop: "1px solid #f5f5f5", backgroundColor: i % 2 === 0 ? "white" : "#fafafa" }}>
                        <td style={{ padding: "12px 14px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <div style={{ width: 36, height: 36, borderRadius: 6, backgroundColor: "#f0f7f3", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                              {b.logoUrl ? (
                                <img src={b.logoUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 6 }} />
                              ) : (
                                <Briefcase size={16} color={GREEN} />
                              )}
                            </div>
                            <div>
                              <p style={{ color: GREEN, fontSize: 13, fontWeight: 700, margin: 0 }}>{b.businessName}</p>
                              <p style={{ color: "#aaa", fontSize: 11, margin: "2px 0 0" }}>Category: {b.category}</p>
                            </div>
                          </div>
                        </td>
                        <td style={{ padding: "12px 14px" }}>
                          <p style={{ fontSize: 12, color: "#444", margin: 0 }}>{b.ownerName}</p>
                          <p style={{ fontSize: 11, color: "#888", margin: "3px 0 0" }}>{b.phone}</p>
                        </td>
                        <td style={{ padding: "12px 14px", fontSize: 12, color: "#555" }}>{b.city}</td>
                        <td style={{ padding: "12px 14px" }}>
                          <span style={{ backgroundColor: "#f8f5ef", color: GOLD, fontSize: 11, fontWeight: 700, padding: "3px 8px", borderRadius: 8, textTransform: "capitalize", border: `1px solid ${GOLD}` }}>{b.sponsorshipPackage}</span>
                        </td>
                        <td style={{ padding: "12px 14px" }}>
                          <span style={{ backgroundColor: sc.bg, color: sc.text, fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20 }}>{sc.label}</span>
                        </td>
                        <td style={{ padding: "12px 14px" }}>
                          <span style={{ backgroundColor: pc.bg, color: pc.text, fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20 }}>{pc.label}</span>
                        </td>
                        <td style={{ padding: "12px 14px" }}>
                          <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                            <button onClick={() => setViewingBusiness(b)} style={actionBtn("#6366f1")} title="View Details"><Eye size={12} /> View</button>
                            {b.status === "pending" && (
                              <>
                                <button onClick={() => approveBusiness(b.id)} style={actionBtn("#15803d")} title="Approve"><UserCheck size={12} /> Approve</button>
                                <button onClick={() => { setSelectedBusiness(b); setBusinessRejectReason(""); }} style={actionBtn("#b91c1c")} title="Reject"><UserX size={12} /> Reject</button>
                              </>
                            )}
                            <button onClick={() => delBusiness(b.id)} style={actionBtn("#6b7280", true)} title="Delete"><Trash2 size={12} /></button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {filteredBusinesses.length === 0 && (
                <div style={{ textAlign: "center", padding: 48, color: "#aaa" }}>No business submissions in this category.</div>
              )}
              {paginatedBusinesses.totalPages > 0 && (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 24px", borderTop: "1px solid #f5f5f5", fontFamily: "'Lato', sans-serif" }}>
                  <span style={{ fontSize: 13, color: "#666" }}>Showing page {businessesPage} of {paginatedBusinesses.totalPages}</span>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button disabled={businessesPage === 1} onClick={() => setBusinessesPage(p => Math.max(p - 1, 1))} style={actionBtn(GREEN, businessesPage === 1)}><ChevronLeft size={14} /> Prev</button>
                    <button disabled={!paginatedBusinesses.hasMore} onClick={() => setBusinessesPage(p => Math.min(p + 1, paginatedBusinesses.totalPages))} style={actionBtn(GREEN, !paginatedBusinesses.hasMore)}>Next <ChevronRight size={14} /></button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
        {/* ── MATRIMONIAL TAB ── */}
        {tab === "matrimonial" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
              <h2 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, margin: 0 }}>
                Matrimonial Submissions <span style={{ color: "#aaa", fontSize: 16, fontWeight: 400 }}>({matrimonials.length})</span>
              </h2>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {(["all", "pending", "approved", "rejected"] as const).map((s) => {
                  const count = s === "all" ? matrimonials.length : matrimonials.filter((m) => m.status === s).length;
                  return (
                    <button key={s} onClick={() => setMatrimonialStatusFilter(s)} style={{ padding: "6px 14px", borderRadius: 20, border: `1px solid ${matrimonialStatusFilter === s ? GREEN : "#ddd"}`, cursor: "pointer", backgroundColor: matrimonialStatusFilter === s ? GREEN : "white", color: matrimonialStatusFilter === s ? "white" : "#555", fontSize: 12, fontWeight: 600, textTransform: "capitalize" }}>
                      {s === "all" ? "All" : s} ({count})
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ backgroundColor: "white", borderRadius: 12, overflow: "auto", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "'Lato', sans-serif", minWidth: 900 }}>
                <thead>
                  <tr style={{ backgroundColor: "#f8f5ef" }}>
                    {["Candidate", "Details", "Location", "Status", "Show on Portal", "Featured", "Actions"].map((h) => (
                      <th key={h} style={{ padding: "14px 14px", textAlign: "left", fontSize: 12, fontWeight: 700, color: "#888", letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {paginatedMatrimonials.data.map((m, i) => {
                    const sc = matrimonialStatusColors[m.status];
                    return (
                      <tr key={m.id} style={{ borderTop: "1px solid #f5f5f5", backgroundColor: i % 2 === 0 ? "white" : "#fafafa" }}>
                         <td style={{ padding: "12px 14px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <div style={{ width: 36, height: 36, borderRadius: "50%", backgroundColor: "#f0f7f3", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                              {m.photoUrl ? (
                                <img src={m.photoUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} />
                              ) : (
                                <Heart size={16} color={GREEN} />
                              )}
                            </div>
                            <div>
                              <p style={{ color: GREEN, fontSize: 13, fontWeight: 700, margin: 0 }}>{m.name}</p>
                              <p style={{ color: "#aaa", fontSize: 11, margin: "2px 0 0" }}>{m.gender}, {m.age} Years</p>
                            </div>
                          </div>
                        </td>
                        <td style={{ padding: "12px 14px" }}>
                          <p style={{ fontSize: 12, color: "#444", margin: 0 }}>Edu: {m.education}</p>
                          <p style={{ fontSize: 11, color: "#888", margin: "3px 0 0" }}>Prof: {m.profession}</p>
                        </td>
                        <td style={{ padding: "12px 14px", fontSize: 12, color: "#555" }}>{m.city}</td>
                        <td style={{ padding: "12px 14px" }}>
                          <span style={{ backgroundColor: sc.bg, color: sc.text, fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20 }}>{sc.label}</span>
                        </td>
                        <td style={{ padding: "12px 14px" }}>
                          <button
                            onClick={() => toggleMatrimonialPortalShow(m.id)}
                            style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 10px", borderRadius: 6, border: "1px solid #ddd", backgroundColor: m.showOnPortal ? "#dcfce7" : "#f3f4f6", color: m.showOnPortal ? "#15803d" : "#6b7280", fontSize: 11, fontWeight: 700, cursor: "pointer" }}
                          >
                            {m.showOnPortal ? <><Eye size={11} /> Show</> : <><EyeOff size={11} /> Hide</>}
                          </button>
                        </td>
                        <td style={{ padding: "12px 14px" }}>
                          <button
                            onClick={() => toggleMatrimonialFeature(m.id)}
                            style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 10px", borderRadius: 6, border: "1px solid #ddd", backgroundColor: m.isFeatured ? "#fef9c3" : "#f3f4f6", color: m.isFeatured ? "#a16207" : "#6b7280", fontSize: 11, fontWeight: 700, cursor: "pointer" }}
                          >
                            <Star size={11} fill={m.isFeatured ? "#c8a04a" : "none"} color={m.isFeatured ? "#c8a04a" : "#6b7280"} /> {m.isFeatured ? "Featured" : "Standard"}
                          </button>
                        </td>
                        <td style={{ padding: "12px 14px" }}>
                          <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                            <button onClick={() => setViewingMatrimonial(m)} style={actionBtn("#6366f1")} title="View Details"><Eye size={12} /> View</button>
                            {m.status === "pending" && (
                              <>
                                <button onClick={() => approveMatrimonial(m.id)} style={actionBtn("#15803d")} title="Approve"><UserCheck size={12} /> Approve</button>
                                <button onClick={() => { setSelectedMatrimonial(m); setMatrimonialRejectReason(""); }} style={actionBtn("#b91c1c")} title="Reject"><UserX size={12} /> Reject</button>
                              </>
                            )}
                            <button onClick={() => delMatrimonial(m.id)} style={actionBtn("#6b7280", true)} title="Delete"><Trash2 size={12} /></button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {filteredMatrimonials.length === 0 && (
                <div style={{ textAlign: "center", padding: 48, color: "#aaa" }}>No matrimonial inquiries in this category.</div>
              )}
              {paginatedMatrimonials.totalPages > 0 && (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 24px", borderTop: "1px solid #f5f5f5", fontFamily: "'Lato', sans-serif" }}>
                  <span style={{ fontSize: 13, color: "#666" }}>Showing page {matrimonialsPage} of {paginatedMatrimonials.totalPages}</span>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button disabled={matrimonialsPage === 1} onClick={() => setMatrimonialsPage(p => Math.max(p - 1, 1))} style={actionBtn(GREEN, matrimonialsPage === 1)}><ChevronLeft size={14} /> Prev</button>
                    <button disabled={!paginatedMatrimonials.hasMore} onClick={() => setMatrimonialsPage(p => Math.min(p + 1, paginatedMatrimonials.totalPages))} style={actionBtn(GREEN, !paginatedMatrimonials.hasMore)}>Next <ChevronRight size={14} /></button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

      {/* ── Member detail modal ── */}
      {viewingMember && (
        <div style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.55)", zIndex: 600, display: "flex", alignItems: "center", justifyContent: "center", padding: 16, overflowY: "auto" }}>
          <div style={{ backgroundColor: "white", borderRadius: 16, width: "100%", maxWidth: 720, maxHeight: "92vh", overflowY: "auto", boxShadow: "0 24px 64px rgba(0,0,0,0.22)" }}>
            {/* Modal header */}
            <div style={{ backgroundColor: GREEN, padding: "20px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", borderRadius: "16px 16px 0 0" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                {viewingMember.photoUrl
                  ? <img src={viewingMember.photoUrl} alt="" style={{ width: 52, height: 52, borderRadius: "50%", objectFit: "cover", border: `3px solid ${GOLD}` }} />
                  : <div style={{ width: 52, height: 52, borderRadius: "50%", backgroundColor: GOLD, display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ color: GREEN, fontWeight: 700, fontSize: 22 }}>{viewingMember.fullName[0]}</span></div>
                }
                <div>
                  <p style={{ color: "white", fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, margin: 0 }}>{viewingMember.fullName}</p>
                  <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
                    {viewingMember.memberNo && <span style={{ backgroundColor: GOLD, color: "#1a1a1a", fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 10 }}>{viewingMember.memberNo}</span>}
                    <span style={{ backgroundColor: "rgba(255,255,255,0.2)", color: "white", fontSize: 11, padding: "2px 8px", borderRadius: 10 }}>{viewingMember.membershipType} member</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setViewingMember(null)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.7)", cursor: "pointer" }}><X size={22} /></button>
            </div>

            <div style={{ padding: "28px 28px" }}>
              {/* Personal */}
              <DetailSection title="Personal Information" items={[
                ["Full Name", viewingMember.fullName], ["Father's Name", viewingMember.fatherName],
                ["CNIC", viewingMember.cnic], ["Date of Birth", viewingMember.dob ? new Date(viewingMember.dob).toLocaleDateString("en-PK", { day: "numeric", month: "long", year: "numeric" }) : "—"],
                ["Gender", viewingMember.gender], ["Blood Group", viewingMember.bloodGroup],
              ]} />

              {/* Contact — including WhatsApp (admin only) */}
              <DetailSection title="Contact Information" badge="WhatsApp visible to admin only" items={[
                ["Email", viewingMember.email], ["Phone", viewingMember.phone],
                ["WhatsApp", viewingMember.whatsapp || viewingMember.phone],
                ["City", viewingMember.city], ["District", viewingMember.district],
                ["Province", viewingMember.province], ["Address", viewingMember.address],
              ]} />

              {/* WhatsApp quick-action */}
              {(viewingMember.whatsapp || viewingMember.phone) && (
                <div style={{ marginBottom: 24 }}>
                  <a
                    href={`https://wa.me/${(viewingMember.whatsapp || viewingMember.phone).replace(/\D/g, "")}`}
                    target="_blank" rel="noreferrer"
                    style={{ display: "inline-flex", alignItems: "center", gap: 8, backgroundColor: "#25D366", color: "white", padding: "9px 18px", borderRadius: 8, fontSize: 13, fontWeight: 700, textDecoration: "none" }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    Message on WhatsApp
                  </a>
                </div>
              )}

              {/* Professional */}
              <DetailSection title="Education and Occupation" items={[
                ["Education", viewingMember.education], ["Occupation", viewingMember.occupation],
              ]} />

              {/* Family Info */}
              {viewingMember.family && Object.values(viewingMember.family).some(Boolean) && (
                <div style={{ marginBottom: 24 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                    <p style={{ color: GREEN, fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", margin: 0 }}>Family Information</p>
                    <span style={{ backgroundColor: "#fef9c3", color: "#854d0e", fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 8 }}>🔒 Admin Only</span>
                  </div>
                  <div style={{ backgroundColor: "#f8f5ef", borderRadius: 10, padding: "16px 20px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    {[
                      ["Spouse Name", viewingMember.family.spouseName],
                      ["Children", viewingMember.family.childrenCount ? `${viewingMember.family.childrenCount} child(ren)` : ""],
                      ["Children Details", viewingMember.family.childrenDetails],
                      ["Family Branch", viewingMember.family.familyBranch],
                      ["Family City", viewingMember.family.familyCity],
                      ["Family Contact", viewingMember.family.familyContactName],
                      ["Family Contact No.", viewingMember.family.familyContactNumber],
                      ["Emergency Contact", viewingMember.family.emergencyContactName],
                      ["Emergency No.", viewingMember.family.emergencyContactNumber],
                      ["Relationship", viewingMember.family.emergencyRelationship],
                    ].filter(([, v]) => v).map(([label, val]) => (
                      <div key={label}>
                        <p style={{ color: "#aaa", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.04em", margin: 0 }}>{label}</p>
                        <p style={{ color: "#1a1a1a", fontSize: 13, margin: "3px 0 0" }}>{val}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Documents */}
              {(viewingMember.photoUrl || viewingMember.cnicFrontUrl || viewingMember.cnicBackUrl || viewingMember.paymentProofUrl) && (
                <div style={{ marginTop: 24, marginBottom: 20 }}>
                  <p style={{ color: GREEN, fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 12 }}>Uploaded Documents</p>
                  <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                    {[
                      ["Photo", viewingMember.photoUrl], 
                      ["CNIC Front", viewingMember.cnicFrontUrl], 
                      ["CNIC Back", viewingMember.cnicBackUrl],
                      ["Payment Proof", viewingMember.paymentProofUrl]
                    ].filter(([, v]) => v).map(([label, src]) => (
                      <div key={label} style={{ textAlign: "center" }}>
                        <a onClick={(e) => { e.preventDefault(); setZoomImage(src as string); }} href="#" style={{ cursor: "pointer", display: "block" }}>
                          <img src={src as string} alt={label as string} style={{ width: 100, height: 80, objectFit: "cover", borderRadius: 8, display: "block", border: "1px solid #e5e7eb" }} />
                        </a>
                        <p style={{ color: "#888", fontSize: 11, marginTop: 4 }}>{label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Additional Photos */}
              {viewingMember.additionalPhotos && viewingMember.additionalPhotos.length > 0 && (
                <div style={{ marginTop: 20, marginBottom: 20 }}>
                  <p style={{ color: GREEN, fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 12 }}>Additional Photos</p>
                  <div style={{ display: "flex", gap: 12, overflowX: "auto", paddingBottom: 8 }}>
                    {viewingMember.additionalPhotos.map((src, i) => (
                      <a key={i} onClick={(e) => { e.preventDefault(); setZoomImage(src as string); }} href="#" style={{ cursor: "pointer", flexShrink: 0 }}>
                        <img src={src} alt="" style={{ width: 120, height: 90, objectFit: "cover", borderRadius: 8, border: "1px solid #e5e7eb" }} />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Admin note */}
              {viewingMember.adminNote && (
                <div style={{ marginTop: 20, padding: "12px 16px", backgroundColor: "#f0f7f3", borderRadius: 8, border: "1px solid rgba(26,77,46,0.1)" }}>
                  <p style={{ color: GREEN, fontSize: 12, fontWeight: 700, marginBottom: 4 }}>Admin Note</p>
                  <p style={{ color: "#555", fontSize: 13, margin: 0 }}>{viewingMember.adminNote}</p>
                </div>
              )}

              {/* Password Reset Section */}
              <div style={{ marginTop: 24, padding: "16px 20px", backgroundColor: "#fef9c3", borderRadius: 10, border: "1px solid rgba(200, 160, 74, 0.3)" }}>
                <p style={{ color: GREEN, fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", margin: "0 0 12px 0" }}>Reset Member Password</p>
                <div style={{ display: "flex", gap: 12, alignItems: "flex-end" }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: "block", fontSize: 12, color: "#666", marginBottom: 6 }}>Set New Temporary Password</label>
                    <input 
                      type="text" 
                      id={`reset-pass-input-${viewingMember.id}`}
                      placeholder="e.g. TempPass123" 
                      style={{ width: "100%", padding: "8px 12px", border: "1px solid #ddd", borderRadius: 6, fontSize: 13 }}
                    />
                  </div>
                  <button 
                    onClick={() => {
                      const input = document.getElementById(`reset-pass-input-${viewingMember.id}`) as HTMLInputElement;
                      if (input && input.value) {
                        const updated = members.map((m) => m.id === viewingMember.id ? { ...m, password: input.value, updatedAt: new Date().toISOString() } : m);
                        persistMembers(updated);
                        alert(`Password reset successfully to: ${input.value}`);
                        input.value = "";
                      } else {
                        alert("Please type a new password first.");
                      }
                    }} 
                    style={{ backgroundColor: GREEN, color: "white", border: "none", borderRadius: 6, padding: "9px 18px", fontWeight: 700, fontSize: 13, cursor: "pointer" }}
                  >
                    Reset Password
                  </button>
                </div>
              </div>

              <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
                {viewingMember.status === "pending" && (
                  <button onClick={() => { approveMember(viewingMember.id); setViewingMember(null); }} style={{ backgroundColor: "#15803d", color: "white", border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 700, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
                    <UserCheck size={14} /> Approve Member
                  </button>
                )}
                <button onClick={() => setViewingMember(null)} style={{ backgroundColor: "#f0f0f0", color: "#444", border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Reject member modal ── */}
      {selectedMember && (
        <div style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.5)", zIndex: 600, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
          <div style={{ backgroundColor: "white", borderRadius: 14, padding: 32, width: "100%", maxWidth: 460, boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }}>
            <h3 style={{ color: "#b91c1c", fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Reject Application</h3>
            <p style={{ color: "#555", fontSize: 14, marginBottom: 16 }}>Rejecting application of: <strong>{selectedMember.fullName}</strong></p>
            <label style={{ display: "block", color: GREEN, fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Reason for rejection (shown to applicant)</label>
            <textarea rows={3} value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} placeholder="e.g. Incomplete documents, CNIC not matching..."
              style={{ width: "100%", padding: "10px 14px", border: "1px solid rgba(26,77,46,0.2)", borderRadius: 7, fontSize: 14, resize: "vertical", boxSizing: "border-box", fontFamily: "'Lato', sans-serif", marginBottom: 20 }} />
            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={() => rejectMember(selectedMember.id)} style={{ flex: 1, backgroundColor: "#b91c1c", color: "white", border: "none", borderRadius: 8, padding: "11px 0", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>Confirm Rejection</button>
              <button onClick={() => setSelectedMember(null)} style={{ flex: 1, backgroundColor: "#f0f0f0", color: "#444", border: "none", borderRadius: 8, padding: "11px 0", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Business detail modal ── */}
      {viewingBusiness && (
        <div style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.55)", zIndex: 600, display: "flex", alignItems: "center", justifyContent: "center", padding: 16, overflowY: "auto" }}>
          <div style={{ backgroundColor: "white", borderRadius: 16, width: "100%", maxWidth: 720, maxHeight: "92vh", overflowY: "auto", boxShadow: "0 24px 64px rgba(0,0,0,0.22)" }}>
            <div style={{ backgroundColor: GREEN, padding: "20px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", borderRadius: "16px 16px 0 0" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 52, height: 52, borderRadius: 8, backgroundColor: GOLD, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {viewingBusiness.logoUrl ? (
                    <div onClick={() => setZoomImage(viewingBusiness.logoUrl || null)} style={{ cursor: "pointer", width: "100%", height: "100%" }}>
                      <img src={viewingBusiness.logoUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 8 }} />
                    </div>
                  ) : (
                    <Briefcase size={24} color={GREEN} />
                  )}
                </div>
                <div>
                  <p style={{ color: "white", fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, margin: 0 }}>{viewingBusiness.businessName}</p>
                  <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, margin: 0 }}>Category: {viewingBusiness.category} | Package: {viewingBusiness.sponsorshipPackage}</p>
                </div>
              </div>
              <button onClick={() => setViewingBusiness(null)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.7)", cursor: "pointer" }}><X size={22} /></button>
            </div>

            <div style={{ padding: "28px 28px" }}>
              <DetailSection title="Owner and Business Info" items={[
                ["Business Name", viewingBusiness.businessName], ["Owner Name", viewingBusiness.ownerName],
                ["Category", viewingBusiness.category], ["Sponsorship Package", viewingBusiness.sponsorshipPackage],
                ["Description", viewingBusiness.description], ["Products/Services", viewingBusiness.productsServices],
                ["Discount Offer for Members", viewingBusiness.discountOffer || "None"],
              ]} />

              <DetailSection title="Contact Info and Links" items={[
                ["Phone", viewingBusiness.phone], ["WhatsApp", viewingBusiness.whatsapp],
                ["Email", viewingBusiness.email], ["Website", viewingBusiness.website || "—"],
                ["Social Links", viewingBusiness.socialLinks || "—"],
                ["City", viewingBusiness.city], ["Address", viewingBusiness.address || "—"],
              ]} />

              {/* Payment Status Dropdown */}
              <div style={{ marginBottom: 24, backgroundColor: "#fcf8f0", padding: "16px 20px", borderRadius: 10, border: `1px solid rgba(200,160,74,0.2)` }}>
                <p style={{ color: GREEN, fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", margin: "0 0 12px 0" }}>Payment Verification</p>
                <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
                  <div>
                    <label style={{ display: "block", fontSize: 12, color: "#666", marginBottom: 4 }}>Verify Payment Status</label>
                    <select 
                      value={viewingBusiness.paymentStatus} 
                      onChange={(e) => setBusinessPaymentStatus(viewingBusiness.id, e.target.value as PaymentStatus)}
                      style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid #ddd", fontSize: 13, fontFamily: "'Poppins', sans-serif" }}
                    >
                      <option value="pending">Pending</option>
                      <option value="received">Received</option>
                      <option value="verified">Verified</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </div>
                  {viewingBusiness.paymentProofUrl && (
                    <div>
                      <p style={{ fontSize: 12, color: "#666", margin: "0 0 4px 0" }}>Receipt / Transfer Proof</p>
                      <a onClick={(e) => { e.preventDefault(); setZoomImage(viewingBusiness.paymentProofUrl || null); }} href="#" style={{ cursor: "pointer", display: "inline-block" }}>
                        <img src={viewingBusiness.paymentProofUrl} alt="Receipt Proof" style={{ height: 60, borderRadius: 6, border: "1px solid #ddd", display: "block" }} />
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* Admin note */}
              {viewingBusiness.adminNote && (
                <div style={{ marginTop: 20, padding: "12px 16px", backgroundColor: "#fdf2f2", borderRadius: 8, border: "1px solid rgba(185,28,28,0.1)", marginBottom: 20 }}>
                  <p style={{ color: "#b91c1c", fontSize: 12, fontWeight: 700, marginBottom: 4 }}>Rejection Note</p>
                  <p style={{ color: "#555", fontSize: 13, margin: 0 }}>{viewingBusiness.adminNote}</p>
                </div>
              )}

              {/* Additional Photos */}
              {viewingBusiness.additionalPhotos && viewingBusiness.additionalPhotos.length > 0 && (
                <div style={{ marginTop: 20, marginBottom: 20 }}>
                  <p style={{ color: GREEN, fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 12 }}>Additional Business Photos</p>
                  <div style={{ display: "flex", gap: 12, overflowX: "auto", paddingBottom: 8 }}>
                    {viewingBusiness.additionalPhotos.map((src, i) => (
                      <a key={i} onClick={(e) => { e.preventDefault(); setZoomImage(src); }} href="#" style={{ cursor: "pointer", flexShrink: 0 }}>
                        <img src={src} alt="" style={{ width: 120, height: 90, objectFit: "cover", borderRadius: 8, border: "1px solid #e5e7eb" }} />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
                {viewingBusiness.status === "pending" && (
                  <>
                    <button onClick={() => { approveBusiness(viewingBusiness.id); setViewingBusiness(null); }} style={{ backgroundColor: "#15803d", color: "white", border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 700, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
                      <UserCheck size={14} /> Approve listing
                    </button>
                    <button onClick={() => { setSelectedBusiness(viewingBusiness); setViewingBusiness(null); setBusinessRejectReason(""); }} style={{ backgroundColor: "#b91c1c", color: "white", border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 700, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
                      <UserX size={14} /> Reject listing
                    </button>
                  </>
                )}
                <button onClick={() => setViewingBusiness(null)} style={{ backgroundColor: "#f0f0f0", color: "#444", border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Reject business modal ── */}
      {selectedBusiness && (
        <div style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.5)", zIndex: 600, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
          <div style={{ backgroundColor: "white", borderRadius: 14, padding: 32, width: "100%", maxWidth: 460, boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }}>
            <h3 style={{ color: "#b91c1c", fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Reject Business Listing</h3>
            <p style={{ color: "#555", fontSize: 14, marginBottom: 16 }}>Rejecting: <strong>{selectedBusiness.businessName}</strong></p>
            <label style={{ display: "block", color: GREEN, fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Reason for rejection</label>
            <textarea rows={3} value={businessRejectReason} onChange={(e) => setBusinessRejectReason(e.target.value)} placeholder="e.g. Invalid payment proof, inappropriate details..."
              style={{ width: "100%", padding: "10px 14px", border: "1px solid rgba(26,77,46,0.2)", borderRadius: 7, fontSize: 14, resize: "vertical", boxSizing: "border-box", fontFamily: "'Lato', sans-serif", marginBottom: 20 }} />
            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={() => rejectBusiness(selectedBusiness.id)} style={{ flex: 1, backgroundColor: "#b91c1c", color: "white", border: "none", borderRadius: 8, padding: "11px 0", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>Confirm Rejection</button>
              <button onClick={() => setSelectedBusiness(null)} style={{ flex: 1, backgroundColor: "#f0f0f0", color: "#444", border: "none", borderRadius: 8, padding: "11px 0", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Matrimonial detail modal ── */}
      {viewingMatrimonial && (
        <div style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.55)", zIndex: 600, display: "flex", alignItems: "center", justifyContent: "center", padding: 16, overflowY: "auto" }}>
          <div style={{ backgroundColor: "white", borderRadius: 16, width: "100%", maxWidth: 720, maxHeight: "92vh", overflowY: "auto", boxShadow: "0 24px 64px rgba(0,0,0,0.22)" }}>
            <div style={{ backgroundColor: GREEN, padding: "20px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", borderRadius: "16px 16px 0 0" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 52, height: 52, borderRadius: "50%", backgroundColor: GOLD, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {viewingMatrimonial.photoUrl ? (
                    <div onClick={() => setZoomImage(viewingMatrimonial.photoUrl || null)} style={{ cursor: "pointer", width: "100%", height: "100%" }}>
                      <img src={viewingMatrimonial.photoUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} />
                    </div>
                  ) : (
                    <Heart size={24} color={GREEN} />
                  )}
                </div>
                <div>
                  <p style={{ color: "white", fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, margin: 0 }}>{viewingMatrimonial.name}</p>
                  <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, margin: 0 }}>Matrimonial Candidate ({viewingMatrimonial.gender}, {viewingMatrimonial.age} Years)</p>
                </div>
              </div>
              <button onClick={() => setViewingMatrimonial(null)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.7)", cursor: "pointer" }}><X size={22} /></button>
            </div>

            <div style={{ padding: "28px 28px" }}>
              <DetailSection title="Candidate Details" items={[
                ["Full Name", viewingMatrimonial.name], ["Gender", viewingMatrimonial.gender],
                ["Age", viewingMatrimonial.age], ["City", viewingMatrimonial.city],
                ["Education", viewingMatrimonial.education], ["Profession", viewingMatrimonial.profession],
              ]} />

              <DetailSection title="Proposal and Requirements" items={[
                ["Family Background", viewingMatrimonial.familyBackground || "—"],
                ["Partner Requirements", viewingMatrimonial.requirements || "—"],
                ["Contact No / WhatsApp", viewingMatrimonial.contact],
              ]} />

              {/* WhatsApp direct-action */}
              {viewingMatrimonial.contact && (
                <div style={{ marginBottom: 24 }}>
                  <a
                    href={`https://wa.me/${viewingMatrimonial.contact.replace(/\D/g, "")}`}
                    target="_blank" rel="noreferrer"
                    style={{ display: "inline-flex", alignItems: "center", gap: 8, backgroundColor: "#25D366", color: "white", padding: "9px 18px", borderRadius: 8, fontSize: 13, fontWeight: 700, textDecoration: "none" }}
                  >
                    <MessageCircle size={15} /> Contact Candidate via WhatsApp
                  </a>
                </div>
              )}

              {/* Payment Status Dropdown */}
              <div style={{ marginBottom: 24, backgroundColor: "#fcf8f0", padding: "16px 20px", borderRadius: 10, border: `1px solid rgba(200,160,74,0.2)` }}>
                <p style={{ color: GREEN, fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", margin: "0 0 12px 0" }}>Payment Verification</p>
                <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
                  <div>
                    <label style={{ display: "block", fontSize: 12, color: "#666", marginBottom: 4 }}>Verify Payment Status</label>
                    <select 
                      value={viewingMatrimonial.paymentStatus} 
                      onChange={(e) => setMatrimonialPaymentStatus(viewingMatrimonial.id, e.target.value as MatrimonialPaymentStatus)}
                      style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid #ddd", fontSize: 13, fontFamily: "'Poppins', sans-serif" }}
                    >
                      <option value="pending">Pending</option>
                      <option value="received">Received</option>
                      <option value="verified">Verified</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </div>
                  {viewingMatrimonial.paymentProofUrl && (
                    <div>
                      <p style={{ fontSize: 12, color: "#666", margin: "0 0 4px 0" }}>Receipt / Transfer Proof</p>
                      <a onClick={(e) => { e.preventDefault(); setZoomImage(viewingMatrimonial.paymentProofUrl || null); }} href="#" style={{ cursor: "pointer", display: "inline-block" }}>
                        <img src={viewingMatrimonial.paymentProofUrl} alt="Receipt Proof" style={{ height: 60, borderRadius: 6, border: "1px solid #ddd", display: "block" }} />
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* Admin note */}
              {viewingMatrimonial.adminNote && (
                <div style={{ marginTop: 20, padding: "12px 16px", backgroundColor: "#fdf2f2", borderRadius: 8, border: "1px solid rgba(185,28,28,0.1)", marginBottom: 20 }}>
                  <p style={{ color: "#b91c1c", fontSize: 12, fontWeight: 700, marginBottom: 4 }}>Rejection Note</p>
                  <p style={{ color: "#555", fontSize: 13, margin: 0 }}>{viewingMatrimonial.adminNote}</p>
                </div>
              )}

              {/* Additional Photos */}
              {viewingMatrimonial.additionalPhotos && viewingMatrimonial.additionalPhotos.length > 0 && (
                <div style={{ marginTop: 20, marginBottom: 20 }}>
                  <p style={{ color: GREEN, fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 12 }}>Additional Candidate Photos</p>
                  <div style={{ display: "flex", gap: 12, overflowX: "auto", paddingBottom: 8 }}>
                    {viewingMatrimonial.additionalPhotos.map((src, i) => (
                      <a key={i} onClick={(e) => { e.preventDefault(); setZoomImage(src); }} href="#" style={{ cursor: "pointer", flexShrink: 0 }}>
                        <img src={src} alt="" style={{ width: 120, height: 90, objectFit: "cover", borderRadius: 8, border: "1px solid #e5e7eb" }} />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
                {viewingMatrimonial.status === "pending" && (
                  <>
                    <button onClick={() => { approveMatrimonial(viewingMatrimonial.id); setViewingMatrimonial(null); }} style={{ backgroundColor: "#15803d", color: "white", border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 700, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
                      <UserCheck size={14} /> Approve Submission
                    </button>
                    <button onClick={() => { setSelectedMatrimonial(viewingMatrimonial); setViewingMatrimonial(null); setMatrimonialRejectReason(""); }} style={{ backgroundColor: "#b91c1c", color: "white", border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 700, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
                      <UserX size={14} /> Reject Submission
                    </button>
                  </>
                )}
                <button onClick={() => setViewingMatrimonial(null)} style={{ backgroundColor: "#f0f0f0", color: "#444", border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Reject matrimonial modal ── */}
      {selectedMatrimonial && (
        <div style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.5)", zIndex: 600, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
          <div style={{ backgroundColor: "white", borderRadius: 14, padding: 32, width: "100%", maxWidth: 460, boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }}>
            <h3 style={{ color: "#b91c1c", fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Reject Matrimonial Submission</h3>
            <p style={{ color: "#555", fontSize: 14, marginBottom: 16 }}>Rejecting: <strong>{selectedMatrimonial.name}</strong></p>
            <label style={{ display: "block", color: GREEN, fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Reason for rejection</label>
            <textarea rows={3} value={matrimonialRejectReason} onChange={(e) => setMatrimonialRejectReason(e.target.value)} placeholder="e.g. Incomplete information, invalid receipt..."
              style={{ width: "100%", padding: "10px 14px", border: "1px solid rgba(26,77,46,0.2)", borderRadius: 7, fontSize: 14, resize: "vertical", boxSizing: "border-box", fontFamily: "'Lato', sans-serif", marginBottom: 20 }} />
            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={() => rejectMatrimonial(selectedMatrimonial.id)} style={{ flex: 1, backgroundColor: "#b91c1c", color: "white", border: "none", borderRadius: 8, padding: "11px 0", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>Confirm Rejection</button>
              <button onClick={() => setSelectedMatrimonial(null)} style={{ flex: 1, backgroundColor: "#f0f0f0", color: "#444", border: "none", borderRadius: 8, padding: "11px 0", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* ── News form modal ── */}
      {showNewsForm && (
        <FormModal title={editingNews ? "Edit Article" : "Add Article"} onClose={() => setShowNewsForm(false)} onSubmit={submitNews} err={newsErr} maxWidth={800}>
          <FormField label="Headline *" type="text" value={newsForm.title} onChange={(v) => setNewsForm((f) => ({ ...f, title: v }))} placeholder="News headline..." />
          <FormField label="Date" type="date" value={newsForm.date} onChange={(v) => setNewsForm((f) => ({ ...f, date: v }))} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <label style={{ display: "block", color: GREEN, fontSize: 13, fontWeight: 700, marginBottom: 6 }}>Category</label>
              <select value={newsForm.category} onChange={(e) => setNewsForm((f) => ({ ...f, category: e.target.value }))} style={selectStyle}>
                {["Announcement", "Education", "Welfare", "Organisation", "Overseas"].map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: "block", color: GREEN, fontSize: 13, fontWeight: 700, marginBottom: 6 }}>Status</label>
              <select value={newsForm.status} onChange={(e) => setNewsForm((f) => ({ ...f, status: e.target.value as ContentStatus }))} style={selectStyle}>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>
          <div style={{ marginTop: 16 }}>
            <label style={{ display: "block", color: GREEN, fontSize: 13, fontWeight: 700, marginBottom: 6 }}>Content *</label>
            <RichTextEditor value={newsForm.body} onChange={(v) => setNewsForm((f) => ({ ...f, body: v }))} placeholder="Full article content..." />
          </div>
          <div style={{ marginTop: 16 }}>
            <MultiImageUpload
              label="Article Photos (Optional)"
              images={newsForm.images || []}
              onChange={(imgs) => setNewsForm((f) => ({ ...f, images: imgs }))}
            />
          </div>

          {/* Live Preview Panel */}
          <div style={{ marginTop: 24, padding: 20, backgroundColor: "#fdfbf7", border: `1px solid rgba(200, 160, 74, 0.3)`, borderRadius: 10 }}>
            <p style={{ color: GOLD, fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", margin: "0 0 12px 0" }}>Live Article Preview</p>
            <div style={{ backgroundColor: "white", padding: 24, borderRadius: 8, border: "1px solid #eee" }}>
              <span style={{ backgroundColor: "#f0f7f3", color: GREEN, fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 8 }}>{newsForm.category}</span>
              <h2 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, marginTop: 10, marginBottom: 8 }}>{newsForm.title || "Untitled Article"}</h2>
              <p style={{ color: "#888", fontSize: 12, marginBottom: 16 }}>{new Date(newsForm.date).toLocaleDateString()} · Status: <span style={{ textTransform: "capitalize", fontWeight: 600 }}>{newsForm.status}</span></p>
              <div 
                style={{ fontSize: 14, color: "#333", lineHeight: 1.7 }}
                dangerouslySetInnerHTML={{ __html: newsForm.body || "<em>No content yet. Start typing...</em>" }}
              />
              {newsForm.images && newsForm.images.length > 0 && (
                <div style={{ display: "flex", gap: 10, marginTop: 16, overflowX: "auto", paddingBottom: 6 }}>
                  {newsForm.images.map((src, i) => (
                    <img key={i} src={src} alt="" style={{ height: 80, width: 110, objectFit: "cover", borderRadius: 6, border: "1px solid #ddd" }} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </FormModal>
      )}

      {/* ── Event form modal ── */}
      {showEventForm && (
        <FormModal title={editingEvent ? "Edit Event" : "Add Event"} onClose={() => setShowEventForm(false)} onSubmit={submitEvent} err={eventErr} maxWidth={800}>
          <FormField label="Event Title *" type="text" value={eventForm.title} onChange={(v) => setEventForm((f) => ({ ...f, title: v }))} placeholder="Event name..." />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <FormField label="Date *" type="date" value={eventForm.date} onChange={(v) => setEventForm((f) => ({ ...f, date: v }))} />
            <FormField label="Time" type="text" value={eventForm.time} onChange={(v) => setEventForm((f) => ({ ...f, time: v }))} placeholder="e.g. 10:00 AM" />
          </div>
          <FormField label="Location *" type="text" value={eventForm.location} onChange={(v) => setEventForm((f) => ({ ...f, location: v }))} placeholder="Venue name, city..." />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <label style={{ display: "block", color: GREEN, fontSize: 13, fontWeight: 700, marginBottom: 6 }}>Category</label>
              <select value={eventForm.category} onChange={(e) => setEventForm((f) => ({ ...f, category: e.target.value }))} style={selectStyle}>
                {["Meeting", "Welfare", "Election", "Education", "Convention"].map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: "block", color: GREEN, fontSize: 13, fontWeight: 700, marginBottom: 6 }}>Status</label>
              <select value={eventForm.status} onChange={(e) => setEventForm((f) => ({ ...f, status: e.target.value as ContentStatus }))} style={selectStyle}>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>
          <div style={{ marginTop: 16 }}>
            <label style={{ display: "block", color: GREEN, fontSize: 13, fontWeight: 700, marginBottom: 6 }}>Description</label>
            <RichTextEditor value={eventForm.desc} onChange={(v) => setEventForm((f) => ({ ...f, desc: v }))} placeholder="Event details..." />
          </div>
          <div style={{ marginTop: 16 }}>
            <MultiImageUpload
              label="Event Photos (Optional)"
              images={eventForm.images || []}
              onChange={(imgs) => setEventForm((f) => ({ ...f, images: imgs }))}
            />
          </div>

          {/* Live Preview Panel */}
          <div style={{ marginTop: 24, padding: 20, backgroundColor: "#fdfbf7", border: `1px solid rgba(200, 160, 74, 0.3)`, borderRadius: 10 }}>
            <p style={{ color: GOLD, fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", margin: "0 0 12px 0" }}>Live Event Preview</p>
            <div style={{ backgroundColor: "white", padding: 24, borderRadius: 8, border: "1px solid #eee" }}>
              <span style={{ backgroundColor: "#f0f7f3", color: GREEN, fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 8 }}>{eventForm.category}</span>
              <h2 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, marginTop: 10, marginBottom: 8 }}>{eventForm.title || "Untitled Event"}</h2>
              <p style={{ color: "#666", fontSize: 13, marginBottom: 12 }}>
                <strong>Date:</strong> {eventForm.date || "—"} | <strong>Time:</strong> {eventForm.time || "—"}<br/>
                <strong>Location:</strong> {eventForm.location || "—"}
              </p>
              <div 
                style={{ fontSize: 14, color: "#333", lineHeight: 1.7 }}
                dangerouslySetInnerHTML={{ __html: eventForm.desc || "<em>No description yet.</em>" }}
              />
              {eventForm.images && eventForm.images.length > 0 && (
                <div style={{ display: "flex", gap: 10, marginTop: 16, overflowX: "auto", paddingBottom: 6 }}>
                  {eventForm.images.map((src, i) => (
                    <img key={i} src={src} alt="" style={{ height: 80, width: 110, objectFit: "cover", borderRadius: 6, border: "1px solid #ddd" }} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </FormModal>
      )}

      {/* ── New Tabs ── */}
      {tab === "settings" && <SettingsTab />}
      {tab === "overseas" && <OverseasTab />}
      {tab === "media" && <MediaTab />}
      {tab === "leadership" && <LeadershipTab />}
      {tab === "analytics" && <AnalyticsTab />}

      {tab === "messages" && (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
            <h2 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, margin: 0 }}>Message Requests</h2>
          </div>
          {/* Filters */}
          <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
            {(["all", "unread", "resolved"] as const).map((s) => (
              <button key={s} onClick={() => setMessageStatusFilter(s)} style={{ padding: "5px 14px", borderRadius: 20, border: `1px solid ${messageStatusFilter === s ? GREEN : "#ddd"}`, cursor: "pointer", backgroundColor: messageStatusFilter === s ? GREEN : "white", color: messageStatusFilter === s ? "white" : "#555", fontSize: 12, fontWeight: 600, textTransform: "capitalize" }}>
                {s} <span style={{ opacity: 0.7 }}>({s === "all" ? messages.length : messages.filter((m) => m.status === s).length})</span>
              </button>
            ))}
            <div style={{ width: 1, backgroundColor: "#ddd", margin: "0 8px" }} />
            {(["all", "contact", "forgot_password"] as const).map((t) => (
              <button key={t} onClick={() => setMessageFilter(t)} style={{ padding: "5px 14px", borderRadius: 20, border: `1px solid ${messageFilter === t ? GOLD : "#ddd"}`, cursor: "pointer", backgroundColor: messageFilter === t ? GOLD : "white", color: messageFilter === t ? "white" : "#555", fontSize: 12, fontWeight: 600, textTransform: "capitalize" }}>
                {t.replace("_", " ")}
              </button>
            ))}
          </div>

          {paginatedMessages.data.length === 0 && <div style={{ textAlign: "center", padding: "64px 0", color: "#999", fontSize: 15 }}>No messages found.</div>}

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 }}>
            {paginatedMessages.data.map((msg) => (
              <div key={msg.id} style={{ backgroundColor: "white", borderRadius: 12, padding: 24, boxShadow: "0 2px 14px rgba(0,0,0,0.05)", borderLeft: `4px solid ${msg.status === "unread" ? "#ef4444" : "#10b981"}`, display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                  <div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 4 }}>
                      <h4 style={{ margin: 0, color: GREEN, fontSize: 16 }}>{msg.name}</h4>
                      <span style={{ fontSize: 10, backgroundColor: msg.type === "contact" ? "#e0f2fe" : "#fef08a", color: msg.type === "contact" ? "#0284c7" : "#a16207", padding: "2px 8px", borderRadius: 12, fontWeight: 700, textTransform: "uppercase" }}>{msg.type.replace("_", " ")}</span>
                      {msg.status === "unread" && <span style={{ fontSize: 10, backgroundColor: "#fee2e2", color: "#b91c1c", padding: "2px 8px", borderRadius: 12, fontWeight: 700 }}>Unread</span>}
                    </div>
                    <a href={`mailto:${msg.email}`} style={{ color: "#666", fontSize: 13, display: "flex", alignItems: "center", gap: 4, textDecoration: "none" }}><Mail size={12}/> {msg.email}</a>
                    {msg.phone && <a href={`tel:${msg.phone}`} style={{ color: "#666", fontSize: 13, display: "flex", alignItems: "center", gap: 4, textDecoration: "none", marginTop: 4 }}><Phone size={12}/> {msg.phone}</a>}
                  </div>
                  <div style={{ fontSize: 12, color: "#aaa" }}>{new Date(msg.createdAt).toLocaleDateString()}</div>
                </div>
                <div style={{ backgroundColor: "#f9fafb", padding: 16, borderRadius: 8, fontSize: 14, color: "#444", flex: 1, whiteSpace: "pre-wrap", marginBottom: 16 }}>
                  {msg.message}
                </div>
                <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                  {msg.type === "forgot_password" && (
                    <button onClick={() => { setTab("members"); }} style={actionBtn(GOLD)}>Go to Members to Reset</button>
                  )}
                  {msg.status === "unread" ? (
                    <button onClick={() => resolveMessage(msg.id)} style={actionBtn("#10b981")}><CheckCircle size={14}/> Mark Resolved</button>
                  ) : (
                    <button onClick={() => unresolveMessage(msg.id)} style={actionBtn("#6b7280", true)}><Clock size={14}/> Mark Unread</button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {paginatedMessages.totalPages > 0 && (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 32 }}>
              <span style={{ fontSize: 13, color: "#666" }}>Page {messagesPage} of {paginatedMessages.totalPages}</span>
              <div style={{ display: "flex", gap: 8 }}>
                <button disabled={messagesPage === 1} onClick={() => setMessagesPage(p => Math.max(p - 1, 1))} style={actionBtn(GREEN, messagesPage === 1)}><ChevronLeft size={16} /> Prev</button>
                <button disabled={!paginatedMessages.hasMore} onClick={() => setMessagesPage(p => Math.min(p + 1, paginatedMessages.totalPages))} style={actionBtn(GREEN, !paginatedMessages.hasMore)}>Next <ChevronRight size={16} /></button>
              </div>
            </div>
          )}
        </div>
      )}

      </div>

      <style>{`@media (max-width: 900px) { .stats-grid { grid-template-columns: repeat(2,1fr) !important; } } @media (max-width: 500px) { .stats-grid { grid-template-columns: 1fr !important; } }`}</style>
      <ImageModal imageUrl={zoomImage} onClose={() => setZoomImage(null)} />
    </div>
  );
}

// ── Shared form modal ──────────────────────────────────────────────────────────
function FormModal({ title, children, onClose, onSubmit, err, maxWidth = 600 }: { title: string; children: React.ReactNode; onClose: () => void; onSubmit: () => void; err: string; maxWidth?: number; }) {
  return (
    <div style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.55)", zIndex: 600, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div style={{ backgroundColor: "white", borderRadius: 14, padding: 32, width: "100%", maxWidth, maxHeight: "92vh", overflowY: "auto", boxShadow: "0 24px 64px rgba(0,0,0,0.22)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h3 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, margin: 0 }}>{title}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#888" }}><X size={22} /></button>
        </div>
        {err && <p style={{ color: "#b91c1c", fontSize: 13, marginBottom: 12, backgroundColor: "#fee2e2", padding: "8px 12px", borderRadius: 6 }}>{err}</p>}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>{children}</div>
        <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
          <button onClick={onSubmit} style={{ flex: 1, backgroundColor: GREEN, color: "white", border: "none", borderRadius: 8, padding: "12px 0", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "'Lato', sans-serif" }}>Save</button>
          <button onClick={onClose} style={{ flex: 1, backgroundColor: "#f0f0f0", color: "#444", border: "none", borderRadius: 8, padding: "12px 0", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "'Lato', sans-serif" }}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

function FormField({ label, type, value, onChange, placeholder }: { label: string; type: string; value: string; onChange: (v: string) => void; placeholder?: string; }) {
  return (
    <div>
      <label style={{ display: "block", color: GREEN, fontSize: 13, fontWeight: 700, marginBottom: 6 }}>{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        style={{ width: "100%", padding: "10px 14px", border: `1px solid rgba(26,77,46,0.25)`, borderRadius: 7, fontSize: 14, boxSizing: "border-box", fontFamily: "'Lato', sans-serif" }} />
    </div>
  );
}

const selectStyle: React.CSSProperties = { width: "100%", padding: "10px 14px", border: `1px solid rgba(26,77,46,0.25)`, borderRadius: 7, fontSize: 14, fontFamily: "'Lato', sans-serif" };

function DetailSection({ title, badge, items }: { title: string; badge?: string; items: [string, string][] }) {
  const visible = items.filter(([, v]) => v);
  if (!visible.length) return null;
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
        <p style={{ color: GREEN, fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", margin: 0 }}>{title}</p>
        {badge && <span style={{ backgroundColor: "#fef9c3", color: "#854d0e", fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 8 }}>{badge}</span>}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, backgroundColor: "#f8f5ef", borderRadius: 10, padding: "14px 18px" }}>
        {visible.map(([label, val]) => (
          <div key={label}>
            <p style={{ color: "#aaa", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.04em", margin: 0 }}>{label}</p>
            <p style={{ color: "#1a1a1a", fontSize: 13, margin: "3px 0 0", wordBreak: "break-word" }}>{val}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Settings Tab ────────────────────────────────────────────────────────────────
function PDFUploadField({
  label,
  pdfUrl,
  pdfName,
  onUpload,
  onRemove
}: {
  label: string;
  pdfUrl?: string;
  pdfName?: string;
  onUpload: (url: string, name: string) => void;
  onRemove: () => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <label style={{ display: "block", color: GREEN, fontSize: 13, fontWeight: 700 }}>{label}</label>
      <div style={{ border: "1px solid #e5e7eb", borderRadius: 8, padding: 16, backgroundColor: "#f9fafb", display: "flex", flexDirection: "column", gap: 12, minHeight: 90, justifyContent: "center" }}>
        {pdfUrl ? (
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ color: "#15803d", fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", gap: 4 }}>
                <CheckCircle size={14} /> Uploaded
              </span>
              <button 
                type="button" 
                onClick={onRemove} 
                style={{ border: "none", backgroundColor: "transparent", color: "#ef4444", cursor: "pointer", fontSize: 12, fontWeight: 700 }}
              >
                Remove
              </button>
            </div>
            <p style={{ color: "#4b5563", fontSize: 12, margin: 0, fontWeight: 600, wordBreak: "break-all" }}>
              {pdfName || "document.pdf"}
            </p>
          </div>
        ) : (
          <div>
            <p style={{ color: "#9ca3af", fontSize: 12, margin: "0 0 10px 0" }}>No PDF uploaded yet.</p>
            <button 
              type="button" 
              onClick={() => fileInputRef.current?.click()}
              style={{
                backgroundColor: GREEN,
                color: "white",
                border: "none",
                borderRadius: 6,
                padding: "8px 16px",
                fontSize: 12,
                fontWeight: 700,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 6
              }}
            >
              <Upload size={14} /> Choose PDF File
            </button>
            <input 
              ref={fileInputRef}
              type="file" 
              accept=".pdf" 
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = () => onUpload(reader.result as string, file.name);
                  reader.readAsDataURL(file);
                }
              }} 
              style={{ display: "none" }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

function SettingsTab() {
  const [settings, setSettings] = useState(getSiteSettings());
  const [saved, setSaved] = useState(false);
  const handleSave = () => { saveSiteSettings(settings); setSaved(true); setTimeout(() => setSaved(false), 2000); };
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
        <h2 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, margin: 0 }}>
          Site Settings
        </h2>
        <button onClick={handleSave} style={actionBtn(GREEN)}>
          <CheckCircle size={14} /> Save Changes
        </button>
      </div>
      {saved && <div style={{ backgroundColor: "#dcfce7", padding: "12px 16px", borderRadius: 8, marginBottom: 20 }}><p style={{ color: "#15803d", fontSize: 14, margin: 0, fontWeight: 700 }}>✓ Settings updated successfully.</p></div>}
      <div style={{ backgroundColor: "white", padding: 24, borderRadius: 12, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
        <h3 style={{ color: GREEN, fontSize: 16, fontWeight: 700, marginBottom: 16, borderBottom: "1px solid #eee", paddingBottom: 10 }}>Contact Information</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <FormField label="Official WhatsApp Number (Format: 923001234567)" type="text" value={settings.whatsappNumber} onChange={(v) => setSettings({ ...settings, whatsappNumber: v })} />
          <FormField label="Contact Phone" type="text" value={settings.contactPhone} onChange={(v) => setSettings({ ...settings, contactPhone: v })} />
          <FormField label="Contact Email" type="email" value={settings.contactEmail} onChange={(v) => setSettings({ ...settings, contactEmail: v })} />
          <FormField label="Head Office Address" type="text" value={settings.address} onChange={(v) => setSettings({ ...settings, address: v })} />
        </div>
        <h3 style={{ color: GREEN, fontSize: 16, fontWeight: 700, marginTop: 32, marginBottom: 16, borderBottom: "1px solid #eee", paddingBottom: 10 }}>Social Media Links</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <FormField label="Facebook URL" type="url" value={settings.facebookUrl} onChange={(v) => setSettings({ ...settings, facebookUrl: v })} />
          <FormField label="Twitter URL" type="url" value={settings.twitterUrl} onChange={(v) => setSettings({ ...settings, twitterUrl: v })} />
          <FormField label="Instagram URL" type="url" value={settings.instagramUrl} onChange={(v) => setSettings({ ...settings, instagramUrl: v })} />
          <FormField label="LinkedIn URL" type="url" value={settings.linkedinUrl} onChange={(v) => setSettings({ ...settings, linkedinUrl: v })} />
        </div>

        <h3 style={{ color: GREEN, fontSize: 16, fontWeight: 700, marginTop: 32, marginBottom: 16, borderBottom: "1px solid #eee", paddingBottom: 10 }}>Constitution and PDF Documents</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20, marginBottom: 32 }}>
          <PDFUploadField 
            label="Constitution PDF" 
            pdfUrl={settings.constitutionPdfUrl} 
            pdfName={settings.constitutionPdfName} 
            onUpload={(url, name) => setSettings({ ...settings, constitutionPdfUrl: url, constitutionPdfName: name })}
            onRemove={() => setSettings({ ...settings, constitutionPdfUrl: "", constitutionPdfName: "" })}
          />

          <PDFUploadField 
            label="Memorandum of Association PDF" 
            pdfUrl={settings.memorandumPdfUrl} 
            pdfName={settings.memorandumPdfName} 
            onUpload={(url, name) => setSettings({ ...settings, memorandumPdfUrl: url, memorandumPdfName: name })}
            onRemove={() => setSettings({ ...settings, memorandumPdfUrl: "", memorandumPdfName: "" })}
          />

          <PDFUploadField 
            label="Rules and Regulations PDF" 
            pdfUrl={settings.rulesPdfUrl} 
            pdfName={settings.rulesPdfName} 
            onUpload={(url, name) => setSettings({ ...settings, rulesPdfUrl: url, rulesPdfName: name })}
            onRemove={() => setSettings({ ...settings, rulesPdfUrl: "", rulesPdfName: "" })}
          />
        </div>

        <h3 style={{ color: GREEN, fontSize: 16, fontWeight: 700, marginTop: 32, marginBottom: 16, borderBottom: "1px solid #eee", paddingBottom: 10 }}>Home Page Slider Images</h3>
        <MultiImageUpload label="Upload Slider Images" images={settings.heroSlides || []} onChange={(imgs) => setSettings({ ...settings, heroSlides: imgs })} />
        
        <h3 style={{ color: GREEN, fontSize: 16, fontWeight: 700, marginTop: 40, marginBottom: 16, borderBottom: "1px solid #eee", paddingBottom: 10, display: "flex", alignItems: "center", gap: 8 }}>
          <DollarSign size={18} /> Payment Methods
        </h3>
        <p style={{ color: "#666", fontSize: 13, marginBottom: 16 }}>Configure bank accounts and digital wallets for members to pay fees. These will be shown on the registration page.</p>
        
        <div style={{ display: "grid", gap: 16, marginBottom: 20 }}>
          {(settings.paymentMethods || []).map((method, idx) => (
            <div key={method.id} style={{ border: "1px solid #eee", borderRadius: 8, padding: 16, position: "relative", backgroundColor: "#fcfcfc" }}>
              <button 
                onClick={() => setSettings({ ...settings, paymentMethods: settings.paymentMethods!.filter((_, i) => i !== idx) })}
                style={{ position: "absolute", top: 12, right: 12, background: "none", border: "none", cursor: "pointer", color: "#ef4444" }}
                title="Remove Method"
              >
                <Trash2 size={16} />
              </button>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginTop: 8 }}>
                <FormField label="Bank/Wallet Name" type="text" value={method.bankName} onChange={(v) => {
                  const newMethods = [...(settings.paymentMethods || [])];
                  newMethods[idx].bankName = v;
                  setSettings({ ...settings, paymentMethods: newMethods });
                }} />
                <FormField label="Account Title" type="text" value={method.accountTitle} onChange={(v) => {
                  const newMethods = [...(settings.paymentMethods || [])];
                  newMethods[idx].accountTitle = v;
                  setSettings({ ...settings, paymentMethods: newMethods });
                }} />
                <FormField label="Account No / IBAN" type="text" value={method.accountNo} onChange={(v) => {
                  const newMethods = [...(settings.paymentMethods || [])];
                  newMethods[idx].accountNo = v;
                  setSettings({ ...settings, paymentMethods: newMethods });
                }} />
              </div>
            </div>
          ))}
          <button 
            onClick={() => setSettings({ 
              ...settings, 
              paymentMethods: [...(settings.paymentMethods || []), { id: `p_${Date.now()}`, bankName: "New Bank", accountTitle: "", accountNo: "" }]
            })}
            style={{ ...actionBtn(GREEN, true), width: "fit-content", padding: "8px 16px" }}
          >
            <Plus size={14} /> Add Payment Method
          </button>
        </div>

        <h3 style={{ color: GREEN, fontSize: 16, fontWeight: 700, marginTop: 40, marginBottom: 16, borderBottom: "1px solid #eee", paddingBottom: 10, display: "flex", alignItems: "center", gap: 8 }}>
          <Crown size={18} /> Membership Pricing and Tiers
        </h3>
        <p style={{ color: "#666", fontSize: 13, marginBottom: 16 }}>Configure the pricing and benefits for each membership tier. Do not change the "Internal ID" unless necessary.</p>
        
        <div style={{ display: "grid", gap: 16 }}>
          {(settings.membershipTiers || []).map((tier, idx) => (
            <div key={tier.id} style={{ border: "1px solid #eee", borderRadius: 8, padding: 16, position: "relative", backgroundColor: "#fcfcfc" }}>
              <button 
                onClick={() => setSettings({ ...settings, membershipTiers: settings.membershipTiers!.filter((_, i) => i !== idx) })}
                style={{ position: "absolute", top: 12, right: 12, background: "none", border: "none", cursor: "pointer", color: "#ef4444" }}
                title="Remove Tier"
              >
                <Trash2 size={16} />
              </button>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginTop: 8 }}>
                <FormField label="Internal ID (e.g. ordinary, life)" type="text" value={tier.type} onChange={(v) => {
                  const newTiers = [...(settings.membershipTiers || [])];
                  newTiers[idx].type = v;
                  setSettings({ ...settings, membershipTiers: newTiers });
                }} />
                <FormField label="Display Name" type="text" value={tier.name} onChange={(v) => {
                  const newTiers = [...(settings.membershipTiers || [])];
                  newTiers[idx].name = v;
                  setSettings({ ...settings, membershipTiers: newTiers });
                }} />
                <FormField label="Pricing (e.g. Rs. 500 / year)" type="text" value={tier.fee} onChange={(v) => {
                  const newTiers = [...(settings.membershipTiers || [])];
                  newTiers[idx].fee = v;
                  setSettings({ ...settings, membershipTiers: newTiers });
                }} />
              </div>
              <div style={{ marginTop: 12 }}>
                <FormField label="Benefits Description" type="text" value={tier.description} onChange={(v) => {
                  const newTiers = [...(settings.membershipTiers || [])];
                  newTiers[idx].description = v;
                  setSettings({ ...settings, membershipTiers: newTiers });
                }} />
              </div>
            </div>
          ))}
          <button 
            onClick={() => setSettings({ 
              ...settings, 
              membershipTiers: [...(settings.membershipTiers || []), { id: `t_${Date.now()}`, type: "new_tier", name: "New Tier", fee: "Free", description: "" }]
            })}
            style={{ ...actionBtn(GREEN, true), width: "fit-content", padding: "8px 16px", marginTop: 8 }}
          >
            <Plus size={14} /> Add Membership Tier
          </button>
        </div>

        <h3 style={{ color: GREEN, fontSize: 16, fontWeight: 700, marginTop: 40, marginBottom: 16, borderBottom: "1px solid #eee", paddingBottom: 10, display: "flex", alignItems: "center", gap: 8 }}>
          <Star size={18} /> Matrimonial Packages
        </h3>
        <p style={{ color: "#666", fontSize: 13, marginBottom: 16 }}>Configure the pricing and features for Matrimonial profiles. Featured packages will appear at the top of the directory with a VIP badge.</p>
        
        <div style={{ display: "grid", gap: 16 }}>
          {(settings.matrimonialPackages || []).map((pkg, idx) => (
            <div key={pkg.id} style={{ border: "1px solid #eee", borderRadius: 8, padding: 16, position: "relative", backgroundColor: "#fcfcfc" }}>
              <button 
                onClick={() => setSettings({ ...settings, matrimonialPackages: settings.matrimonialPackages!.filter((_, i) => i !== idx) })}
                style={{ position: "absolute", top: 12, right: 12, background: "none", border: "none", cursor: "pointer", color: "#ef4444" }}
                title="Remove Package"
              >
                <Trash2 size={16} />
              </button>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginTop: 8 }}>
                <FormField label="Display Name (e.g. Featured Listing)" type="text" value={pkg.name} onChange={(v) => {
                  const newPkgs = [...(settings.matrimonialPackages || [])];
                  newPkgs[idx].name = v;
                  setSettings({ ...settings, matrimonialPackages: newPkgs });
                }} />
                <FormField label="Pricing (e.g. Rs. 2,000 once)" type="text" value={pkg.fee} onChange={(v) => {
                  const newPkgs = [...(settings.matrimonialPackages || [])];
                  newPkgs[idx].fee = v;
                  setSettings({ ...settings, matrimonialPackages: newPkgs });
                }} />
                <div style={{ display: "flex", alignItems: "flex-end" }}>
                  <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 14, color: "#333", fontWeight: 600, paddingBottom: 8 }}>
                    <input 
                      type="checkbox" 
                      checked={pkg.isFeatured}
                      onChange={(e) => {
                        const newPkgs = [...(settings.matrimonialPackages || [])];
                        newPkgs[idx].isFeatured = e.target.checked;
                        setSettings({ ...settings, matrimonialPackages: newPkgs });
                      }} 
                      style={{ width: 16, height: 16, accentColor: GOLD }}
                    />
                    Is Featured (VIP Badge)?
                  </label>
                </div>
              </div>
              <div style={{ marginTop: 12 }}>
                <FormField label="Package Description" type="text" value={pkg.description} onChange={(v) => {
                  const newPkgs = [...(settings.matrimonialPackages || [])];
                  newPkgs[idx].description = v;
                  setSettings({ ...settings, matrimonialPackages: newPkgs });
                }} />
              </div>
            </div>
          ))}
          <button 
            onClick={() => setSettings({ 
              ...settings, 
              matrimonialPackages: [...(settings.matrimonialPackages || []), { id: `mp_${Date.now()}`, name: "New Package", fee: "Rs. 0 once", description: "", isFeatured: false }]
            })}
            style={{ ...actionBtn(GREEN, true), width: "fit-content", padding: "8px 16px", marginTop: 8 }}
          >
            <Plus size={14} /> Add Matrimonial Package
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Overseas Tab ──────────────────────────────────────────────────────────────
function OverseasTab() {
  const [chapters, setChapters] = useState(getOverseasChapters());
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<OverseasChapter, "id">>({ country: "", flag: "", city: "", established: "", coordinator: "", phone: "", email: "", members: 0 });

  const persist = (c: OverseasChapter[]) => { setChapters(c); saveOverseasChapters(c); };
  const submit = () => {
    if (editingId) persist(chapters.map(c => c.id === editingId ? { ...form, id: editingId } : c));
    else persist([...chapters, { ...form, id: Date.now().toString() }]);
    setShowForm(false);
  };
  const del = (id: string) => { if (confirm("Delete chapter?")) persist(chapters.filter(c => c.id !== id)); };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
        <h2 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, margin: 0 }}>
          Overseas Chapters <span style={{ color: "#aaa", fontSize: 16, fontWeight: 400 }}>({chapters.length})</span>
        </h2>
        <button onClick={() => { setEditingId(null); setForm({ country: "", flag: "", city: "", established: "", coordinator: "", phone: "", email: "", members: 0 }); setShowForm(true); }} style={actionBtn(GREEN)}>
          <Plus size={14} /> Add Chapter
        </button>
      </div>
      <div style={{ backgroundColor: "white", borderRadius: 12, overflow: "auto", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "'Lato', sans-serif", minWidth: 900 }}>
          <thead>
            <tr style={{ backgroundColor: "#f8f5ef" }}>
              {["Chapter", "Location", "Coordinator", "Contact", "Members", "Actions"].map((h) => (
                <th key={h} style={{ padding: "14px 16px", textAlign: "left", fontSize: 12, fontWeight: 700, color: "#888", letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {chapters.length === 0 ? (
              <tr><td colSpan={6} style={{ padding: "40px 14px", textAlign: "center", color: "#888" }}>No overseas chapters found.</td></tr>
            ) : chapters.map((c, i) => (
              <tr key={c.id} style={{ borderTop: "1px solid #f5f5f5", backgroundColor: i % 2 === 0 ? "white" : "#fafafa" }}>
                <td style={{ padding: "14px 16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ fontSize: 24 }}>{c.flag}</div>
                    <div>
                      <p style={{ color: GREEN, fontSize: 13, fontWeight: 700, margin: 0 }}>{c.country}</p>
                      <p style={{ color: "#aaa", fontSize: 11, margin: "2px 0 0" }}>Est. {c.established}</p>
                    </div>
                  </div>
                </td>
                <td style={{ padding: "14px 16px", fontSize: 12, color: "#555" }}>{c.city}</td>
                <td style={{ padding: "14px 16px", fontSize: 12, color: "#444", fontWeight: 600 }}>{c.coordinator}</td>
                <td style={{ padding: "14px 16px" }}>
                  <p style={{ fontSize: 11, color: "#555", margin: 0 }}>{c.phone}</p>
                  <p style={{ fontSize: 11, color: "#888", margin: "2px 0 0" }}>{c.email}</p>
                </td>
                <td style={{ padding: "14px 16px", fontSize: 12, color: "#555" }}>
                  <span style={{ backgroundColor: "#f0f7f3", color: GREEN, padding: "2px 8px", borderRadius: 10, fontWeight: 700 }}>{c.members}</span>
                </td>
                <td style={{ padding: "14px 16px" }}>
                  <div style={{ display: "flex", gap: 5 }}>
                    <button onClick={() => { setEditingId(c.id); setForm(c); setShowForm(true); }} style={actionBtn("#6b7280")} title="Edit"><Edit2 size={12} /> Edit</button>
                    <button onClick={() => del(c.id)} style={actionBtn("#6b7280", true)} title="Delete"><Trash2 size={12} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showForm && (
        <FormModal title={editingId ? "Edit Chapter" : "Add Chapter"} onClose={() => setShowForm(false)} onSubmit={submit} err="">
          <FormField label="Country Name" type="text" value={form.country} onChange={(v) => setForm({ ...form, country: v })} />
          <FormField label="Flag Emoji (e.g. 🇬🇧)" type="text" value={form.flag} onChange={(v) => setForm({ ...form, flag: v })} />
          <FormField label="City / Region" type="text" value={form.city} onChange={(v) => setForm({ ...form, city: v })} />
          <FormField label="Year Established" type="text" value={form.established} onChange={(v) => setForm({ ...form, established: v })} />
          <FormField label="Coordinator Name" type="text" value={form.coordinator} onChange={(v) => setForm({ ...form, coordinator: v })} />
          <FormField label="Phone" type="text" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
          <FormField label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
          <FormField label="Number of Members" type="number" value={form.members.toString()} onChange={(v) => setForm({ ...form, members: parseInt(v) || 0 })} />
        </FormModal>
      )}
    </div>
  );
}

// ── Media Tab ────────────────────────────────────────────────────────────────
function MediaTab() {
  const [media, setMedia] = useState(getMediaGallery());
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<Omit<MediaItem, "id">>({ url: "", title: "", type: "photo", date: new Date().toISOString().slice(0, 10), caption: "" });

  const persist = (m: MediaItem[]) => { setMedia(m); saveMediaGallery(m); };
  const submit = () => {
    if (!form.url) return;
    persist([{ ...form, id: Date.now().toString() }, ...media]);
    setShowForm(false);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
        <h2 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, margin: 0 }}>
          Media Gallery <span style={{ color: "#aaa", fontSize: 16, fontWeight: 400 }}>({media.length})</span>
        </h2>
        <button onClick={() => { setForm({ url: "", title: "", type: "photo", date: new Date().toISOString().slice(0, 10), caption: "" }); setShowForm(true); }} style={actionBtn(GREEN)}>
          <Plus size={14} /> Add Media
        </button>
      </div>
      <div style={{ backgroundColor: "white", borderRadius: 12, overflow: "auto", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "'Lato', sans-serif", minWidth: 700 }}>
          <thead>
            <tr style={{ backgroundColor: "#f8f5ef" }}>
              {["Thumbnail", "Title and Caption", "Type", "Date", "Actions"].map((h) => (
                <th key={h} style={{ padding: "14px 16px", textAlign: "left", fontSize: 12, fontWeight: 700, color: "#888", letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {media.length === 0 ? (
              <tr><td colSpan={5} style={{ padding: "40px 14px", textAlign: "center", color: "#888" }}>No media items found.</td></tr>
            ) : media.map((m, i) => (
              <tr key={m.id} style={{ borderTop: "1px solid #f5f5f5", backgroundColor: i % 2 === 0 ? "white" : "#fafafa" }}>
                <td style={{ padding: "14px 16px", width: 100 }}>
                  <img src={m.url} alt={m.title} style={{ width: 80, height: 60, objectFit: "cover", borderRadius: 6, display: "block", border: "1px solid #eee" }} />
                </td>
                <td style={{ padding: "14px 16px" }}>
                  <p style={{ color: GREEN, fontSize: 13, fontWeight: 700, margin: 0 }}>{m.title || "Untitled"}</p>
                  {m.caption && <p style={{ color: "#888", fontSize: 11, margin: "2px 0 0" }}>{m.caption}</p>}
                </td>
                <td style={{ padding: "14px 16px" }}>
                  <span style={{ backgroundColor: m.type === "video" ? "#fce7f3" : "#e0f2fe", color: m.type === "video" ? "#be185d" : "#0369a1", fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20, textTransform: "capitalize" }}>
                    {m.type}
                  </span>
                </td>
                <td style={{ padding: "14px 16px", fontSize: 12, color: "#555" }}>{m.date}</td>
                <td style={{ padding: "14px 16px" }}>
                  <button onClick={() => { if (confirm("Delete media?")) persist(media.filter(x => x.id !== m.id)); }} style={actionBtn("#6b7280", true)} title="Delete"><Trash2 size={12} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showForm && (
        <FormModal title="Add Photo to Gallery" onClose={() => setShowForm(false)} onSubmit={submit} err="">
          <FormField label="Photo Title" type="text" value={form.title} onChange={(v) => setForm({ ...form, title: v })} />
          <FormField label="Caption" type="text" value={form.caption} onChange={(v) => setForm({ ...form, caption: v })} />
          <FormField label="Date" type="date" value={form.date} onChange={(v) => setForm({ ...form, date: v })} />
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", color: GREEN, fontSize: 13, fontWeight: 700, marginBottom: 6 }}>Type</label>
            <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as "photo" | "video" })} style={selectStyle}>
              <option value="photo">Photo</option>
              <option value="video">Video</option>
            </select>
          </div>
          <MultiImageUpload label="Upload Image/Thumbnail" images={form.url ? [form.url] : []} onChange={(imgs) => setForm({ ...form, url: imgs[0] || "" })} />
        </FormModal>
      )}
    </div>
  );
}

// ── Leadership Tab ────────────────────────────────────────────────────────────
function AttributesEditor({ 
  attributes, 
  onChange 
}: { 
  attributes: { label: string, value: string }[], 
  onChange: (newAttrs: { label: string, value: string }[]) => void 
}) {
  return (
    <div style={{ marginTop: 16 }}>
      <label style={{ display: "block", color: GREEN, fontSize: 13, fontWeight: 700, marginBottom: 6 }}>Key Attributes / Stats</label>
      {(attributes || []).map((attr, i) => (
        <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
          <input 
            type="text" 
            placeholder="Label (e.g. Term)" 
            value={attr.label} 
            onChange={(e) => { const n = [...attributes]; n[i].label = e.target.value; onChange(n); }} 
            style={{ flex: 1, padding: "8px 10px", border: "1px solid #ddd", borderRadius: 6, fontSize: 13 }} 
          />
          <input 
            type="text" 
            placeholder="Value (e.g. 2024 - 2027)" 
            value={attr.value} 
            onChange={(e) => { const n = [...attributes]; n[i].value = e.target.value; onChange(n); }} 
            style={{ flex: 1.5, padding: "8px 10px", border: "1px solid #ddd", borderRadius: 6, fontSize: 13 }} 
          />
          <button 
            onClick={() => { const n = [...attributes]; n.splice(i, 1); onChange(n); }} 
            style={{ padding: "8px 12px", border: "none", backgroundColor: "#fee2e2", color: "#b91c1c", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 700 }}
          >X</button>
        </div>
      ))}
      <button 
        onClick={() => onChange([...(attributes || []), { label: "", value: "" }])} 
        style={{ padding: "8px 14px", border: "1px dashed #c8a04a", backgroundColor: "transparent", color: "#c8a04a", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 700, marginTop: 4, width: "100%" }}
      >+ Add Attribute</button>
    </div>
  );
}

function LeadershipTab() {
  const [profiles, setProfiles] = useState(getLeadershipProfiles());
  const [presMsg, setPresMsg] = useState(getPresidentMessage());
  const [secMsg, setSecMsg] = useState(getSecretaryMessage());
  const [saved, setSaved] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<LeadershipProfile, "id">>({ name: "", role: "", city: "", tier: 2, category: "cabinet", image: "", period: "", description: "" });

  const persist = (p: LeadershipProfile[]) => { setProfiles(p); saveLeadershipProfiles(p); };
  const saveMessages = () => { savePresidentMessage(presMsg); saveSecretaryMessage(secMsg); setSaved(true); setTimeout(() => setSaved(false), 2000); };
  const submitProfile = () => {
    if (editingId) persist(profiles.map(p => p.id === editingId ? { ...form, id: editingId } : p));
    else persist([...profiles, { ...form, id: Date.now().toString() }]);
    setShowForm(false);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
        <h2 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, margin: 0 }}>
          Leadership and Messages
        </h2>
        <button onClick={saveMessages} style={actionBtn(GREEN)}>
          <CheckCircle size={14} /> Save Messages
        </button>
      </div>
      {saved && <div style={{ backgroundColor: "#dcfce7", padding: "12px 16px", borderRadius: 8, marginBottom: 20 }}><p style={{ color: "#15803d", fontSize: 14, margin: 0, fontWeight: 700 }}>✓ Leadership messages saved.</p></div>}
      
      <div style={{ display: "flex", flexWrap: "wrap", gap: 24, marginBottom: 40 }}>
        <div style={{ flex: "1 1 400px", backgroundColor: "white", padding: 24, borderRadius: 12, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: `1px solid rgba(26,77,46,0.08)` }}>
          <h3 style={{ color: GREEN, fontSize: 16, fontWeight: 700, marginBottom: 16 }}>President's Message</h3>
          <FormField label="President Name" type="text" value={presMsg.name} onChange={(v) => setPresMsg({ ...presMsg, name: v })} />
          <div style={{ marginTop: 16 }}>
            <label style={{ display: "block", color: GREEN, fontSize: 13, fontWeight: 700, marginBottom: 6 }}>Message Body</label>
            <RichTextEditor value={presMsg.body} onChange={(v) => setPresMsg({ ...presMsg, body: v })} placeholder="Message..." />
          </div>
          <div style={{ marginTop: 16 }}>
            <MultiImageUpload label="President Photo" images={presMsg.photo ? [presMsg.photo] : []} onChange={(imgs) => setPresMsg({ ...presMsg, photo: imgs[0] || "" })} />
          </div>
          <AttributesEditor attributes={presMsg.attributes || []} onChange={(attrs) => setPresMsg({ ...presMsg, attributes: attrs })} />
        </div>
        <div style={{ flex: "1 1 400px", backgroundColor: "white", padding: 24, borderRadius: 12, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: `1px solid rgba(26,77,46,0.08)` }}>
          <h3 style={{ color: GREEN, fontSize: 16, fontWeight: 700, marginBottom: 16 }}>General Secretary's Message</h3>
          <FormField label="Secretary Name" type="text" value={secMsg.name} onChange={(v) => setSecMsg({ ...secMsg, name: v })} />
          <div style={{ marginTop: 16 }}>
            <label style={{ display: "block", color: GREEN, fontSize: 13, fontWeight: 700, marginBottom: 6 }}>Message Body</label>
            <RichTextEditor value={secMsg.body} onChange={(v) => setSecMsg({ ...secMsg, body: v })} placeholder="Message..." />
          </div>
          <div style={{ marginTop: 16 }}>
            <MultiImageUpload label="Secretary Photo" images={secMsg.photo ? [secMsg.photo] : []} onChange={(imgs) => setSecMsg({ ...secMsg, photo: imgs[0] || "" })} />
          </div>
          <AttributesEditor attributes={secMsg.attributes || []} onChange={(attrs) => setSecMsg({ ...secMsg, attributes: attrs })} />
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h3 style={{ color: GREEN, fontSize: 20, fontWeight: 700, margin: 0 }}>Leadership Profiles</h3>
        <button onClick={() => { setEditingId(null); setForm({ name: "", role: "", city: "", tier: 2, category: "cabinet", image: "", period: "", description: "" }); setShowForm(true); }} style={actionBtn(GREEN)}>
          <Plus size={14} /> Add Profile
        </button>
      </div>
      <div style={{ overflowX: "auto", backgroundColor: "white", borderRadius: 12, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: `1px solid rgba(26,77,46,0.08)` }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "'Lato', sans-serif", minWidth: 800 }}>
          <thead>
            <tr style={{ backgroundColor: "#f8f5ef" }}>
              {["Name", "Role", "Category", "City", "Actions"].map((h) => (
                <th key={h} style={{ padding: "14px 16px", textAlign: "left", fontSize: 12, fontWeight: 700, color: "#888", letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {profiles.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ padding: "40px 14px", textAlign: "center", color: "#888" }}>No profiles added yet.</td>
              </tr>
            ) : profiles.map((p, i) => (
              <tr key={p.id} style={{ borderTop: "1px solid #f5f5f5", backgroundColor: i % 2 === 0 ? "white" : "#fafafa" }}>
                <td style={{ padding: "14px 16px", fontSize: 13, fontWeight: 600, color: GREEN }}>{p.name}</td>
                <td style={{ padding: "14px 16px", fontSize: 12, color: "#444" }}>{p.role}</td>
                <td style={{ padding: "14px 16px", fontSize: 12 }}>
                  <span style={{ backgroundColor: p.category === "cabinet" ? "#e0f2fe" : p.category === "executive" ? "#fce7f3" : "#f0f7f3", color: p.category === "cabinet" ? "#0369a1" : p.category === "executive" ? "#be185d" : GREEN, padding: "4px 10px", borderRadius: 12, textTransform: "capitalize", fontWeight: 600, letterSpacing: "0.02em" }}>
                    {p.category}
                  </span>
                </td>
                <td style={{ padding: "14px 16px", fontSize: 12, color: "#555" }}>{p.city}</td>
                <td style={{ padding: "14px 16px" }}>
                  <div style={{ display: "flex", gap: 5 }}>
                    <button onClick={() => { setEditingId(p.id); setForm(p); setShowForm(true); }} style={actionBtn("#6b7280")} title="Edit"><Edit2 size={12} /></button>
                    <button onClick={() => { if (confirm("Delete profile?")) persist(profiles.filter(x => x.id !== p.id)); }} style={actionBtn("#6b7280", true)} title="Delete"><Trash2 size={12} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showForm && (
        <FormModal title={editingId ? "Edit Profile" : "Add Profile"} onClose={() => setShowForm(false)} onSubmit={submitProfile} err="">
          <FormField label="Full Name" type="text" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
          <FormField label="Role / Title" type="text" value={form.role} onChange={(v) => setForm({ ...form, role: v })} />
          <FormField label="City" type="text" value={form.city} onChange={(v) => setForm({ ...form, city: v })} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
            <div>
              <label style={{ display: "block", color: GREEN, fontSize: 13, fontWeight: 700, marginBottom: 6 }}>Category</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as any })} style={selectStyle}>
                {["cabinet", "executive", "advisory", "founder", "expresident"].map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: "block", color: GREEN, fontSize: 13, fontWeight: 700, marginBottom: 6 }}>Hierarchy Tier (Cabinet only)</label>
              <select value={form.tier} onChange={(e) => setForm({ ...form, tier: parseInt(e.target.value) })} style={selectStyle}>
                <option value="0">0 - President</option>
                <option value="1">1 - SVP / Gen Sec</option>
                <option value="2">2 - VP / Secretaries</option>
                <option value="3">3 - Members</option>
              </select>
            </div>
          </div>
          {(form.category === "founder" || form.category === "expresident") && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16, marginBottom: 16 }}>
              <FormField label="Tenure / Period" type="text" value={form.period || ""} onChange={(v) => setForm({ ...form, period: v })} />
              <FormField label="Description / Highlights" type="text" value={form.description || ""} onChange={(v) => setForm({ ...form, description: v })} />
            </div>
          )}
          <MultiImageUpload label="Profile Image" images={form.image ? [form.image] : []} onChange={(imgs) => setForm({ ...form, image: imgs[0] || "" })} />
        </FormModal>
      )}
    </div>
  );
}

// ── Analytics Tab ─────────────────────────────────────────────────────────────
function AnalyticsTab() {
  const [records, setRecords] = useState<RevenueRecord[]>(getRevenueRecords());
  const [profitConfig, setProfitConfig] = useState<ProfitSharingConfig>(getProfitSharing());
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<"all" | "one_time" | "monthly" | "yearly">("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  
  const handleSavePercentage = (val: string) => {
    const num = parseFloat(val);
    if (!isNaN(num) && num >= 0 && num <= 100) {
      const newConfig = { developerPercentage: num };
      setProfitConfig(newConfig);
      saveProfitSharing(newConfig);
    }
  };

  const filteredRecords = useMemo(() => {
    return records
      .filter((r) => filter === "all" || r.paymentFrequency === filter)
      .filter((r) => {
        if (startDate && new Date(r.date) < new Date(startDate)) return false;
        if (endDate) {
           const end = new Date(endDate);
           end.setHours(23, 59, 59, 999);
           if (new Date(r.date) > end) return false;
        }
        return true;
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [records, filter, startDate, endDate]);

  const paginatedRecords = useMemo(() => {
    return paginateData(filteredRecords, page, 10);
  }, [filteredRecords, page]);

  const totalRevenue = filteredRecords.reduce((acc, r) => acc + r.amount, 0);
  const developerShare = (totalRevenue * profitConfig.developerPercentage) / 100;
  const ownerShare = totalRevenue - developerShare;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, flexWrap: "wrap", gap: 16 }}>
        <h2 style={{ color: GREEN, fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, margin: 0, display: "flex", alignItems: "center", gap: 10 }}>
          <PieChart size={24} color={GOLD} /> Revenue Analytics
        </h2>
        
        <div style={{ backgroundColor: "white", padding: "12px 20px", borderRadius: 12, boxShadow: "0 2px 10px rgba(0,0,0,0.05)", display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ fontSize: 13, color: "#666", fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}><Settings2 size={16} /> Developer Share %</span>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input 
              type="number" 
              min="0" max="100" 
              value={profitConfig.developerPercentage} 
              onChange={(e) => handleSavePercentage(e.target.value)}
              style={{ width: 60, padding: "8px", borderRadius: 6, border: "1px solid #ddd", textAlign: "center", fontWeight: 700, color: GREEN }}
            />
            <span style={{ fontWeight: 700, color: "#888" }}>%</span>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, marginBottom: 32 }}>
        <div style={{ backgroundColor: GREEN, borderRadius: 16, padding: 24, color: "white", boxShadow: "0 4px 20px rgba(26,77,46,0.15)" }}>
          <div style={{ fontSize: 14, opacity: 0.8, marginBottom: 8 }}>Total Revenue</div>
          <div style={{ fontSize: 36, fontWeight: 700, fontFamily: "'Playfair Display', serif" }}>Rs. {totalRevenue.toLocaleString()}</div>
        </div>
        <div style={{ backgroundColor: "white", borderRadius: 16, padding: 24, boxShadow: "0 4px 20px rgba(0,0,0,0.05)", borderTop: `4px solid ${GOLD}` }}>
          <div style={{ fontSize: 14, color: "#666", marginBottom: 8 }}>Owner's Share ({100 - profitConfig.developerPercentage}%)</div>
          <div style={{ fontSize: 32, fontWeight: 700, color: "#333", fontFamily: "'Playfair Display', serif" }}>Rs. {ownerShare.toLocaleString()}</div>
        </div>
        <div style={{ backgroundColor: "white", borderRadius: 16, padding: 24, boxShadow: "0 4px 20px rgba(0,0,0,0.05)", borderTop: `4px solid #3b82f6` }}>
          <div style={{ fontSize: 14, color: "#666", marginBottom: 8 }}>Developer's Share ({profitConfig.developerPercentage}%)</div>
          <div style={{ fontSize: 32, fontWeight: 700, color: "#3b82f6", fontFamily: "'Playfair Display', serif" }}>Rs. {developerShare.toLocaleString()}</div>
        </div>
      </div>

      <div style={{ backgroundColor: "white", borderRadius: 16, padding: 24, boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 16 }}>
          <h3 style={{ fontSize: 18, color: GREEN, fontWeight: 700, margin: 0 }}>Recent Transactions</h3>
          <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span style={{ fontSize: 12, color: "#888", fontWeight: 600 }}>Filter:</span>
              {(["all", "one_time", "monthly", "yearly"] as const).map(f => (
                <button 
                  key={f} 
                  onClick={() => { setFilter(f); setPage(1); }}
                  style={{ padding: "6px 12px", borderRadius: 20, border: `1px solid ${filter === f ? GREEN : "#eee"}`, backgroundColor: filter === f ? GREEN : "transparent", color: filter === f ? "white" : "#666", fontSize: 12, fontWeight: 600, cursor: "pointer", textTransform: "capitalize" }}
                >
                  {f.replace("_", "-")}
                </button>
              ))}
            </div>
            <div style={{ width: 1, backgroundColor: "#eee", alignSelf: "stretch" }} />
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span style={{ fontSize: 12, color: "#888", fontWeight: 600 }}><CalendarDays size={14} style={{ marginBottom: -2 }} /> Date:</span>
              <input type="date" value={startDate} onChange={(e) => { setStartDate(e.target.value); setPage(1); }} style={{ padding: "4px 8px", borderRadius: 6, border: "1px solid #ddd", fontSize: 12, color: "#555", outline: "none" }} title="Start Date" />
              <span style={{ color: "#aaa", fontSize: 12 }}>to</span>
              <input type="date" value={endDate} onChange={(e) => { setEndDate(e.target.value); setPage(1); }} style={{ padding: "4px 8px", borderRadius: 6, border: "1px solid #ddd", fontSize: 12, color: "#555", outline: "none" }} title="End Date" />
              {(startDate || endDate) && (
                <button onClick={() => { setStartDate(""); setEndDate(""); setPage(1); }} style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", display: "flex", alignItems: "center" }} title="Clear Dates">
                  <XCircle size={14} />
                </button>
              )}
            </div>
          </div>
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid #f0f0f0" }}>
              <th style={{ padding: "12px 16px", color: "#888", fontSize: 13, fontWeight: 600 }}>Date</th>
              <th style={{ padding: "12px 16px", color: "#888", fontSize: 13, fontWeight: 600 }}>Customer</th>
              <th style={{ padding: "12px 16px", color: "#888", fontSize: 13, fontWeight: 600 }}>Package / Item</th>
              <th style={{ padding: "12px 16px", color: "#888", fontSize: 13, fontWeight: 600 }}>Frequency</th>
              <th style={{ padding: "12px 16px", color: "#888", fontSize: 13, fontWeight: 600, textAlign: "right" }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {paginatedRecords.data.length === 0 ? (
              <tr><td colSpan={5} style={{ textAlign: "center", padding: "40px 0", color: "#999" }}>No transactions found.</td></tr>
            ) : paginatedRecords.data.map((r, i) => (
              <tr key={r.id} style={{ borderBottom: "1px solid #f5f5f5", backgroundColor: i % 2 === 0 ? "transparent" : "#fafafa" }}>
                <td style={{ padding: "16px", fontSize: 13, color: "#555" }}>{new Date(r.date).toLocaleDateString()}</td>
                <td style={{ padding: "16px", fontSize: 14, fontWeight: 600, color: "#333" }}>{r.customerName}</td>
                <td style={{ padding: "16px", fontSize: 13 }}>
                  <span style={{ display: "block", color: GREEN, fontWeight: 600 }}>{r.itemName}</span>
                  <span style={{ fontSize: 11, color: "#888", textTransform: "uppercase" }}>{r.itemType.replace("_", " ")}</span>
                </td>
                <td style={{ padding: "16px", fontSize: 12 }}>
                  <span style={{ backgroundColor: r.paymentFrequency === "one_time" ? "#f3e8ff" : "#e0f2fe", color: r.paymentFrequency === "one_time" ? "#7e22ce" : "#0369a1", padding: "4px 10px", borderRadius: 12, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                    {r.paymentFrequency.replace("_", "-")}
                  </span>
                </td>
                <td style={{ padding: "16px", fontSize: 15, fontWeight: 700, color: GREEN, textAlign: "right" }}>
                  Rs. {r.amount.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {paginatedRecords.totalPages > 0 && (
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 24, borderTop: "1px solid #f0f0f0", paddingTop: 16 }}>
            <span style={{ fontSize: 13, color: "#888" }}>Page {page} of {paginatedRecords.totalPages}</span>
            <div style={{ display: "flex", gap: 8 }}>
              <button disabled={page === 1} onClick={() => setPage(p => p - 1)} style={actionBtn(GREEN, page === 1)}><ChevronLeft size={16}/> Prev</button>
              <button disabled={!paginatedRecords.hasMore} onClick={() => setPage(p => p + 1)} style={actionBtn(GREEN, !paginatedRecords.hasMore)}>Next <ChevronRight size={16}/></button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Export ────────────────────────────────────────────────────────────────────
export function AdminPage() {
  const { isAdmin } = useAdmin();
  return isAdmin ? <Dashboard /> : <LoginScreen />;
}
