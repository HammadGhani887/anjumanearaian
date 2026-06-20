// Shared types and localStorage helpers for CMS content

export type ContentStatus = "draft" | "published" | "rejected";

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: string;
  body: string;
  status: ContentStatus;
  images?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
  desc: string;
  status: ContentStatus;
  images?: string[];
  createdAt: string;
  updatedAt: string;
}

const now = () => new Date().toISOString();

// ── News ──────────────────────────────────────────────────────────────────────

export const defaultNews: NewsItem[] = [
  { id: "1", title: "Annual General Meeting 2026 Date Announced", date: "2026-06-10", category: "Announcement", body: "The Central Executive Committee has announced that the Annual General Meeting will be held on July 15, 2026 at the Central Secretariat, Lahore. All district presidents and office bearers are required to attend. The agenda includes budget approval, election schedule, and welfare programme reviews.", status: "published", createdAt: now(), updatedAt: now() },
  { id: "2", title: "Scholarship Applications Open for 2026–27", date: "2026-06-05", category: "Education", body: "Applications for the annual educational scholarship programme are now open. Eligible students from matriculation to PhD level may apply through their district office or via the online portal. Last date for submission is August 31, 2026. Over 450 scholarships will be awarded this year.", status: "published", createdAt: now(), updatedAt: now() },
  { id: "3", title: "Free Medical Camp Treats 2,000 in Gujranwala", date: "2026-05-28", category: "Welfare", body: "A free medical camp organised by the Gujranwala district branch treated over 2,000 patients. Services included general medicine, eye care, dental checkups, and free medicines.", status: "published", createdAt: now(), updatedAt: now() },
  { id: "4", title: "Youth Wing Elections Scheduled for July 5", date: "2026-05-20", category: "Announcement", body: "The Youth Wing Central Committee elections will be held simultaneously at all 120 district branches on July 5, 2026. Eligible youth members between 18 and 35 years may contest.", status: "draft", createdAt: now(), updatedAt: now() },
  { id: "5", title: "Overseas Chapter Meeting Concludes in Lahore", date: "2026-04-25", category: "Overseas", body: "The annual meeting of overseas chapter representatives was held in Lahore, with delegates attending from the UK, UAE, Saudi Arabia, and the USA.", status: "published", createdAt: now(), updatedAt: now() },
];

export function getNews(): NewsItem[] {
  try { 
    const items: NewsItem[] = JSON.parse(localStorage.getItem("araian_news_v2") || "null") ?? defaultNews; 
    return items.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } catch { 
    return defaultNews.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()); 
  }
}
export function saveNews(items: NewsItem[]) { 
  localStorage.setItem("araian_news_v2", JSON.stringify(items)); 
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  hasMore: boolean;
  page: number;
  totalPages: number;
}

export function paginateData<T>(
  items: T[], 
  page: number = 1, 
  limit: number = 10
): PaginatedResult<T> {
  const total = items.length;
  const offset = (page - 1) * limit;
  const paginatedItems = items.slice(offset, offset + limit);
  const totalPages = Math.ceil(total / limit);

  return {
    data: paginatedItems,
    total,
    hasMore: offset + limit < total,
    page,
    totalPages
  };
}

// ── Events ────────────────────────────────────────────────────────────────────

export const defaultEvents: EventItem[] = [
  { id: "1", title: "Annual General Meeting 2026", date: "2026-07-15", time: "10:00 AM", location: "Central Office, Lahore", category: "Meeting", desc: "The Annual General Meeting of Anjuman-e-Araian will be held at the Central Secretariat. All district presidents and office bearers are required to attend.", status: "published", createdAt: now(), updatedAt: now() },
  { id: "2", title: "Free Medical Camp — Lahore", date: "2026-06-20", time: "9:00 AM – 3:00 PM", location: "DHQ Hospital, Lahore", category: "Welfare", desc: "A free medical camp offering general medicine, eye care, and dental checkups.", status: "published", createdAt: now(), updatedAt: now() },
  { id: "3", title: "Youth Wing Elections 2026", date: "2026-07-05", time: "All Day", location: "All District Branches", category: "Election", desc: "Elections for the Youth Wing Central Committee will be held simultaneously at all 120 district branches.", status: "draft", createdAt: now(), updatedAt: now() },
  { id: "4", title: "Scholarship Distribution Ceremony", date: "2026-08-10", time: "11:00 AM", location: "Expo Centre, Lahore", category: "Education", desc: "Annual scholarship distribution ceremony for 450 meritorious students selected for the 2026-27 academic year.", status: "published", createdAt: now(), updatedAt: now() },
  { id: "5", title: "Grand Annual Convention 2026", date: "2026-09-20", time: "10:00 AM", location: "Expo Centre, Lahore", category: "Convention", desc: "The flagship annual convention bringing together thousands of members from across Pakistan and overseas chapters.", status: "rejected", createdAt: now(), updatedAt: now() },
];

export function getEvents(): EventItem[] {
  try { 
    const items: EventItem[] = JSON.parse(localStorage.getItem("araian_events_v2") || "null") ?? defaultEvents;
    return items.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } catch { 
    return defaultEvents.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()); 
  }
}
export function saveEvents(items: EventItem[]) { localStorage.setItem("araian_events_v2", JSON.stringify(items)); }

// ── Helpers ───────────────────────────────────────────────────────────────────

export const statusColors: Record<ContentStatus, { bg: string; text: string; label: string }> = {
  published: { bg: "#dcfce7", text: "#15803d", label: "Published" },
  draft:     { bg: "#fef9c3", text: "#854d0e", label: "Draft" },
  rejected:  { bg: "#fee2e2", text: "#b91c1c", label: "Rejected" },
};
