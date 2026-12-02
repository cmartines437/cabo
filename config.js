/* =====================================================================
   CABO, BABES. — SITE SETTINGS
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to update the website.

   Editing tips (especially on iPhone):
   • Only change the text BETWEEN the quote marks "like this".
   • Keep every comma at the end of a line exactly where it is.
   • To leave something blank, use two quote marks with nothing inside: ""
   • Blank links are hidden automatically (no broken buttons).
   • Times use 24-hour format: "09:30", "14:00", "21:15".
   • Dates use year-month-day: "2027-03-19".
   • If the site ever shows "settings file has a typo", undo your last
     change on GitHub (History → the previous version) and try again.
   ===================================================================== */

window.SITE = {

  /* ---------- SITE PASSWORD ----------
     Guests type this once per device to open the site (capital letters don't matter).
     Change it here anytime — everyone will be asked for the new one.
     Leave it as "" to turn the password screen off. */
  sitePassword: "kirstin2027",

  /* ---------- THE TRIP ---------- */
  trip: {
    title: "Cabo, Babes.",
    occasion: "Kirstin’s Bachelorette",
    destination: "San José del Cabo, Mexico",
    datesText: "March 18–21, 2027",
    startDate: "2027-03-18",
    endDate: "2027-03-21",
    welcome: "Pack your best vacation outfits and plenty of sunscreen — we’re taking Kirstin to the tip of Baja for four days of sun, sea, margaritas and the kind of memories you only make with your favorite people. Everything you need lives right here, and we’ll keep it updated as plans come together.",
    signoff: "xo, the planning crew"
  },

  /* ---------- LINKS ----------
     vrbo, survey, googleFlights and destinationMap are final.
     Paste the others in once you have them (see the setup guide). */
  links: {
    vrbo: "https://vrbo.onelink.me/ItNz/pgfxxpi2",
    survey: "https://docs.google.com/forms/d/e/1FAIpQLSe9ttVjkvD4ioKbBfbSVOXZwcIU0T8JCvdsGG0isv0w8UIyhA/viewform",
    googleFlights: "https://www.google.com/travel/flights",
    destinationMap: "https://www.google.com/maps/search/San+Jose+del+Cabo+Mexico/",

    // Your Google Form for flight details (the "send" link of the form)
    flightForm: "",

    // The "Publish to web" CSV link of the Public tab in your responses sheet
    flightBoardCsv: "",

    // ONE shared photo album link — used by BOTH buttons on The Memories page
    photoAlbum: "",

    // Optional: Splitwise group, Venmo, or a shared expense sheet
    expenses: ""
  },

  /* ---------- ITINERARY ----------
     status: "tentative" or "confirmed"
     A calendar button appears ONLY when status is "confirmed"
     AND start and end times are filled in. Times are Cabo local time. */
  itinerary: [
    {
      date: "2027-03-18",
      theme: "Arrivals & welcome",
      activities: [
        { name: "Arrivals & villa check-in", start: "", end: "", status: "tentative",
          description: "Land at SJD, meet up and settle into the villa. Arrival groups are on the Flights & Arrivals page.",
          location: "Our villa in Costa Azul", mapUrl: "", bookingUrl: "" },
        { name: "Welcome dinner", start: "", end: "", status: "tentative",
          description: "Restaurant to be chosen — the survey results will help us decide.",
          location: "To be announced", mapUrl: "", bookingUrl: "" }
      ]
    },
    {
      date: "2027-03-19",
      theme: "Sun & sea",
      activities: [
        { name: "Beach club day", start: "", end: "", status: "tentative",
          description: "Day beds, swimming and long lunches. Spot to be selected.",
          location: "To be announced", mapUrl: "", bookingUrl: "" },
        { name: "Dinner in town", start: "", end: "", status: "tentative",
          description: "Details coming soon.",
          location: "To be announced", mapUrl: "", bookingUrl: "" }
      ]
    },
    {
      date: "2027-03-20",
      theme: "The big night",
      activities: [
        { name: "Daytime excursion", start: "", end: "", status: "tentative",
          description: "Boat day, spa or something adventurous — survey results will decide.",
          location: "To be announced", mapUrl: "", bookingUrl: "" },
        { name: "Bachelorette dinner & night out", start: "", end: "", status: "tentative",
          description: "Theme to be announced.",
          location: "To be announced", mapUrl: "", bookingUrl: "" }
      ]
    },
    {
      date: "2027-03-21",
      theme: "Farewell",
      activities: [
        { name: "Farewell brunch", start: "", end: "", status: "tentative",
          description: "One last toast before heading home.",
          location: "To be announced", mapUrl: "", bookingUrl: "" },
        { name: "Check-out & departures", start: "", end: "", status: "tentative",
          description: "Check-out time to be confirmed. Departure groups are on the Flights & Arrivals page.",
          location: "Our villa in Costa Azul", mapUrl: "", bookingUrl: "" }
      ]
    }
  ],

  /* ---------- THE VILLA ----------
     Don't put the street address, door codes or wifi passwords here —
     the website is public to anyone with the link. Share those in the group chat. */
  villa: {
    intro: "Home base for the weekend is our villa in Costa Azul, along the coast just outside San José del Cabo. Tap below to see the full listing, photos and amenities on VRBO.",
    // Paste image links here, e.g. ["https://.../photo1.jpg", "https://.../photo2.jpg"]
    photos: [],
    checkIn: "To be confirmed",
    checkOut: "To be confirmed",
    address: "Shared privately in the group chat",
    houseInfo: [
      "Bedroom assignments — to be confirmed",
      "House rules — to be confirmed",
      "Wifi details — shared privately in the group chat"
    ],
    transportation: "Airport transportation plan to be confirmed once flights are in.",
    reminders: [
      "Check the group chat for the address and arrival instructions before you fly",
      "Please read the house rules on the VRBO listing"
    ]
  },

  /* ---------- CABO GUIDE ----------
     category must be one of: "Beach clubs", "Restaurants", "Nightlife",
     "Excursions", "Shopping", "Local experiences".
     placeholder: true shows a "Selection coming soon" tag.
     photo: "" uses a default photo for the category. */
  guide: [
    { category: "Beach clubs", name: "Beach club — to be selected", placeholder: true, photo: "",
      description: "Our pick for a lazy day of day beds and swimming.",
      mapUrl: "https://www.google.com/maps/search/beach+club+San+Jose+del+Cabo/", websiteUrl: "" },
    { category: "Restaurants", name: "Welcome dinner — to be selected", placeholder: true, photo: "",
      description: "Our pick for the first night together.",
      mapUrl: "https://www.google.com/maps/search/restaurants+San+Jose+del+Cabo/", websiteUrl: "" },
    { category: "Restaurants", name: "Bachelorette dinner — to be selected", placeholder: true, photo: "",
      description: "Something special for the big night.",
      mapUrl: "https://www.google.com/maps/search/restaurants+San+Jose+del+Cabo/", websiteUrl: "" },
    { category: "Nightlife", name: "Night out — to be selected", placeholder: true, photo: "",
      description: "Where we’ll dance after dinner.",
      mapUrl: "https://www.google.com/maps/search/bars+San+Jose+del+Cabo/", websiteUrl: "" },
    { category: "Excursions", name: "Excursion — to be selected", placeholder: true, photo: "",
      description: "A boat day, a snorkel trip or something else — the survey decides.",
      mapUrl: "https://www.google.com/maps/search/tours+Los+Cabos/", websiteUrl: "" },
    { category: "Shopping", name: "Shopping stop — to be selected", placeholder: true, photo: "",
      description: "Somewhere for souvenirs and something new to wear out.",
      mapUrl: "https://www.google.com/maps/search/shopping+San+Jose+del+Cabo/", websiteUrl: "" },
    { category: "Local experiences", name: "Local experience — to be selected", placeholder: true, photo: "",
      description: "A taste of San José beyond the beach.",
      mapUrl: "https://www.google.com/maps/search/things+to+do+San+Jose+del+Cabo/", websiteUrl: "" }
  ],

  /* ---------- WHAT TO PACK ---------- */
  packing: [
    { title: "Travel essentials", items: ["Passport (valid for your whole trip)", "Phone, charger & power bank", "Copy of flight details", "Credit/debit card + some cash", "Travel-size wallet or crossbody", "Headphones"] },
    { title: "Beach & pool", items: ["2–3 swimsuits", "Cover-up or light layer", "Sunglasses", "Sun hat", "Beach bag", "Sandals or slides", "Waterproof phone pouch"] },
    { title: "Evening outfits", items: ["Outfit for the welcome dinner", "Outfit for the big night", "Comfortable going-out shoes", "Light layer for breezy evenings", "Accessories for the big night"] },
    { title: "Themed party outfits", items: ["Theme outfit #1 (theme to be announced)", "Theme outfit #2 (theme to be announced)"] },
    { title: "Sunscreen & toiletries", items: ["Reef-friendly sunscreen", "After-sun / aloe", "SPF lip balm", "Toiletries (and makeup, if you wear it)", "Any medications you need", "Bug spray"] },
    { title: "General", items: ["Pajamas & loungewear", "Workout clothes (optional)", "Reusable water bottle", "A small gift or card for Kirstin (optional)"] }
  ],
  outfitNotes: [
    { title: "Wear what you love", note: "Anyone can wear anything they want, any time — whatever makes you feel comfortable, confident and ready to have fun." },
    { title: "Theme nights", note: "Themes are just for fun. Join in however you like (or not at all) — we’ll post them here." }
  ],

  /* ---------- TRAVEL INFO ---------- */
  travel: {
    airport: "Fly into Los Cabos International Airport (SJD), the main airport for San José del Cabo.",
    transportation: "Plan to be confirmed — we’ll group rides by arrival time once flights are submitted.",
    checkIn: "Check-in details and arrival instructions will be shared privately in the group chat.",
    contacts: [
      { label: "Trip organizer", value: "Contact info shared in the group chat" },
      { label: "Villa host", value: "To be confirmed" }
    ],
    expensesNote: "How we’re splitting shared costs — to be confirmed."
  },

  /* ---------- FLIGHT BOARD ----------
     Guests landing within this many minutes of each other are grouped
     together as a possible shared ride. */
  rideWindowMinutes: 60
};
