/**
 * Extra reading content for each NDH business page (/businesses/$id).
 * Names, roles and descriptions stay in business-profiles.ts; this file only
 * adds the cover photo and the "what's inside" lists.
 * Planned businesses describe intended scope, never launch dates or results.
 */
import type { SubsidiaryId } from "./ecosystem";
import agencyFull from "@/assets/covers/agency-1280.webp";
import agencyCard from "@/assets/covers/agency-640.webp";
import academyFull from "@/assets/covers/academy-1280.webp";
import academyCard from "@/assets/covers/academy-640.webp";
import farmfundFull from "@/assets/covers/agricapital-1280.webp";
import farmfundCard from "@/assets/covers/agricapital-640.webp";
import shoposFull from "@/assets/covers/estore-1280.webp";
import shoposCard from "@/assets/covers/estore-640.webp";
import mallFull from "@/assets/covers/mall-1280.webp";
import mallCard from "@/assets/covers/mall-640.webp";
import cloudFull from "@/assets/covers/cloud-1280.webp";
import cloudCard from "@/assets/covers/cloud-640.webp";
import schoolosFull from "@/assets/covers/schooldesk-1280.webp";
import schoolosCard from "@/assets/covers/schooldesk-640.webp";
import expressFull from "@/assets/covers/express-1280.webp";
import expressCard from "@/assets/covers/express-640.webp";
import payFull from "@/assets/covers/pay-1280.webp";
import payCard from "@/assets/covers/pay-640.webp";
import travelFull from "@/assets/covers/travel-1280.webp";
import travelCard from "@/assets/covers/travel-640.webp";
import healthFull from "@/assets/covers/ihospital-1280.webp";
import healthCard from "@/assets/covers/ihospital-640.webp";
import foundationFull from "@/assets/covers/foundation-1280.webp";
import foundationCard from "@/assets/covers/foundation-640.webp";

export type BusinessDetail = {
  /** 1280px WebP for the profile hero. */
  cover: string;
  /** 640px WebP for directory cards and menu thumbnails. */
  coverSmall: string;
  audience: string;
  features: { title: string; body: string }[];
};

