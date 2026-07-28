export const APP_NAME = "Digital Service Center";
export const APP_SLOGAN = "Your Trusted Portal for MP Online & Government Services";
export const DEFAULT_WHATSAPP_NUMBER = "+919876543210";
export const DEFAULT_PHONE_NUMBER = "+919876543210";
export const DEFAULT_EMAIL = "contact@digitalservicecenter.in";
export const DEFAULT_ADDRESS = "Shop No. 12, Main Road, Near Bus Stand, Bhopal, MP - 462001";
export const DEFAULT_HOURS = "Mon - Sat: 9:00 AM - 8:00 PM";
export const GOOGLE_MAPS_EMBED = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117300.9167389146!2d77.34005820491039!3d23.233076856515764!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c428f8fd68fbd%3A0x2155716d572d4f8!2sBhopal%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin";

export const CATEGORIES_LIST = [
  { id: 1, name: "Government Services", slug: "government-services", icon: "FaBuildingColumns" },
  { id: 2, name: "MP Online", slug: "mp-online", icon: "FaLandmark" },
  { id: 3, name: "PAN Card", slug: "pan-card", icon: "FaIdCard" },
  { id: 4, name: "RTO Services", slug: "rto-services", icon: "FaCar" },
  { id: 5, name: "Education & Scholarship", slug: "education-scholarship", icon: "FaGraduationCap" },
  { id: 6, name: "Government Jobs", slug: "government-jobs", icon: "FaBriefcase" },
  { id: 7, name: "Banking & AEPS", slug: "banking-aeps", icon: "FaBuildingBank" },
  { id: 8, name: "Utility Bills", slug: "utility-bills", icon: "FaReceipt" },
  { id: 9, name: "Travel Booking", slug: "travel-booking", icon: "FaPlane" },
  { id: 10, name: "Business Registration", slug: "business-registration", icon: "FaFileContract" },
  { id: 11, name: "Printing & Documentation", slug: "printing-documentation", icon: "FaPrint" },
  { id: 12, name: "Digital Services", slug: "digital-services", icon: "FaLaptopCode" },
];

export const DEFAULT_SERVICES_LIST = [
  {
    id: 1,
    title: "New PAN Card / Correction",
    slug: "pan-card-service",
    categoryName: "PAN Card",
    categorySlug: "pan-card",
    shortDescription: "Instant physical & e-PAN Card application within 24 hours. Correction of Name, DOB, Photo & Father Name.",
    processingTime: "24-48 Hours",
    isPopular: true
  },
  {
    id: 2,
    title: "MP Domicile & Income Certificate",
    slug: "mp-domicile-income-certificate",
    categoryName: "MP Online",
    categorySlug: "mp-online",
    shortDescription: "Official MP e-District Mool Niwas & Aay Praman Patra application with digital signature.",
    processingTime: "3-5 Days",
    isPopular: true
  },
  {
    id: 3,
    title: "RTO Driving License Apply",
    slug: "rto-driving-license",
    categoryName: "RTO Services",
    categorySlug: "rto-services",
    shortDescription: "Learner & Permanent Driving License form fill, slot booking, RC renewal & address change.",
    processingTime: "Same Day Form",
    isPopular: true
  },
  {
    id: 4,
    title: "Scholarship Form (Medhavi / Post-Matric)",
    slug: "scholarship-form-fill",
    categoryName: "Education & Scholarship",
    categorySlug: "education-scholarship",
    shortDescription: "Complete online application submission for MP Higher Education & Tribal Affairs scholarships.",
    processingTime: "Instant Online Submit",
    isPopular: true
  },
  {
    id: 5,
    title: "GST Registration & Return Filing",
    slug: "gst-registration-filing",
    categoryName: "Business Registration",
    categorySlug: "business-registration",
    shortDescription: "New GSTIN allotment for Proprietorship, Partnership & Companies + Monthly GSTR 1 & 3B return filing.",
    processingTime: "2-3 Days Allotment",
    isPopular: true
  },
  {
    id: 6,
    title: "AEPS Cash Withdrawal & Money Transfer",
    slug: "aeps-cash-withdrawal-money-transfer",
    categoryName: "Banking & AEPS",
    categorySlug: "banking-aeps",
    shortDescription: "Biometric Aadhaar cash withdrawal, mini-statement, balance check & instant IMPS bank transfer.",
    processingTime: "Instant Realtime",
    isPopular: true
  }
];
