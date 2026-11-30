/* =========================================================
   THE PROTEIN HUB — SITE SETTINGS
   Edit this file to update phone, socials, hours & forms.
   ========================================================= */
window.PH_CONFIG = {
  businessName: "The Protein Hub",
  tagline: "Fuel & Treats",
  phoneDisplay: "775-219-9582",
  phoneE164: "+17752199582",
  instagram: "theproteinhub96",
  instagramUrl: "https://www.instagram.com/theproteinhub96/",
  instagramDM: "https://ig.me/m/theproteinhub96",
  tiktok: "nutritionhub7",
  tiktokUrl: "https://www.tiktok.com/@nutritionhub7",
  serviceArea: "Reno & Sparks, NV",
  payments: ["Cash", "Zelle", "Venmo", "Apple Pay"],

  /* Delivery windows (24h clock, Pacific time). 0 = Sunday … 6 = Saturday */
  hours: {
    0: [],
    1: [[6, 10], [16, 19]],
    2: [[6, 10], [16, 19]],
    3: [[6, 10], [16, 19]],
    4: [[6, 10], [16, 19]],
    5: [[6, 10], [16, 19]],
    6: [[8, 17]]
  },

  /* Optional: paste a Formspree / Web3Forms / Basin endpoint here
     (e.g. "https://formspree.io/f/xxxxxxx") so online orders and the
     contact form are also emailed to the owner. When blank, orders go
     out by text message / Instagram DM only. */
  formEndpoint: ""
};
