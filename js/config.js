/**
 * ============================================================================
 * SAI EKVIRA CHINESE — SITE CONFIGURATION (js/config.js)
 * ============================================================================
 * Edit ONLY this file whenever business details, opening hours, phone number,
 * address, Google Place ID, Maps Embed URL, or API key change.
 *
 * WHY THIS FILE EXISTS:
 * Keeping every business fact in one central object prevents mismatched phone
 * numbers or hours across tabs, footer, and Google JSON-LD SEO schema.
 * ============================================================================
 */

window.SITE_CONFIG = {
  /* --------------------------------------------------------------------------
   * 1. BRAND & OWNER IDENTITY
   * ------------------------------------------------------------------------ */
  name: "Sai Ekvira Chinese",
  marathiName: "साई एकविरा चायनिज",
  owner: "Sangam Patil (Babu)",
  cuisineType: "Indo-Chinese",
  serviceMode: "Dine-In & Takeaway",

  /*
   * TAGLINE OPTIONS (Pick any one or write your own below):
   * Option 1 (Trust + Craft — Active):
   *   "Two separate kitchens for Pure Veg & Non-Veg. Wok-tossed fresh to order."
   * Option 2 (Energetic Street-Wok):
   *   "High-flame Indo-Chinese from dusk till night — dine in or pack it hot."
   * Option 3 (Local Pen Landmark Pride):
   *   "Pen's favourite evening wok stop — bold flavours, honest prices, separate kitchens."
   */
  tagline: "Two separate kitchens for Pure Veg & Non-Veg. Wok-tossed fresh to order.",

  /* Core trust callout highlighted on Home and About */
  kitchenTrust: "Pure Veg & Non-Veg · Separate Kitchens",

  /* --------------------------------------------------------------------------
   * 2. CONTACT & LOCATION (Pen, Maharashtra)
   * ------------------------------------------------------------------------ */
  phoneDisplay: "+91 87960 07807",
  phoneHref: "tel:+918796007807",
  phoneDigits: "918796007807",

  town: "Pen",
  district: "Raigad",
  state: "Maharashtra",
  postalCode: "402107",
  country: "IN",
  streetAddress: "Gala No 2, RC Road, Chinchpada Rd, Chinchpada",
  fullAddress: "Gala No 2, RC Road, Chinchpada Rd, Chinchpada, Pen, Maharashtra 402107",

  /* Fallback Google Maps search query used until you paste your exact Place ID */
  mapsQuery: "Sai Ekvira Chinese, Gala No 2, RC Road, Chinchpada Rd, Chinchpada, Pen, Maharashtra 402107",

  /* --------------------------------------------------------------------------
   * 3. HERO & VISUAL ASSETS
   * ------------------------------------------------------------------------ */
  heroImage: "assets/img/hero.webp",
  heroImageAlt: "Sai Ekvira Chinese storefront at dusk in Pen glowing with warm LED strip lights",

  /* --------------------------------------------------------------------------
   * 4. OPENING HOURS (Evaluated live in Asia/Kolkata IST)
   * --------------------------------------------------------------------------
   * dayIndex matches JavaScript Date.getDay(): 0 = Sunday ... 6 = Saturday.
   * Use 24-hour "HH:MM" strings for open24 and close24 so open/closed math works.
   */
  timezone: "Asia/Kolkata",
  hoursSummary: "Mon–Sun 12:00 PM – 11:00 PM",
  hours: [
    { dayIndex: 1, day: "Monday", short: "Mon", open24: "12:00", close24: "23:00", display: "12:00 PM – 11:00 PM", closed: false },
    { dayIndex: 2, day: "Tuesday", short: "Tue", open24: "12:00", close24: "23:00", display: "12:00 PM – 11:00 PM", closed: false },
    { dayIndex: 3, day: "Wednesday", short: "Wed", open24: "12:00", close24: "23:00", display: "12:00 PM – 11:00 PM", closed: false },
    { dayIndex: 4, day: "Thursday", short: "Thu", open24: "12:00", close24: "23:00", display: "12:00 PM – 11:00 PM", closed: false },
    { dayIndex: 5, day: "Friday", short: "Fri", open24: "12:00", close24: "23:00", display: "12:00 PM – 11:00 PM", closed: false },
    { dayIndex: 6, day: "Saturday", short: "Sat", open24: "12:00", close24: "23:00", display: "12:00 PM – 11:00 PM", closed: false },
    { dayIndex: 0, day: "Sunday", short: "Sun", open24: "12:00", close24: "23:00", display: "12:00 PM – 11:00 PM", closed: false }
  ],
  schemaOpeningHours: ["Mo-Su 12:00-23:00"],

  /* --------------------------------------------------------------------------
   * 5. GOOGLE MAPS & LIVE REVIEWS SETUP
   * --------------------------------------------------------------------------
   * SECURITY NOTE (DO NOT PASTE REAL API KEYS HERE IF PUSHING TO GITHUB):
   * - Locally (VS Code Live Server): put GOOGLE_MAPS_API_KEY=... in `.env`
   *   (which is listed in .gitignore and automatically read on localhost).
   * - GitHub Pages live site: add GOOGLE_MAPS_API_KEY under your repository's
   *   Settings -> Secrets and variables -> Actions. The workflow injects it
   *   only during deployment without committing it to Git.
   * - Restrict your key in Google Cloud Console by HTTP referrer + API!
   */
  google: {
    placeId: "ChIJozi9BQAL6DsR_OOWV6dsSj8",
    mapEmbedSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d236.15398790417612!2d73.09028459161593!3d18.732808931060035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be80b0005bd38a3%3A0x3f4a6ca75796e3fc!2sSai%20Ekvira%20Chinese!5e0!3m2!1sen!2sin!4v1797024415231!5m2!1sen!2sin",
    apiKey: "",
    fallbackRating: 4.8,
    fallbackReviewCount: 9
  },

  /* --------------------------------------------------------------------------
   * 6. FOOTER & SEO METADATA
   * ------------------------------------------------------------------------ */
  footerCredit: "Designed & developed by Aadarshlabs.dev",
  seo: {
    title: "Sai Ekvira Chinese | Indo-Chinese Food in Pen · Pure Veg & Non-Veg",
    description: "Sai Ekvira Chinese in Chinchpada, Pen — serving fresh wok-tossed Indo-Chinese food with separate Pure Veg & Non-Veg kitchens. Dine-in & takeaway, Mon–Sun 12 PM – 11 PM."
  }
};
