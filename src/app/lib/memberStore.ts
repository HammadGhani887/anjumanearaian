export type MemberStatus = "pending" | "approved" | "rejected" | "inactive";
export type MemberVisibility = "public" | "private";
export type MembershipType = "ordinary" | "life" | "patron" | "overseas";

export interface FamilyInfo {
  fatherName: string;
  familyBranch: string;
  spouseName: string;
  childrenCount: string;
  childrenDetails: string;
  familyContactName: string;
  familyContactNumber: string;
  familyCity: string;
  emergencyContactName: string;
  emergencyContactNumber: string;
  emergencyRelationship: string;
}

export interface Member {
  id: string;
  memberNo: string;
  // Personal
  fullName: string;
  fatherName: string;
  cnic: string;
  dob: string;
  gender: string;
  bloodGroup: string;
  // Contact
  email: string;
  phone: string;
  whatsapp: string;
  whatsappPublic: boolean;
  address: string;
  city: string;
  district: string;
  province: string;
  // Professional
  occupation: string;
  education: string;
  // Membership
  membershipType: MembershipType;
  // Auth
  password: string;
  // Family info (private — admin only by default)
  family: FamilyInfo;
  familyInfoPublic: boolean;
  // Status
  status: MemberStatus;
  visibility: MemberVisibility;
  isFeatured?: boolean;
  isFeaturedPortal?: boolean;
  // Documents (base64)
  photoUrl: string;
  cnicFrontUrl: string;
  cnicBackUrl: string;
  paymentProofUrl?: string;
  additionalPhotos?: string[];
  // Meta
  createdAt: string;
  updatedAt: string;
  approvedAt: string;
  rejectionReason: string;
  adminNote: string;
}

const STORE_KEY = "araian_members_v1";
const SESSION_KEY = "araian_member_session";

export const blankFamily = (): FamilyInfo => ({
  fatherName: "",
  familyBranch: "",
  spouseName: "",
  childrenCount: "",
  childrenDetails: "",
  familyContactName: "",
  familyContactNumber: "",
  familyCity: "",
  emergencyContactName: "",
  emergencyContactNumber: "",
  emergencyRelationship: "",
});

export const defaultMembers: Member[] = [
  {
    id: "m_demo",
    memberNo: "ARA-2026-00001",
    fullName: "Chaudhry Muhammad Ali",
    fatherName: "Chaudhry Muhammad Rafiq",
    cnic: "33102-1234567-1",
    dob: "1990-01-01",
    gender: "Male",
    bloodGroup: "O+",
    email: "demo@example.com",
    phone: "0300-8655522",
    whatsapp: "0300-8655522",
    whatsappPublic: true,
    address: "Main Commercial Area, Peoples Colony No. 1",
    city: "Faisalabad",
    district: "Faisalabad",
    province: "Punjab",
    occupation: "Business",
    education: "Master's",
    membershipType: "life",
    password: "password123",
    family: {
      fatherName: "Chaudhry Muhammad Rafiq",
      familyBranch: "Chaudhry",
      spouseName: "Ayesha Ali",
      childrenCount: "2",
      childrenDetails: "Ahmad (6), Fatima (4)",
      familyContactName: "Chaudhry Muhammad Rafiq",
      familyContactNumber: "0300-8655522",
      familyCity: "Faisalabad",
      emergencyContactName: "Chaudhry Muhammad Rafiq",
      emergencyContactNumber: "0300-8655522",
      emergencyRelationship: "Father"
    },
    familyInfoPublic: true,
    status: "approved",
    visibility: "public",
    isFeatured: false,
    photoUrl: "",
    cnicFrontUrl: "",
    cnicBackUrl: "",
    additionalPhotos: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    approvedAt: new Date().toISOString(),
    rejectionReason: "",
    adminNote: ""
  }
];

export function getMembers(): Member[] {
  try {
    const data = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    if (Array.isArray(data) && data.length > 0) return data;
  } catch {}
  return defaultMembers;
}

export function saveMembers(members: Member[]) {
  localStorage.setItem(STORE_KEY, JSON.stringify(members));
}

// Background sync from the backend to localStorage
export async function syncMembersFromServer() {
  try {
    const res = await fetch("/api/members");
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data)) {
        saveMembers(data);
      }
    }
  } catch (e) {
    console.error("Failed to sync members from server", e);
  }
}

export function generateMemberNo(): string {
  const members = getMembers();
  const seq = members.filter((m) => m.memberNo).length + 1;
  return `ARA-${new Date().getFullYear()}-${String(seq).padStart(5, "0")}`;
}

export function getMemberSession(): string | null {
  return sessionStorage.getItem(SESSION_KEY);
}
export function setMemberSession(id: string) { sessionStorage.setItem(SESSION_KEY, id); }
export function clearMemberSession() { sessionStorage.removeItem(SESSION_KEY); }

export function getLoggedInMember(): Member | null {
  const id = getMemberSession();
  if (!id) return null;
  return getMembers().find((m) => m.id === id) ?? null;
}

export const provinces = ["Punjab", "Sindh", "KPK", "Balochistan", "Azad Kashmir", "Gilgit-Baltistan", "Federal"];
export const bloodGroups = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];
export const educationLevels = ["Matric", "Intermediate", "Bachelor's", "Master's", "PhD", "Other"];
export const occupations = ["Agriculture", "Business", "Doctor", "Engineer", "Lawyer", "Government Service", "Teacher", "Retired", "Student", "Other"];
export const relationships = ["Father", "Mother", "Brother", "Sister", "Son", "Daughter", "Spouse", "Uncle", "Friend", "Other"];

export const statusColors: Record<MemberStatus, { bg: string; text: string; label: string }> = {
  pending:  { bg: "#fef9c3", text: "#854d0e", label: "Pending Approval" },
  approved: { bg: "#dcfce7", text: "#15803d", label: "Approved" },
  rejected: { bg: "#fee2e2", text: "#b91c1c", label: "Rejected" },
  inactive: { bg: "#f3f4f6", text: "#6b7280", label: "Inactive" },
};

