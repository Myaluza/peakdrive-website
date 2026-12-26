// Single source of truth for site-wide constants. Mirrors the app's
// PeakDrive/constants/config.ts + app.config.js so the website and the app stay
// in sync. Items marked PLACEHOLDER should be confirmed before launch (see README).

export interface City {
  name: string;
  live: boolean;
}

export const site = {
  appName: "Phanda",
  tagline: "Know where the events are.",
  // Blurb reused from the app's About screen (app/(main)/about.tsx).
  description:
    "Phanda helps e-hailing drivers in KwaZulu-Natal see when concerts, matches and other events finish, and where rides are likely next.",

  domain: "phandadrive.co.za",
  url: "https://phandadrive.co.za",

  // Legal / responsible-party details, from the CIPC registration certificate
  // (COR 14.3, 12 November 2026). Phanda is the app's name, not a separate entity.
  legalName: "Kubongwa Isibusiso (Pty) Ltd",
  registrationNumber: "2026/913810/07",
  // Registered office as filed with CIPC; shown so the site meets ECTA s43.
  registeredAddress: "18 Bhubesi Place, Umlazi AA, Umlazi, KwaZulu-Natal, 4089",
  jurisdiction: "the Republic of South Africa",
  // Registered with the Information Regulator (POPIA s55). Reached through
  // email support.
  informationOfficer: "Thuthukani Ngubane",

  // Email is the only support channel.
  supportEmail: "support@phandadrive.co.za",

  packageId: "com.myaluza.PeakDrive",
  // Open since Phanda went live on Google Play (12 December 2026). Setting it
  // to false turns every button back into "Coming soon"; switch the `/download`
  // rule in public/.htaccess back to the home page at the same time.
  downloadsOpen: true,
  // The app is released on Google Play only (no APK since 9 December 2026).
  // Every button links to `/download`, a redirect in public/.htaccess to the
  // Play listing, so a new version needs no change here.
  downloadPath: "/download",
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.myaluza.PeakDrive",

  // Keep in sync with the date the legal copy was last edited.
  lastUpdated: "26 December 2026",

  // The single statement of coverage on this site — the home page reads these
  // flags rather than restating coverage in prose.
  //
  // KwaZulu-Natal from 2026-12-13 (Durban only from 2026-10-23); drivers
  // choose a town and distance inside it. The other three are paused in the
  // backend and shown as "coming soon" in the app — keep this file matching
  // that, and `serviceArea` below matching the backend's service area.
  cities: [
    { name: "KwaZulu-Natal", live: true },
    { name: "Johannesburg", live: false },
    { name: "Cape Town", live: false },
    { name: "Pretoria", live: false },
  ] as City[],

  // What "KwaZulu-Natal" means on the ground.
  serviceArea: [
    "Durban",
    "Umhlanga and Ballito",
    "Pietermaritzburg",
    "Richards Bay",
    "Newcastle",
    "the South Coast",
  ],
};

// Phanda Plus prices, paid in the Play Store app through Google Play billing. Read by the /plus page
// and Terms §6 so the two can't quote different prices. These are what a driver pays, VAT
// included: Play Console takes the price before VAT and rounds the total to .99.
export const plusPlans = [
  { period: "1 day", priceRand: 4.99 },
  { period: "1 week", priceRand: 14.99 },
  { period: "1 month", priceRand: 49.99 },
];

// The monthly subscription (Play product plus_monthly, base plan "monthly"),
// which renews until cancelled in Google Play. Must match the Play Console.
export const plusSubscription = { priceRand: 49.99 };

export const emailLink = `mailto:${site.supportEmail}`;

// For JSON-LD; the buttons use the relative `site.downloadPath`.
export const downloadUrl = site.playStoreUrl;
