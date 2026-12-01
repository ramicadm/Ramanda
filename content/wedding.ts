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
    // Countdown target: ceremony start, 6:00 PM Eastern (EDT)
    countdownTarget: "2027-09-26T18:00:00-04:00",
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
    { time: "6:00 PM", title: "Ceremony", detail: "On the beach at the Crescent Beach Club. Be there by 5:30 to get a good seat!" },
    { time: "6:30 – 7:30 PM", title: "Cocktail Hour", detail: "" },
    { time: "7:30 – 11:30 PM", title: "Party Time", detail: "" },
  ],

  dressCode: {
    title: "Beach Formal",
    detail: "Dress to impress",
  },

  // Bottom-of-page info cards. Add links later: links: [{ label: "Zola", url: "https://..." }]
  registry: {
    title: "Registries",
    text: "Coming soon! Check back here for our registry details.",
    links: [] as { label: string; url: string }[],
  },
  hotels: {
    title: "Hotel Information",
    text: "Coming soon! Hotel details for out-of-town guests will be posted here.",
    links: [] as { label: string; url: string }[],
  },

  // role: leave "" to show just the name. photo: "/photos/name.jpg" or "" for initials
  party: {
    amanda: [
      { name: "Cheryl Byer", role: "Mother of the Bride", photo: "" },
      { name: "Bob Byer", role: "Father of the Bride", photo: "" },
      { name: "Rachel Byer", role: "Maid of Honor · Sister of the Bride", photo: "" },
      { name: "Kai Hecht", role: "Ring Bearer · Cousin of the Bride", photo: "" },
      { name: "Tyler Hecht", role: "Officiant · Cousin of the Bride", photo: "" },
    ] as Person[],
    ross: [
      { name: "Ross Amico Sr.", role: "Father of the Groom", photo: "" },
      { name: "Carole Amico", role: "Mother of the Groom", photo: "" },
      { name: "Eric Amico", role: "Best Man · Brother of the Groom", photo: "" },
      { name: "Olivia Amico", role: "Daughter of Honor · Daughter of the Groom", photo: "" },
      { name: "Sofia Amico", role: "Flower Girl · Niece of the Groom", photo: "" },
    ] as Person[],
  },
};
