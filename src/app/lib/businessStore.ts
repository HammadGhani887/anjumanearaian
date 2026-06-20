export type BusinessStatus = "pending" | "approved" | "rejected";
export type PaymentStatus = "pending" | "received" | "verified" | "rejected";
export type SponsorshipPackage = "basic" | "premium" | "vip";

export interface Business {
  id: string;
  businessName: string;
  ownerName: string;
  category: string;
  city: string;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  website: string;
  socialLinks: string; // social media links
  logoUrl: string; // base64 logo
  description: string;
  productsServices: string;
  discountOffer: string; // discount for members
  sponsorshipPackage: SponsorshipPackage;
  paymentProofUrl: string; // base64 payment proof receipt
  additionalPhotos?: string[];
  status: BusinessStatus;
  paymentStatus: PaymentStatus;
  createdAt: string;
  updatedAt: string;
  adminNote?: string;
}

const BUSINESS_STORE_KEY = "araian_businesses_v1";

export function getBusinesses(): Business[] {
  try {
    const data = JSON.parse(localStorage.getItem(BUSINESS_STORE_KEY) || "null");
    if (Array.isArray(data)) return data;
  } catch {}
  return getMockBusinesses();
}

export function saveBusinesses(businesses: Business[]) {
  localStorage.setItem(BUSINESS_STORE_KEY, JSON.stringify(businesses));
}

export const businessCategories = [
  "Agriculture and Farming",
  "Retail and Wholesale",
  "Technology and Software",
  "Real Estate and Construction",
  "Healthcare and Medical",
  "Education and Training",
  "Textiles and Clothing",
  "Food and Restaurants",
  "Professional Services",
  "Logistics and Transport",
  "Other"
];

export const sponsorshipPackages: Record<SponsorshipPackage, { name: string; price: string; benefits: string }> = {
  basic: {
    name: "Basic Listing",
    price: "Rs. 1,000 / year",
    benefits: "Standard business listing in the directory."
  },
  premium: {
    name: "Premium Listing",
    price: "Rs. 5,000 / year",
    benefits: "Featured on top, highlighted badge, social media shoutout."
  },
  vip: {
    name: "VIP Sponsor",
    price: "Rs. 15,000 / year",
    benefits: "Banner on Homepage, VIP badge, special newsletter inclusion."
  }
};

export const businessStatusColors: Record<BusinessStatus, { bg: string; text: string; label: string }> = {
  pending:  { bg: "#fef9c3", text: "#854d0e", label: "Pending Review" },
  approved: { bg: "#dcfce7", text: "#15803d", label: "Approved" },
  rejected: { bg: "#fee2e2", text: "#b91c1c", label: "Rejected" }
};

export const paymentStatusColors: Record<PaymentStatus, { bg: string; text: string; label: string }> = {
  pending:  { bg: "#fef9c3", text: "#854d0e", label: "Pending Receipt" },
  received: { bg: "#dbeafe", text: "#1e40af", label: "Payment Received" },
  verified: { bg: "#dcfce7", text: "#15803d", label: "Payment Verified" },
  rejected: { bg: "#fee2e2", text: "#b91c1c", label: "Payment Rejected" }
};

function getMockBusinesses(): Business[] {
  const mock: Business[] = [
    {
      id: "b_1",
      businessName: "Al-Araian Agri Solutions",
      ownerName: "Chaudhry Kamran Arain",
      category: "Agriculture and Farming",
      city: "Faisalabad",
      address: "Sargodha Road, near bypass, Faisalabad",
      phone: "+92 300 865 1234",
      whatsapp: "+92 300 865 1234",
      email: "info@araianagri.com",
      website: "www.araianagri.com",
      socialLinks: "facebook.com/araianagri",
      logoUrl: "",
      description: "Providing modern drip irrigation systems, high-quality seeds, and advanced fertilizer consultations to farmers across Punjab.",
      productsServices: "Drip Irrigation Setup, Hybrid Seeds, Organic Pesticides",
      discountOffer: "10% Flat Discount for Anjuman Members",
      sponsorshipPackage: "premium",
      paymentProofUrl: "",
      status: "approved",
      paymentStatus: "verified",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: "b_2",
      businessName: "Arain Cotton Mills",
      ownerName: "Mian Sajid Araian",
      category: "Textiles and Clothing",
      city: "Lahore",
      address: "Multan Road Industrial Area, Lahore",
      phone: "+92 300 456 7890",
      whatsapp: "+92 300 456 7890",
      email: "contact@araincotton.com",
      website: "www.araincotton.com",
      socialLinks: "linkedin.com/company/araincotton",
      logoUrl: "",
      description: "Leading manufacturer and exporter of premium yarn and processed cotton fabric.",
      productsServices: "Combed Yarn, Grey Fabric, Cotton Processing",
      discountOffer: "5% Discount on Bulk Orders for Members",
      sponsorshipPackage: "vip",
      paymentProofUrl: "",
      status: "approved",
      paymentStatus: "verified",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ];
  return mock;
}
