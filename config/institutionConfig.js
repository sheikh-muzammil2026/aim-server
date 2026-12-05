/**
 * ==============================================================================
 * CENTRALIZED BACKEND INSTITUTION CONFIGURATION (White-Label Template)
 * ==============================================================================
 * Configure per-madrasah backend settings via environment variables or by editing
 * the defaults below. Eliminates hardcoded institution strings across aim-server.
 * ==============================================================================
 */

const parseCsv = (raw, fallback = []) => {
  if (!raw || typeof raw !== "string") return fallback;
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
};

const institutionConfig = {
  dbName: process.env.MONGODB_DB_NAME || "aimhabiganj",

  name: {
    bn: process.env.INSTITUTION_NAME_BN || "আস-সালাম আইডিয়াল মাদরাসা",
    en: process.env.INSTITUTION_NAME_EN || "As-Salam Ideal Madrasah",
    ar: process.env.INSTITUTION_NAME_AR || "مدرسة السلام النموذجية",
    short: process.env.INSTITUTION_SHORT || "AIM",
    shortBn: process.env.INSTITUTION_SHORT_BN || "এইম",
    fullBn:
      process.env.INSTITUTION_FULL_BN ||
      "আস-সালাম আইডিয়াল মাদরাসা (এইম)",
    fullEn:
      process.env.INSTITUTION_FULL_EN ||
      "As-Salam Ideal Madrasah (AIM)",
  },

  address: {
    bn:
      process.env.INSTITUTION_ADDRESS_BN ||
      "দক্ষিণ শ্যামলী, হবিগঞ্জ সদর, হবিগঞ্জ, সিলেট, বাংলাদেশ।",
    en:
      process.env.INSTITUTION_ADDRESS_EN ||
      "Dakshin Shyamoli, Habiganj Sadar, Habiganj, Sylhet, Bangladesh.",
    shortBn: process.env.INSTITUTION_SHORT_ADDRESS_BN || "হবিগঞ্জ, বাংলাদেশ",
    campusAddressBn:
      process.env.INSTITUTION_CAMPUS_ADDRESS_BN ||
      "হবিগঞ্জ সদর, হবিগঞ্জ, বাংলাদেশ",
  },

  contacts: {
    phone: process.env.INSTITUTION_PHONE || "01748-868161",
    email: process.env.INSTITUTION_EMAIL || "aimhabiganj@gmail.com",
    noReplyEmail:
      process.env.SMTP_NO_REPLY || "no-reply@aimhabiganj.edu.bd",
    website: process.env.INSTITUTION_WEBSITE || "https://aimhabiganj.com",
  },

  branding: {
    primaryColor: process.env.BRAND_PRIMARY_COLOR || "#0D47A1",
    primaryDarkColor: process.env.BRAND_PRIMARY_DARK_COLOR || "#082C66",
    accentColor: process.env.BRAND_ACCENT_COLOR || "#2196F3",
    surfaceTintColor: process.env.BRAND_SURFACE_TINT_COLOR || "#E3F2FD",
  },

  campus: {
    latitude: parseFloat(process.env.MADRASA_LAT || "24.381197"),
    longitude: parseFloat(process.env.MADRASA_LNG || "91.416974"),
    radiusMeters: parseFloat(process.env.MADRASA_RADIUS || "200"),
    maxAllowedAccuracyMeters: parseFloat(
      process.env.MADRASA_MAX_ACCURACY || "500"
    ),
    accuracyToleranceMeters: parseFloat(
      process.env.MADRASA_ACCURACY_TOLERANCE || "50"
    ),
    nameBn:
      process.env.INSTITUTION_CAMPUS_NAME_BN ||
      "আস-সালাম আইডিয়াল মাদরাসা (AIM) ক্যাম্পাস",
    timezone: process.env.INSTITUTION_TIMEZONE || "Asia/Dhaka",
  },

  academics: {
    currentSessionBn: process.env.ACADEMIC_YEAR_BN || "২০২৬",
    currentSessionEn: process.env.ACADEMIC_YEAR_EN || "2026",
    defaultExamNameBn: process.env.DEFAULT_EXAM_NAME_BN || "২য় সাময়িক পরীক্ষা",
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

  cors: {
    allowedOrigins: parseCsv(process.env.CORS_ALLOWED_ORIGINS, [
      "http://localhost:3000",
      "https://aimhabiganj.vercel.app",
      "https://aim-server.vercel.app",
      "https://aimhabiganj.com",
      "https://www.aimhabiganj.com",
    ]),
    allowedDomainSuffixes: parseCsv(process.env.CORS_ALLOWED_SUFFIXES, [
      ".aimhabiganj.com",
      ".vercel.app",
    ]),
  },
};

module.exports = institutionConfig;
