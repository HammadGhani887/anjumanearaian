import { getMembers } from "./memberStore";
import { getBusinesses, sponsorshipPackages } from "./businessStore";
import { getMatrimonials } from "./matrimonialStore";
import { getSiteSettings } from "./settingsStore";

export type ItemType = "membership" | "business_sponsorship" | "matrimonial_featured" | "other";
export type PaymentFrequency = "one_time" | "monthly" | "yearly";

export interface RevenueRecord {
  id: string;
  customerName: string;
  itemType: ItemType;
  itemName: string;
  amount: number;
  paymentFrequency: PaymentFrequency;
  date: string;
}

export interface ProfitSharingConfig {
  developerPercentage: number;
}

const REVENUE_STORE_KEY = "araian_revenue_v3";
const PROFIT_SHARING_KEY = "araian_profit_sharing_v1";

const defaultProfitSharing: ProfitSharingConfig = {
  developerPercentage: 20
};

export function getProfitSharing(): ProfitSharingConfig {
  try {
    return JSON.parse(localStorage.getItem(PROFIT_SHARING_KEY) || "null") ?? defaultProfitSharing;
  } catch {
    return defaultProfitSharing;
  }
}

export function saveProfitSharing(config: ProfitSharingConfig) {
  localStorage.setItem(PROFIT_SHARING_KEY, JSON.stringify(config));
}

export function getRevenueRecords(): RevenueRecord[] {
  try {
    const data = JSON.parse(localStorage.getItem(REVENUE_STORE_KEY) || "null");
    if (Array.isArray(data)) return data;
  } catch {}
  return seedDynamicRevenueRecords();
}

export function saveRevenueRecords(records: RevenueRecord[]) {
  localStorage.setItem(REVENUE_STORE_KEY, JSON.stringify(records));
}

export function parseFeeAmount(feeString: string): number {
  if (!feeString) return 0;
  // Remove commas to prevent breaking the number, then extract digits optionally followed by a decimal part
  const match = feeString.replace(/,/g, '').match(/\d+(\.\d+)?/);
  return match ? parseFloat(match[0]) : 0;
}

export function logRevenueRecord(data: { customerName: string; itemType: ItemType; itemName: string; feeString: string }) {
  const records = getRevenueRecords();
  
  // Extract amount using new helper
  const amount = parseFeeAmount(data.feeString);
  
  // Determine frequency
  const lowerFee = data.feeString.toLowerCase();
  let paymentFrequency: PaymentFrequency = "one_time";
  if (lowerFee.includes("month")) {
    paymentFrequency = "monthly";
  } else if (lowerFee.includes("year") || lowerFee.includes("annual")) {
    paymentFrequency = "yearly";
  }

  if (amount > 0) {
    const newRecord: RevenueRecord = {
      id: "r_" + Date.now().toString(),
      customerName: data.customerName,
      itemType: data.itemType,
      itemName: data.itemName,
      amount,
      paymentFrequency,
      date: new Date().toISOString()
    };
    saveRevenueRecords([newRecord, ...records]);
  }
}

function seedDynamicRevenueRecords(): RevenueRecord[] {
  const records: RevenueRecord[] = [];
  const settings = getSiteSettings();

  // 1. Members
  const members = getMembers();
  members.forEach(m => {
    if (m.status === "approved") {
      const tier = settings.membershipTiers?.find((t) => t.type === m.membershipType);
      if (tier) {
         const amount = parseFeeAmount(tier.fee);
         let paymentFrequency: PaymentFrequency = "one_time";
         if (tier.fee.toLowerCase().includes("month")) paymentFrequency = "monthly";
         else if (tier.fee.toLowerCase().includes("year") || tier.fee.toLowerCase().includes("annual")) paymentFrequency = "yearly";

         if (amount > 0) {
           records.push({
             id: "r_m_" + m.id,
             customerName: m.fullName,
             itemType: "membership",
             itemName: tier.name,
             amount,
             paymentFrequency,
             date: m.createdAt
           });
         }
      }
    }
  });

  // 2. Businesses
  const businesses = getBusinesses();
  businesses.forEach(b => {
    if (b.status === "approved") {
       const pkg = sponsorshipPackages[b.sponsorshipPackage];
       if (pkg) {
         const amount = parseFeeAmount(pkg.price);
         let paymentFrequency: PaymentFrequency = "one_time";
         if (pkg.price.toLowerCase().includes("month")) paymentFrequency = "monthly";
         else if (pkg.price.toLowerCase().includes("year") || pkg.price.toLowerCase().includes("annual")) paymentFrequency = "yearly";

         if (amount > 0) {
           records.push({
             id: "r_b_" + b.id,
             customerName: b.businessName,
             itemType: "business_sponsorship",
             itemName: pkg.name,
             amount,
             paymentFrequency,
             date: b.createdAt
           });
         }
       }
    }
  });

  // 3. Matrimonial
  const matrimonials = getMatrimonials();
  matrimonials.forEach(m => {
     if (m.status === "approved") {
        records.push({
          id: "r_mat_" + m.id,
          customerName: m.name,
          itemType: "matrimonial_featured",
          itemName: "Profile Registration",
          amount: 1000,
          paymentFrequency: "one_time",
          date: m.createdAt
        });
     }
  });

  if (records.length > 0) {
    saveRevenueRecords(records);
    return records;
  }

  return getMockRevenueRecords();
}

function getMockRevenueRecords(): RevenueRecord[] {
  return [
    {
      id: "r_1",
      customerName: "Chaudhry Kamran Arain",
      itemType: "business_sponsorship",
      itemName: "Premium Listing",
      amount: 5000,
      paymentFrequency: "yearly",
      date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: "r_2",
      customerName: "Ahmed Raza",
      itemType: "membership",
      itemName: "Life Member",
      amount: 5000,
      paymentFrequency: "one_time",
      date: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: "r_3",
      customerName: "Mian Sajid Araian",
      itemType: "business_sponsorship",
      itemName: "VIP Sponsor",
      amount: 15000,
      paymentFrequency: "yearly",
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: "r_4",
      customerName: "Usman Ali",
      itemType: "membership",
      itemName: "Ordinary Member",
      amount: 500,
      paymentFrequency: "yearly",
      date: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: "r_5",
      customerName: "Ali Hassan",
      itemType: "matrimonial_featured",
      itemName: "Featured Profile",
      amount: 1000,
      paymentFrequency: "monthly",
      date: new Date().toISOString()
    }
  ];
}
