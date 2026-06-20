export type MatrimonialStatus = "pending" | "approved" | "rejected";
export type MatrimonialPaymentStatus = "pending" | "received" | "verified" | "rejected";

export interface MatrimonialProfile {
  id: string;
  name: string;
  gender: string;
  age: string;
  city: string;
  education: string;
  profession: string;
  familyBackground: string;
  contact: string;
  requirements: string;
  photoUrl: string; // base64 photo
  paymentProofUrl: string; // base64 payment proof receipt
  additionalPhotos?: string[];
  status: MatrimonialStatus;
  paymentStatus: MatrimonialPaymentStatus;
  createdAt: string;
  updatedAt: string;
  adminNote?: string;
  showOnPortal?: boolean;
  isFeatured?: boolean;
  packageId: string;
}

const MATRIMONIAL_STORE_KEY = "araian_matrimonials_v2";

export function getMatrimonials(): MatrimonialProfile[] {
  try {
    const data = JSON.parse(localStorage.getItem(MATRIMONIAL_STORE_KEY) || "null");
    if (Array.isArray(data)) return data;
  } catch {}
  return getMockMatrimonials();
}

export function saveMatrimonials(profiles: MatrimonialProfile[]) {
  localStorage.setItem(MATRIMONIAL_STORE_KEY, JSON.stringify(profiles));
}

export const matrimonialStatusColors: Record<MatrimonialStatus, { bg: string; text: string; label: string }> = {
  pending:  { bg: "#fef9c3", text: "#854d0e", label: "Pending Review" },
  approved: { bg: "#dcfce7", text: "#15803d", label: "Approved" },
  rejected: { bg: "#fee2e2", text: "#b91c1c", label: "Rejected" }
};

function getMockMatrimonials(): MatrimonialProfile[] {
  return [
    {
      id: "m_profile_1",
      name: "Chaudhry Faisal Arain",
      gender: "Male",
      age: "28",
      city: "Faisalabad",
      education: "BS Software Engineering",
      profession: "Senior Software Engineer",
      familyBackground: "Noble Araian family settled in Faisalabad, father is a retired govt officer.",
      contact: "+92 300 865 9999",
      requirements: "Looking for an educated girl from Faisalabad/Lahore, aged 22-26.",
      photoUrl: "",
      paymentProofUrl: "",
      status: "approved",
      paymentStatus: "verified",
      packageId: "mp2",
      isFeatured: true,
      showOnPortal: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ];
}
