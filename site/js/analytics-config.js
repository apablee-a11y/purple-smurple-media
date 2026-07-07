// =====================================================================
// CONFIGURATION — this is the ONLY file you need to edit to go live.
// =====================================================================
//
// Fill in the IDs below with your real accounts. Anything left as an
// empty string simply won't load — the site works fine either way, so
// it's safe to deploy before you have every ID.
//
// Where to get each one:
//   GA4 Measurement ID    -> analytics.google.com > Admin > Data Streams > your stream (starts with "G-")
//   Meta Pixel ID          -> business.facebook.com/events_manager (a numeric ID)
//   Microsoft Clarity ID   -> clarity.microsoft.com > your project > Settings (a short alphanumeric code)
//   Formspree endpoints    -> formspree.io > New Form (free tier) > gives you a URL like
//                             https://formspree.io/f/abcdwxyz — you can reuse ONE endpoint
//                             for all three forms, or create three separate ones.
// =====================================================================

window.ANALYTICS_CONFIG = {
  GA4_MEASUREMENT_ID: "",     // e.g. "G-XXXXXXXXXX"
  META_PIXEL_ID: "",          // e.g. "1234567890123456"
  CLARITY_PROJECT_ID: "",     // e.g. "abcd1234ef"
};

window.FORM_ENDPOINTS = {
  newsletter: "", // e.g. "https://formspree.io/f/abcdwxyz"
  preorder:   "", // e.g. "https://formspree.io/f/abcdwxyz"
  contact:    "", // e.g. "https://formspree.io/f/abcdwxyz"
};
