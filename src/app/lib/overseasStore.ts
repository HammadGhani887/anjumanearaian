export interface OverseasChapter {
  id: string;
  country: string;
  flag: string;
  city: string;
  established: string;
  coordinator: string;
  phone: string;
  email: string;
  members: number;
}

const defaultChapters: OverseasChapter[] = [
  { id: "1", country: "United Kingdom", flag: "🇬🇧", city: "Birmingham", established: "2005", coordinator: "Ch. Shahid Hussain", phone: "+44 121 000 0000", email: "uk@anjumanearaian.org", members: 3200 },
  { id: "2", country: "Saudi Arabia", flag: "🇸🇦", city: "Riyadh and Jeddah", established: "2007", coordinator: "Ch. Naveed Ahmad", phone: "+966 50 000 0000", email: "ksa@anjumanearaian.org", members: 8500 },
  { id: "3", country: "United Arab Emirates", flag: "🇦🇪", city: "Dubai and Abu Dhabi", established: "2008", coordinator: "Ch. Zubair Rafiq", phone: "+971 50 000 0000", email: "uae@anjumanearaian.org", members: 6200 },
];

export function getOverseasChapters(): OverseasChapter[] {
  try { return JSON.parse(localStorage.getItem("araian_overseas_v1") || "null") ?? defaultChapters; }
  catch { return defaultChapters; }
}

export function saveOverseasChapters(chapters: OverseasChapter[]) {
  localStorage.setItem("araian_overseas_v1", JSON.stringify(chapters));
}
