/**
 * ==============================================================================
 * CENTRALIZED BACKEND INSTITUTION CONFIGURATION (White-Label Template)
 * ==============================================================================
 * Single source of truth for all non-secret backend institution settings.
 * Only environment-specific secrets and runtime URLs live in `.env`.
 * ==============================================================================
 */

const parseCsv = (raw, fallback = []) => {
  if (!raw || typeof raw !== "string") return fallback;
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
};

const dbName = process.env.MONGODB_DB_NAME || "aimhabiganj";

const institutionConfig = {
  dbName,

  name: {
    bn: "আস-সালাম আইডিয়াল মাদরাসা",
    en: "As-Salam Ideal Madrasah",
    ar: "مدرسة السلام النموذجية",
    short: "AIM",
    shortBn: "এইম",
    fullBn: "আস-সালাম আইডিয়াল মাদরাসা (এইম)",
    fullEn: "As-Salam Ideal Madrasah (AIM)",
  },

  address: {
    bn: "দক্ষিণ শ্যামলী, হবিগঞ্জ সদর, হবিগঞ্জ, সিলেট, বাংলাদেশ।",
    en: "Dakshin Shyamoli, Habiganj Sadar, Habiganj, Sylhet, Bangladesh.",
    shortBn: "হবিগঞ্জ, বাংলাদেশ",
    campusAddressBn: "হবিগঞ্জ সদর, হবিগঞ্জ, বাংলাদেশ",
  },

  contacts: {
    phone: "01748-868161",
    email: "aimhabiganj@gmail.com",
    noReplyEmail: "no-reply@aimhabiganj.edu.bd",
    website: "https://aimhabiganj.com",
    portalEmailDomain:
      process.env.PORTAL_EMAIL_DOMAIN || `portal.${dbName}.local`,
  },

  branding: {
    primaryColor: "#0D47A1",
    primaryDarkColor: "#082C66",
    accentColor: "#2196F3",
    surfaceTintColor: "#E3F2FD",
  },

  assets: {
    principalSignature: "/principle's_signature.jpg",
    controllerSignature: "/principle's_signature.jpg",
  },

  uploads: {
    cloudinaryRootFolder: "uploads",
  },

  finance: {
    openingDate: "2026-10-01",
    openingMonth: "2026-10",
    defaultAccountNumber: "19071310000015",
    funds: [
      {
        fundKey: "general_fund",
        nameSuffix: "",
        nameBn: "জেনারেল ব্যাংক হিসাব-১৫",
        accountNumber: "19071310000015",
        openingBalance: 25069.02,
        isActive: true,
        isDefault: true,
        headKeywords: ["১৫", "জেনারেল"],
      },
      {
        fundKey: "future_fund",
        nameSuffix: "(Future Fund)",
        nameBn: "ফিউচার ফান্ড ব্যাংক হিসাব-৬৭৩",
        accountNumber: "19071213000673",
        openingBalance: 38220.52,
        isActive: true,
        isDefault: false,
        headKeywords: ["৬৭৩", "673", "ফিউচার"],
      },
      {
        fundKey: "donation_fund",
        nameSuffix: "(Donation Fund)",
        nameBn: "ডোনেশন ফান্ড ব্যাংক হিসাব-৬৭৪",
        accountNumber: "19071210000674",
        openingBalance: 202892.51,
        isActive: true,
        isDefault: false,
        headKeywords: ["৬৭৪", "674", "ডোনেশন", "সাদাকাহ"],
      },
      {
        fundKey: "zakath_fund",
        nameSuffix: "(Zakath Fund)",
        nameBn: "যাকাত ফান্ড ব্যাংক হিসাব-৬৭৫",
        accountNumber: "19071210000675",
        openingBalance: 9371.1,
        isActive: true,
        isDefault: false,
        headKeywords: ["৬৭৫", "675", "যাকাত"],
      },
      {
        fundKey: "yeatim_fund",
        nameSuffix: "(Yeatim Fund)",
        nameBn: "এয়াতিম ফান্ড ব্যাংক হিসাব-৮০৪",
        accountNumber: "19071210000804",
        openingBalance: 169479.47,
        isActive: true,
        isDefault: false,
        headKeywords: ["৮০৪", "804", "এয়াতিম", "ইয়াতিম", "অরফান"],
      },
    ],
  },

  campus: {
    latitude: 23.8599413,
    longitude: 90.5468155,
    radiusMeters: 200,
    maxAllowedAccuracyMeters: 500,
    accuracyToleranceMeters: 50,
    nameBn: "আস-সালাম আইডিয়াল মাদরাসা (AIM) ক্যাম্পাস",
    timezone: "Asia/Dhaka",
  },

  attendance: {
    geofence: {
      latitude: 23.8599413,
      longitude: 90.5468155,
      radiusMeters: 200,
      maxAllowedAccuracyMeters: 500,
      accuracyToleranceMeters: 50,
    },
    // Temporary uniform schedule: all working days (Sat-Thu) start at 09:00 with 09:05 late threshold.
    // To revert Sun-Thu later, update sunThuStartTime / sunThuCheckInCutoff (e.g. "08:00" / "08:40").
    schedule: {
      officeStartTime: "09:00",
      onTimeCheckInCutoff: "09:05", // Sun-Thu: <= 09:05 AM is 'On Time', > 09:05 AM is 'Late'
      saturdayStartTime: "09:00",
      saturdayCheckInCutoff: "09:05", // Saturday: <= 09:05 AM is 'On Time', > 09:05 AM is 'Late'
      lastCheckInTime: "09:05", // Alias for late check-in cutoff (Asia/Dhaka, UTC+6)
      officeEndTime: "12:30",
    },
  },

  academics: {
    currentSessionBn: "২০২৬",
    currentSessionEn: "2026",
    defaultExamNameBn: "২য় সাময়িক পরীক্ষা",
    strictClassOrder: [
      "প্লে",
      "নার্সারি",
      "প্রথম",
      "দ্বিতীয়",
      "তৃতীয়",
      "চতুর্থ",
      "পঞ্চম",
      "ষষ্ঠ",
      "সপ্তম",
      "অষ্টম",
      "নবম",
      "দশম",
      "কায়দা/আমপারা",
      "নাজেরা",
      "সবক",
      "শুনানি",
      "হিফজ",
    ],
  },

  assistant: {
    chatModel: "gemini-2.5-flash",
    featuresBn:
      "ইসলামিক শিক্ষা ও সাধারণ শিক্ষার এক অপূর্ব সমন্বয়। সিসিটিভি ক্যামেরা সমৃদ্ধ ক্লাসরুম, ডিজিটাল আইডি কার্ড, এডমিট কার্ড, অনলাইন রেজাল্ট ও সীট প্ল্যান।",
    departmentsBn: [
      "প্রি-হিফজ বিভাগ: কায়দা/আমপারা, নাজেরা।",
      "হিফজ বিভাগ: সবক, শুনানি।",
      "একাডেমিক বিভাগ: প্রাক-প্রাথমিক (প্লে, নার্সারি), প্রাথমিক (১ম-৫ম), মাধ্যমিক (৬ষ্ঠ-১০ম)।",
    ],
    coCurricularBn:
      "ক্বিরাত, হামদ-নাত, বক্তৃতা ও বিতর্ক প্রশিক্ষণ, শারীরিক ব্যায়াম ও খেলাধুলা।",
    admissionProcessBn:
      "ভর্তি পরীক্ষার মাধ্যমে মেধা মূল্যায়ন করে ভর্তি নেওয়া হয়। অনলাইন ভর্তি ফরম সাইট থেকেই পূরণ করা যায়।",
  },

  cors: {
    allowedOrigins: parseCsv(process.env.CORS_ALLOWED_ORIGINS, [
      "http://localhost:3000",
      "https://aimhabiganj.vercel.app",
      "https://aim-server.vercel.app",
      "https://aimhabiganj.com",
      "https://www.aimhabiganj.com",
    ]),
    allowedDomainSuffixes: [".aimhabiganj.com", ".vercel.app"],
  },
};

module.exports = institutionConfig;
