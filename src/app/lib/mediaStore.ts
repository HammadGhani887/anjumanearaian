export interface MediaItem {
  id: string;
  title: string;
  date: string;
  type: "photo" | "video";
  url: string;
  caption: string;
}

const defaultMedia: MediaItem[] = [
  { id: "1", title: "Annual Convention 2025", date: "2025-09-15", type: "photo", url: "https://images.unsplash.com/photo-1652085287594-f51d192445b4?w=600&h=400&fit=crop&auto=format", caption: "Grand Annual Convention at Expo Centre, Lahore" },
  { id: "2", title: "Scholarship Ceremony 2025", date: "2025-08-10", type: "photo", url: "https://images.unsplash.com/photo-1573939705721-9fa2cdcda901?w=600&h=400&fit=crop&auto=format", caption: "450 students receiving scholarships" },
  { id: "3", title: "Free Medical Camp Gujranwala", date: "2025-07-20", type: "photo", url: "https://images.unsplash.com/photo-1577214382660-a347368c7325?w=600&h=400&fit=crop&auto=format", caption: "Medical camp serving 2,000+ patients" },
  { id: "4", title: "Youth Wing Meeting", date: "2025-06-12", type: "photo", url: "https://images.unsplash.com/photo-1774977869375-3412bc661c1c?w=600&h=400&fit=crop&auto=format", caption: "Youth Wing leadership gathering" },
];

export function getMediaGallery(): MediaItem[] {
  try { return JSON.parse(localStorage.getItem("araian_media_v1") || "null") ?? defaultMedia; }
  catch { return defaultMedia; }
}

export function saveMediaGallery(items: MediaItem[]) {
  localStorage.setItem("araian_media_v1", JSON.stringify(items));
}
