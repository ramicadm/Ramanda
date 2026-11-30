// ─────────────────────────────────────────────────────────────
//  ALL SITE TEXT LIVES HERE.
//  Edit this file to change words, times, names and photos.
//  Photos: drop files into /public/photos and set `photo` to
//  "/photos/your-file.jpg". Leave it as "" to show a placeholder.
// ─────────────────────────────────────────────────────────────

export type Person = { name: string; role: string; photo: string };

export const wedding = {
  couple: {
    short: "Ross & Amanda",
    full: "Ross Amico · Amanda Byer",
  },

  date: {
    numeric: "09.26.2027",
    long: "Saturday, September 26, 2027",
    iso: "2027-09-26",
    // Countdown target: midnight Eastern on the wedding day.
    // Change to the ceremony time once you have it, e.g. "2027-09-26T16:30:00-04:00"
    countdownTarget: "2027-09-26T00:00:00-04:00",
  },

  // Words that scroll across the rose strip under the banner
  ticker: ["Ross & Amanda", "09.26.2027", "Bayville, New York", "The Crescent Beach Club"],

  venue: {
    name: "The Crescent Beach Club",
    address: "333 Bayville Ave, Bayville, NY 11709",
    city: "Bayville, New York",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=The+Crescent+Beach+Club+333+Bayville+Ave+Bayville+NY+11709",
  },

  // Snapshot collage under the banner (the middle one sits in front)
  heroPhotos: [
    { photo: "/photos/selfie.jpg", alt: "Ross and Amanda smiling together in a selfie" },
    { photo: "/photos/sunset.jpg", alt: "Ross and Amanda on a waterfront boardwalk at sunset" },
    { photo: "/photos/selfie-home.jpg", alt: "Amanda and Ross smiling together at home" },
  ],

  story: {
    howWeMet:
      "She sent him a rose on Hinge. He accepted. After years of hopeless dates on both ends, all it took was one more first date. The most effortless connection. Everything just felt right. One date led to two, two led to three, and before you knew it they were falling in love with each other.",
    proposal:
      "Some stories come full circle. Their second date was dinner at Joey's Bold Flavors in Oceanside, so when Ross was ready to ask the biggest question of his life, there was only one place it could happen. Same restaurant, much bigger question, and Amanda said yes. Turns out the bold flavors weren't the only thing worth going back for.",
  },

  schedule: [
    { time: "[TIME]", title: "Ceremony", detail: "On the beach at the Crescent Beach Club" },
    { time: "[TIME]", title: "Cocktail Hour", detail: "[Location at the club]" },
    { time: "[TIME]", title: "Reception", detail: "[Location at the club]" },
  ],

  dressCode: {
    title: "[Dress code]",
    detail: "[A line on attire. The ceremony is on sand.]",
  },

  party: {
    amanda: [
      { name: "[Name]", role: "[Role]", photo: "" },
      { name: "[Name]", role: "[Role]", photo: "" },
      { name: "[Name]", role: "[Role]", photo: "" },
      { name: "[Name]", role: "[Role]", photo: "" },
    ] as Person[],
    ross: [
      { name: "[Name]", role: "[Role]", photo: "" },
      { name: "[Name]", role: "[Role]", photo: "" },
      { name: "[Name]", role: "[Role]", photo: "" },
      { name: "[Name]", role: "[Role]", photo: "" },
    ] as Person[],
  },
};