export const BUSINESS_DETAILS: Record<SubsidiaryId, BusinessDetail> = {
  academy: {
    cover: academyFull,
    coverSmall: academyCard,
    audience: "Learners who want practical digital skills they can earn with.",
    features: [
      { title: "60 practical courses", body: "Six schools covering AI, design, video, writing, marketing, and business." },
      { title: "Step-by-step lessons", body: "Short video lessons with quick quizzes to check your progress." },
      { title: "Real final projects", body: "Every course ends with a real project you can show employers." },
      {
        title: "Verified certificates",
        body: "Anyone can check a certificate online before hiring.",
      },
    ],
  },
  agency: {
    cover: agencyFull,
    coverSmall: agencyCard,
    audience: "Businesses, founders, and organisations that need digital work done well.",
    features: [
      {
        title: "Websites & apps",
        body: "Clean, fast websites, portals, and web apps built and launched for you.",
      },
      {
        title: "Brand & design",
        body: "Logos, brand guides, and visual design that look sharp everywhere.",
      },
      {
        title: "AI tools & workflows",
        body: "Smart tools and daily automations that save your team hours each week.",
      },
      {
        title: "One clear contact",
        body: "A dedicated project manager tracks your goals, timeline, and quality.",
      },
    ],
  },
  shopos: {
    cover: shoposFull,
    coverSmall: shoposCard,
    audience: "Small businesses, traders, and boutiques selling online.",
    features: [
      { title: "Your own shop", body: "Your own branded online store with products and categories." },
      { title: "Built-in payments", body: "Accept payments at checkout and track every order." },
      {
        title: "Marketing tools",
        body: "Run discounts, share promos, and keep your customer list in one place.",
      },
      { title: "Simple plans", body: "Affordable monthly or yearly pricing with no developer needed." },
    ],
  },
  schoolos: {
    cover: schoolosFull,
    coverSmall: schoolosCard,
    audience: "Nursery, primary, secondary, integrated schools, and colleges.",
    features: [
      {
        title: "Student records",
        body: "Keep student profiles, classes, parents, and attendance in one register.",
      },
      {
        title: "Test & exam grading",
        body: "Record class tests and exam scores cleanly without messy spreadsheets.",
      },
      {
        title: "Ready report cards",
        body: "Create term report cards and class summaries directly from recorded scores.",
      },
      {
        title: "School fees & receipts",
        body: "Send bills, issue receipts, track unpaid fees, and remind families gently.",
      },
      {
        title: "Staff & salaries",
        body: "Manage staff profiles, allowances, and monthly salary payments.",
      },
      {
        title: "Parent WhatsApp updates",
        body: "Parents check results, fees, and school notices with SMS and WhatsApp alerts.",
      },
    ],
  },
  farmfund: {
    cover: farmfundFull,
    coverSmall: farmfundCard,
    audience: "People who want to fund real farming cycles and share the harvest.",
    features: [
      {
        title: "Checked farming cycles",
        body: "Join real livestock and crop cycles reviewed before opening.",
      },
      {
        title: "Clear share record",
        body: "Everyone sees their exact share from what they contributed.",
      },
      {
        title: "Live farm updates",
        body: "Farm managers log feeding, growth updates, and farm costs openly.",
      },
      { title: "Harvest profit sharing", body: "Profits are shared fairly by member share after harvest." },
    ],
  },
  mall: {
    cover: mallFull,
    coverSmall: mallCard,
    audience: "Shoppers who want one trusted place to buy, and sellers who want more buyers.",
    features: [
      { title: "Everyday shopping", body: "Fashion, phones, electronics, home items, and more in one place." },
      { title: "Partner sellers", body: "Checked sellers list and promote their products through NDH." },
      { title: "Direct NDH items", body: "Products sold directly by NDH with clear pricing and delivery." },
      { title: "Buyer support", body: "Checked sellers and one NDH team backing your order." },
    ],
  },
  cloud: {
    cover: cloudFull,
    coverSmall: cloudCard,
    audience: "Growing businesses that want simple AI tools, software, and hosting.",
    features: [
      { title: "Helpful AI tools", body: "Ready-to-use assistants and tools that speed up daily work." },
      { title: "Reliable web hosting", body: "Keep your website and apps fast and online without server stress." },
      { title: "Business software", body: "Simple tools for sales, records, accounts, and daily team tasks." },
      { title: "Set up for you", body: "The NDH team helps you get started and keeps things running." },
    ],
  },
  express: {
    cover: expressFull,
    coverSmall: expressCard,
    audience: "Sellers and families who need parcels delivered on time.",
    features: [
      { title: "Local dispatch", body: "Pick-up and same-city drop-off." },
      { title: "Tracking", body: "Follow a parcel from dispatch to doorstep." },
      { title: "For merchants", body: "Built to plug into Mall and ShopOS orders." },
      { title: "Farm produce", body: "Planned haulage for FarmFund harvests." },
    ],
  },
  pay: {
    cover: payFull,
    coverSmall: payCard,
    audience: "Sellers and buyers who want simple, safe payments.",
    features: [
      { title: "Easy checkout", body: "Accept card and bank transfers cleanly." },
      { title: "Bills & invoices", body: "Send invoices, manage subscriptions, and automate reminders." },
      { title: "Fast payouts", body: "Clear, on-time payouts for sellers and teams." },
      { title: "Buyer protection", body: "Holds funds safely until delivery is confirmed." },
    ],
  },
  travel: {
    cover: travelFull,
    coverSmall: travelCard,
    audience: "Travellers, pilgrims, and families planning a trip.",
    features: [
      { title: "Flight bookings", body: "Bookings handled by real travel advisors." },
      { title: "Family holidays", body: "Planned trip packages for families and groups." },
      { title: "Hajj & Umrah", body: "Guided pilgrimage travel support." },
      { title: "Travel guidance", body: "Clear help with travel documents and requirements." },
    ],
  },
  health: {
    cover: healthFull,
    coverSmall: healthCard,
    audience: "Clinics, hospitals, and the patients they care for.",
    features: [
      { title: "Online doctor visits", body: "Speak with a doctor remotely from anywhere." },
      { title: "Clinic bookings", body: "Book appointments easily and cut waiting queues." },
      { title: "Patient records", body: "Safe digital records clinics can open in seconds." },
      { title: "Simple billing", body: "Clear clinic bills and payment records." },
    ],
  },
  foundation: {
    cover: foundationFull,
    coverSmall: foundationCard,
    audience: "Young people and communities who deserve a fair start.",
    features: [
      { title: "Tech scholarships", body: "Free digital-skills training for young people." },
      { title: "School drives", body: "Equipment and laptop drives for schools." },
      { title: "Community outreach", body: "Local charity and youth support programmes." },
      { title: "Open reporting", body: "Partners see where every naira goes." },
    ],
  },
};
