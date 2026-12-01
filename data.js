const TRUEGRIDLEAF_PHONE = "9582113764";
const WHATSAPP_BASE = "https://wa.me/919582113764";

const FALLBACK_SVG =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0b3b2e"/><stop offset="100%" stop-color="#146c52"/></linearGradient></defs><rect width="800" height="500" fill="url(#g)"/><path d="M0 390 L190 210 L350 320 L540 160 L800 380 L800 500 L0 500 Z" fill="#06281f" opacity="0.65"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#f5b400" font-family="sans-serif" font-size="28" font-weight="bold">Truegridleaf • Sikkim</text></svg>'
  );

const PACKAGES = [
  {
    id: "gangtok-tsomgo-nathula",
    title: "Gangtok & Tsomgo – Nathula Classic",
    duration: "3 Nights / 4 Days",
    durationBucket: "short",
    categories: ["gangtok", "family"],
    region: "East Sikkim",
    places: "MG Marg, Tsomgo Lake (12,400 ft), Baba Mandir, Nathula Pass (Optional), Tashi Viewpoint, Rumtek Monastery",
    image: "tsomgo-lake.webp",
    badge: "Save 18% Direct",
    otaPrice: 9500,
    tiers: {
      budget: 7800,
      standard: 9600,
      luxury: 16500
    },
    inclusions: [
      "3 Nights hotel stay in Gangtok (Budget / 3★ / Luxury)",
      "Daily breakfast & dinner",
      "Private cab for NJP/IXB pickup, drop & sightseeing",
      "Tsomgo Lake & Baba Mandir permits arranged in advance"
    ],
    exclusions: [
      "Nathula Pass permit & army vehicle fee (₹3,000–₹4,000/cab)",
      "Lunches, yak rides & Ropeway tickets",
      "Train / flight tickets & personal expenses"
    ],
    itinerary: [
      { day: "Day 1: Bagdogra (IXB) / NJP to Gangtok", detail: "Meet our local driver at NJP/IXB, scenic 4.5-hr drive along the Teesta River to Gangtok. Evening stroll at MG Marg." },
      { day: "Day 2: Tsomgo Lake, Baba Mandir & Nathula Pass", detail: "Full-day high-altitude excursion to glacial Tsomgo Lake (12,400 ft) and Baba Harbhajan Singh Mandir. Optional Indo-China border Nathula Pass (closed Mondays)." },
      { day: "Day 3: Gangtok Heritage & Viewpoints", detail: "Visit Tashi Viewpoint, Ganesh Tok, Hanuman Tok, Do Drul Chorten Stupa, Institute of Tibetology, Flower Show, Banjhakri Falls & Gangtok Ropeway." },
      { day: "Day 4: Departure to NJP / Bagdogra", detail: "Breakfast at hotel followed by smooth private cab transfer back to NJP Railway Station or Bagdogra Airport." }
    ]
  },
  {
    id: "north-sikkim-expedition",
    title: "North Sikkim: Lachen, Gurudongmar & Lachung",
    duration: "2 Nights / 3 Days",
    durationBucket: "short",
    categories: ["north-sikkim", "adventure"],
    region: "North Sikkim",
    places: "Lachen, Gurudongmar Lake (17,800 ft), Chopta Valley, Lachung, Yumthang Valley (11,800 ft), Zero Point (Optional)",
    image: "north-sikkim.webp",
    badge: "Permit Included",
    otaPrice: 14500,
    tiers: {
      budget: 11900,
      standard: 13800,
      luxury: 18500
    },
    inclusions: [
      "2 Nights mountain lodge stay (1N Lachen + 1N Lachung)",
      "All meals included (Breakfast, Lunch & Dinner)",
      "Private luxury SUV (Innova / Xylo / Scorpio) from Gangtok",
      "100% North Sikkim Inner Line Permits arranged"
    ],
    exclusions: [
      "Zero Point / Mt. Katao / Kalapathar optional cab add-on",
      "Warm clothing rentals & personal expenses",
      "Landslide/weather contingency expenses"
    ],
    itinerary: [
      { day: "Day 1: Gangtok to Lachen via Waterfalls", detail: "Morning departure from Gangtok via Singhik Viewpoint, Seven Sisters Waterfall & Naga Falls. Arrive Lachen (8,838 ft) for warm dinner." },
      { day: "Day 2: Gurudongmar Lake to Lachung", detail: "Early morning drive through Thangu Valley to sacred Gurudongmar Lake (17,800 ft). Return for lunch and transfer to Lachung." },
      { day: "Day 3: Yumthang Valley & Return to Gangtok", detail: "Explore Yumthang Valley of Flowers (11,800 ft) & hot springs (optional Zero Point 15,300 ft). Afternoon drive back to Gangtok." }
    ]
  },
  {
    id: "darjeeling-gangtok-escape",
    title: "Darjeeling & Gangtok Twin Hills Escape",
    duration: "4 Nights / 5 Days",
    durationBucket: "medium",
    categories: ["gangtok", "darjeeling", "family", "honeymoon"],
    region: "Sikkim & Darjeeling",
    places: "MG Marg, Tsomgo Lake, Baba Mandir, Tiger Hill Sunrise, Batasia Loop, Ghoom Monastery, Tea Gardens",
    image: "darjeeling.webp",
    badge: "Best Seller",
    otaPrice: 12800,
    tiers: {
      budget: 10200,
      standard: 12600,
      luxury: 23500
    },
    inclusions: [
      "4 Nights stays (2N Gangtok + 2N Darjeeling)",
      "Daily breakfast & dinner",
      "Private vehicle for all inter-city & local sightseeing",
      "Tsomgo Lake & Baba Mandir permit assistance"
    ],
    exclusions: [
      "Nathula Pass optional permit fee",
      "Darjeeling Toy Train joyride tickets",
      "Monument entry fees & lunches"
    ],
    itinerary: [
      { day: "Day 1: Arrival in Gangtok", detail: "Pickup from NJP / Bagdogra Airport and transfer to Gangtok. Evening leisure walk on MG Marg." },
      { day: "Day 2: Tsomgo Lake & Baba Mandir", detail: "Full-day trip to Tsomgo Lake & Baba Mandir (optional Nathula Pass). Evening free in Gangtok." },
      { day: "Day 3: Gangtok Half-Day & Transfer to Darjeeling", detail: "Morning visit to Tashi Viewpoint, Ganesh Tok & Do Drul Chorten, then scenic drive through Teesta Valley to Darjeeling." },
      { day: "Day 4: Tiger Hill Sunrise & Darjeeling Tour", detail: "4 AM Tiger Hill Kanchenjunga sunrise, Batasia Loop, Ghoom Monastery, HMI, Zoo, Tenzing Rock & Tea Gardens." },
      { day: "Day 5: Departure to NJP / Bagdogra", detail: "Breakfast with mountain views followed by drop-off at NJP / IXB." }
    ]
  },
  {
    id: "pelling-ravangla-west",
    title: "Pelling, Ravangla & West Sikkim Heritage",
    duration: "4 Nights / 5 Days",
    durationBucket: "medium",
    categories: ["pelling", "family", "honeymoon"],
    region: "West & South Sikkim",
    places: "Pelling Skywalk, Chenrezig Statue, Pemayangtse Monastery, Khecheopalri Lake, Rabdentse Ruins, Buddha Park Ravangla",
    image: "pelling-skywalk.webp",
    badge: "Local HQ Special",
    otaPrice: 15200,
    tiers: {
      budget: 12500,
      standard: 15000,
      luxury: 24800
    },
    inclusions: [
      "4 Nights stays (2N Pelling near Rimbi Rd + 1N Ravangla + 1N Gangtok)",
      "Daily breakfast & dinner",
      "Private cab with experienced West Sikkim hill driver",
      "Complimentary local Pelling trip coordination from our HQ"
    ],
    exclusions: [
      "Skywalk & monastery entry tickets",
      "Lunches & personal expenses",
      "Air / rail tickets"
    ],
    itinerary: [
      { day: "Day 1: NJP / IXB to Pelling", detail: "Drive through Rangeet valley to Pelling (7,200 ft). Check-in near Rimbi Road with views of Mt. Kanchenjunga." },
      { day: "Day 2: Pelling Full-Day Sightseeing", detail: "Visit Pelling Glass Skywalk & 137-ft Chenrezig Statue, Pemayangtse Monastery, Rabdentse Palace Ruins, Khecheopalri Wishing Lake & Kanchenjunga Falls." },
      { day: "Day 3: Pelling to Ravangla via Yuksom", detail: "Excursion to historic Yuksom (Norbugang Throne & Dubdi Monastery) or Rimbi Orange Garden, then transfer to Ravangla." },
      { day: "Day 4: Buddha Park, Namchi & Gangtok", detail: "Morning visit to Tathagata Tsal (Buddha Park), Temi Tea Garden & Namchi Char Dham, arriving Gangtok by evening." },
      { day: "Day 5: Departure", detail: "Morning transfer from Gangtok to Bagdogra Airport / NJP Railway Station." }
    ]
  },
  {
    id: "silk-route-zuluk",
    title: "Old Silk Route: Zuluk, Gnathang & Aritar",
    duration: "3 Nights / 4 Days",
    durationBucket: "short",
    categories: ["silk-route", "adventure"],
    region: "East Sikkim",
    places: "Aritar Lampokhari Lake, Zuluk 32 Hairpin Loops, Thambi Viewpoint (11,200 ft), Gnathang Valley (13,500 ft), Kupup Lake",
    image: "zuluk-silk-route.webp",
    badge: "Offbeat Favorite",
    otaPrice: 16800,
    tiers: {
      budget: 13900,
      standard: 15800,
      luxury: 21000
    },
    inclusions: [
      "3 Nights cozy homestays (Aritar, Zuluk / Padamchen, Gnathang)",
      "Breakfast, lunch & dinner at homestays",
      "Private SUV + Silk Route Inner Line Permits"
    ],
    exclusions: [
      "Optional Nathula Pass add-on",
      "Personal expenses & heater charges if applicable"
    ],
    itinerary: [
      { day: "Day 1: NJP / IXB to Aritar / Padamchen", detail: "Drive along Rongli to Aritar (Lampokhari Lake) or Padamchen. Silk Route permit check at Rongli." },
      { day: "Day 2: Zuluk Loops & Thambi Viewpoint to Gnathang", detail: "Ascend the iconic 32 hairpin bends of Zuluk (Bhulbhulaiya) to Thambi Viewpoint (11,200 ft) and Gnathang Valley (13,500 ft)." },
      { day: "Day 3: Kupup Lake, Old Baba Mandir & Tsomgo", detail: "Sunrise over Kanchenjunga, drive past Kupup Elephant Lake & highest golf course to Tsomgo Lake and Gangtok." },
      { day: "Day 4: Departure to NJP / Bagdogra", detail: "Morning departure from Gangtok/Aritar to Bagdogra or NJP." }
    ]
  },
  {
    id: "grand-sikkim-7d",
    title: "Grand Sikkim: Gangtok, North Sikkim & Pelling",
    duration: "6 Nights / 7 Days",
    durationBucket: "long",
    categories: ["gangtok", "north-sikkim", "pelling", "family"],
    region: "East, North & West Sikkim",
    places: "Gangtok, Tsomgo Lake, Lachung, Yumthang Valley, Zero Point, Ravangla Buddha Park, Pelling Skywalk & Waterfalls",
    image: "family-sikkim.webp",
    badge: "Most Popular",
    otaPrice: 22500,
    tiers: {
      budget: 18500,
      standard: 22400,
      luxury: 36500
    },
    inclusions: [
      "6 Nights accommodation (3N Gangtok + 1N Lachung + 2N Pelling)",
      "Daily breakfast & dinner (all meals in Lachung)",
      "Private Innova/Xylo/SUV throughout",
      "Tsomgo Lake & North Sikkim permits included"
    ],
    exclusions: [
      "Zero Point & Nathula optional permits",
      "Lunches in Gangtok/Pelling & entry tickets"
    ],
    itinerary: [
      { day: "Day 1: NJP / IXB to Gangtok", detail: "Transfer to Gangtok, hotel check-in and evening walk on MG Marg." },
      { day: "Day 2: Tsomgo Lake & Baba Mandir", detail: "Excursion to glacial Tsomgo Lake & Baba Mandir (optional Nathula Pass)." },
      { day: "Day 3: Gangtok to Lachung", detail: "Scenic drive past Seven Sisters & Bhim Nala Waterfalls to Lachung Valley." },
      { day: "Day 4: Yumthang Valley & Return to Gangtok", detail: "Morning visit to Yumthang Valley (11,800 ft) & optional Zero Point. Return to Gangtok." },
      { day: "Day 5: Gangtok to Pelling via Ravangla", detail: "Visit Ravangla Buddha Park en route to our home base in Pelling." },
      { day: "Day 6: Pelling Full-Day Sightseeing", detail: "Explore Pelling Skywalk, Pemayangtse Monastery, Rabdentse Ruins, Khecheopalri Lake & Kanchenjunga Falls." },
      { day: "Day 7: Departure to NJP / Bagdogra", detail: "Breakfast and scenic drop to Bagdogra Airport or NJP." }
    ]
  },
  {
    id: "honeymoon-special-6d",
    title: "Honeymoon Special: Gangtok, Lachung & Darjeeling",
    duration: "5 Nights / 6 Days",
    durationBucket: "medium",
    categories: ["honeymoon", "north-sikkim", "darjeeling"],
    region: "Sikkim & Darjeeling",
    places: "MG Marg, Lachung Snow Valley, Yumthang Hot Springs, Tsomgo Lake, Darjeeling Tea Estates, Tiger Hill",
    image: "honeymoon-lake.webp",
    badge: "Couple Favorite",
    otaPrice: 18200,
    tiers: {
      budget: 14800,
      standard: 17900,
      luxury: 31800
    },
    inclusions: [
      "5 Nights mountain-view rooms (2N Gangtok + 1N Lachung + 2N Darjeeling)",
      "Flower bed decoration & candlelight dinner (1 night)",
      "Private cab with dedicated local chauffeur",
      "North & East Sikkim permits included"
    ],
    exclusions: [
      "Optional Zero Point & Nathula Pass fees",
      "Toy Train tickets & personal expenses"
    ],
    itinerary: [
      { day: "Day 1: Arrival in Gangtok", detail: "Pickup from NJP/IXB and transfer to Gangtok. Romantic evening stroll at MG Marg." },
      { day: "Day 2: Gangtok to Lachung", detail: "Drive through misty mountain valleys and waterfalls to Lachung." },
      { day: "Day 3: Yumthang Valley to Gangtok", detail: "Explore Yumthang Valley of Flowers & hot springs, then return to Gangtok." },
      { day: "Day 4: Tsomgo Lake & Transfer to Darjeeling", detail: "Morning visit to Tsomgo Lake & Baba Mandir, followed by drive to Darjeeling." },
      { day: "Day 5: Tiger Hill & Tea Gardens", detail: "Sunrise over Kanchenjunga at Tiger Hill, Batasia Loop, Peace Pagoda & Happy Valley Tea Estate." },
      { day: "Day 6: Departure", detail: "Transfer from Darjeeling to NJP / Bagdogra Airport." }
    ]
  },
  {
    id: "complete-himalayan-10d",
    title: "Complete Himalayan Circuit: Darjeeling, Pelling, Gangtok & North",
    duration: "9 Nights / 10 Days",
    durationBucket: "long",
    categories: ["darjeeling", "pelling", "gangtok", "north-sikkim", "family"],
    region: "Complete Sikkim & Darjeeling",
    places: "Darjeeling, Pelling, Ravangla, Gangtok, Tsomgo Lake, Lachen, Gurudongmar Lake, Lachung, Yumthang Valley",
    image: "buddha-park.webp",
    badge: "All-In-One",
    otaPrice: 36000,
    tiers: {
      budget: 29500,
      standard: 35800,
      luxury: 52000
    },
    inclusions: [
      "9 Nights verified stays across Darjeeling, Pelling, Gangtok, Lachen & Lachung",
      "Daily breakfast & dinner (all meals in North Sikkim)",
      "Dedicated private SUV & 24/7 local operations support",
      "All Inner Line & Protected Area Permits"
    ],
    exclusions: [
      "Nathula Pass & Zero Point optional add-ons",
      "Toy Train, Ropeway & monument tickets"
    ],
    itinerary: [
      { day: "Day 1: NJP / IXB to Darjeeling", detail: "Drive to Darjeeling, evening walk at Chowrasta & Mall Road." },
      { day: "Day 2: Darjeeling Full-Day Sightseeing", detail: "Tiger Hill sunrise, Ghoom Monastery, Batasia Loop, HMI, Zoo & Tea Gardens." },
      { day: "Day 3: Darjeeling to Pelling", detail: "Scenic cross-border drive to Pelling (Rimbi Road) with Kanchenjunga views." },
      { day: "Day 4: Pelling Sightseeing", detail: "Skywalk, Chenrezig Statue, Pemayangtse Monastery, Khecheopalri Lake & Kanchenjunga Falls." },
      { day: "Day 5: Pelling to Gangtok via Ravangla", detail: "Stop at Buddha Park Ravangla & Temi Tea Garden en route to Gangtok." },
      { day: "Day 6: Gangtok to Lachen", detail: "Drive north via Singhik Viewpoint & Seven Sisters Waterfalls to Lachen." },
      { day: "Day 7: Gurudongmar Lake to Lachung", detail: "Early morning Gurudongmar Lake (17,800 ft) excursion, transfer to Lachung." },
      { day: "Day 8: Yumthang Valley to Gangtok", detail: "Visit Yumthang Valley (optional Zero Point) and return to Gangtok." },
      { day: "Day 9: Tsomgo Lake & Baba Mandir", detail: "Full-day trip to Tsomgo Lake & Baba Mandir (optional Nathula Pass)." },
      { day: "Day 10: Departure to NJP / Bagdogra", detail: "Smooth transfer back to Bagdogra Airport or NJP Station." }
    ]
  }
];

const DAILY_HIKES = [
  {
    id: "khecheopalri-yuksom",
    title: "Khecheopalri Lake to Yuksom Nature Hike",
    duration: "1 Day (6–7 hrs)",
    difficulty: "Easy–Moderate",
    location: "West Sikkim (Near Pelling)",
    price: 2200,
    image: "hike-khecheopalri.webp",
    summary: "Walk through prayer-flag forest trails, traditional Lepcha/Limboo villages, and cardamom farms from sacred Khecheopalri Lake to historic Yuksom.",
    highlights: [
      "Morning blessing walk around sacred Khecheopalri Wishing Lake",
      "Forest trail through bamboo groves & suspension bridges",
      "Local organic lunch stop in Yuksam / Dubdi trail",
      "Pickup & drop from Pelling (Rimbi Road) included"
    ]
  },
  {
    id: "pemayangtse-rabdentse-walk",
    title: "Pemayangtse – Rabdentse – Skywalk Heritage Trail",
    duration: "Half / Full Day",
    difficulty: "Easy",
    location: "Pelling, West Sikkim",
    price: 1500,
    image: "pelling-skywalk.webp",
    summary: "Guided cultural forest walk linking 17th-century Pemayangtse Monastery, bird-rich Sidkeong Tulku trails, and the ancient Rabdentse Palace ruins.",
    highlights: [
      "Mossy forest path to Rabdentse Ruins overlooking Kanchenjunga",
      "Visit 300-year-old Pemayangtse Monastery",
      "Pelling Glass Skywalk & Chenrezig Statue viewpoint"
    ]
  },
  {
    id: "changay-waterfalls-hike",
    title: "Changay Waterfalls & Dentam Valley Hike",
    duration: "1 Day (5–6 hrs)",
    difficulty: "Easy–Moderate",
    location: "Dentam, West Sikkim",
    price: 2400,
    image: "hike-changay.webp",
    summary: "Refreshing day hike near Pelling through alpine cheese valleys, Singshore Bridge, and the roaring 300-ft Changay Waterfall.",
    highlights: [
      "Walk across Singshore Bridge (one of Asia's highest suspension bridges)",
      "Visit Alpine Cheese Factory at Dentam",
      "Guided waterfall trail with tea & snacks"
    ]
  },
  {
    id: "fambong-lho-hike",
    title: "Fambong Lho Wildlife Sanctuary Day Hike",
    duration: "1 Day (6 hrs)",
    difficulty: "Moderate",
    location: "Near Gangtok, East Sikkim",
    price: 2600,
    image: "hike-fambong.webp",
    summary: "Oak, rhododendron, and orchid forest trail just outside Gangtok leading to Tinjurey viewpoint with sweeping Kanchenjunga panoramas.",
    highlights: [
      "Spot Himalayan birds, red panda habitat & wild orchids",
      "Summit ridge walk to Tinjurey Watchtower",
      "Includes sanctuary entry & local Gangtok guide"
    ]
  },
  {
    id: "barsey-rhododendron-trek",
    title: "Barsey Rhododendron Sanctuary Trail",
    duration: "2 Nights / 3 Days",
    difficulty: "Easy–Moderate",
    location: "Okhrey – Hilley, West Sikkim",
    price: 7500,
    image: "trek-barsey.avif",
    summary: "Short Himalayan trek along the Singalila ridge bursting with scarlet & pink rhododendrons (best Mar–May & Oct–Dec).",
    highlights: [
      "4 km gentle forest walk from Hilley to Barsey (10,000 ft)",
      "Cozy Okhrey homestay + Barsey eco-lodge stay",
      "All meals, guide & permits included"
    ]
  },
  {
    id: "dzongri-goechala-trek",
    title: "Dzongri & Goechala Base Camp Trek",
    duration: "5D / 10D Options",
    difficulty: "Moderate–Hard",
    location: "Yuksom, Kanchenjunga NP",
    price: 12500,
    image: "trek-goechala.webp",
    summary: "Iconic high-altitude Kanchenjunga National Park expedition via Sachen, Tshoka, Dzongri Top (13,680 ft), Samiti Lake & Goechala Viewpoint.",
    highlights: [
      "Certified local trekking guide, cooks & yak/porter support",
      "All Kanchenjunga National Park permits & camping gear",
      "Direct Yuksom / Pelling base coordination"
    ]
  }
];

const CAB_SEASONS = {
  off: {
    label: "Off Season: 1 Feb – 31 Mar, 1 Jul – 15 Sep & 22 Dec – 31 Jan",
    rows: [
      { route: "Bagdogra (IXB) / NJP ↔ Gangtok or Darjeeling", suv: "₹4,000", small: "₹3,000" },
      { route: "Gangtok ↔ Tsomgo Lake & Baba Mandir", suv: "₹4,000", small: "₹3,000" },
      { route: "Nathula Pass Permit & Army Zone Add-on (Max 6 pax)", suv: "₹3,000", small: "N/A (SUV Only)" },
      { route: "Gangtok ↔ Pelling Drop (via Ravangla)", suv: "₹4,500", small: "₹3,500" },
      { route: "Pelling Full-Day Local Sightseeing", suv: "₹4,000", small: "₹3,000" },
      { route: "Gangtok ↔ Namchi / Ravangla Day Trip", suv: "₹4,500", small: "₹3,500" },
      { route: "North Sikkim 1N/2D (Lachung & Yumthang)", suv: "₹9,000", small: "N/A (SUV Only)" },
      { route: "North Sikkim 2N/3D (Lachen, Gurudongmar & Lachung)", suv: "₹15,000", small: "N/A (SUV Only)" }
    ]
  },
  mid: {
    label: "Mid Season: 1 – 20 Apr, 21 – 30 Jun, 16 – 30 Sep & 1 Nov – 21 Dec",
    rows: [
      { route: "Bagdogra (IXB) / NJP ↔ Gangtok or Darjeeling", suv: "₹4,500", small: "₹3,500" },
      { route: "Gangtok ↔ Tsomgo Lake & Baba Mandir", suv: "₹4,500", small: "₹3,500" },
      { route: "Nathula Pass Permit & Army Zone Add-on (Max 6 pax)", suv: "₹3,500", small: "N/A (SUV Only)" },
      { route: "Gangtok ↔ Pelling Drop (via Ravangla)", suv: "₹5,000", small: "₹4,000" },
      { route: "Pelling Full-Day Local Sightseeing", suv: "₹4,500", small: "₹3,500" },
      { route: "Gangtok ↔ Namchi / Ravangla Day Trip", suv: "₹5,000", small: "₹4,000" },
      { route: "North Sikkim 1N/2D (Lachung & Yumthang)", suv: "₹10,000", small: "N/A (SUV Only)" },
      { route: "North Sikkim 2N/3D (Lachen, Gurudongmar & Lachung)", suv: "₹16,500", small: "N/A (SUV Only)" }
    ]
  },
  peak: {
    label: "Peak Season: 21 Apr – 20 Jun & 1 Oct – 21 Dec",
    rows: [
      { route: "Bagdogra (IXB) / NJP ↔ Gangtok or Darjeeling", suv: "₹5,000", small: "₹4,200" },
      { route: "Gangtok ↔ Tsomgo Lake & Baba Mandir", suv: "₹5,000", small: "₹4,000" },
      { route: "Nathula Pass Permit & Army Zone Add-on (Max 6 pax)", suv: "₹4,000", small: "N/A (SUV Only)" },
      { route: "Gangtok ↔ Pelling Drop (via Ravangla)", suv: "₹5,500", small: "₹4,500" },
      { route: "Pelling Full-Day Local Sightseeing", suv: "₹5,000", small: "₹4,000" },
      { route: "Gangtok ↔ Namchi / Ravangla Day Trip", suv: "₹5,500", small: "₹4,500" },
      { route: "North Sikkim 1N/2D (Lachung & Yumthang)", suv: "₹11,000", small: "N/A (SUV Only)" },
      { route: "North Sikkim 2N/3D (Lachen, Gurudongmar & Lachung)", suv: "₹18,000", small: "N/A (SUV Only)" }
    ]
  }
};

const FAQS = [
  {
    q: "Why are Truegridleaf prices 15%–20% lower than MakeMyTrip or Goibibo?",
    a: "Large travel portals add 15%–25% marketplace commissions and outsource ground operations to local agencies anyway. With Truegridleaf, you book directly with our registered Pelling & Gangtok team with zero middleman markup."
  },
  {
    q: "What documents are required for Nathula Pass & North Sikkim permits?",
    a: "Indian travelers need an original + 2 photocopies of Voter ID, Passport, or Driving License (note: Aadhaar card is NOT accepted for Sikkim restricted-area permits) along with 4 recent passport-size photos per person. Send photos on WhatsApp 48 hours prior so we prepare permits in advance."
  },
  {
    q: "What happens if there is a landslide or snowfall road closure?",
    a: "Because our team operates 24/7 on the ground in Pelling and Gangtok, we immediately arrange alternate safe routes, backup vehicles, or rescheduled stays at zero extra agency fee."
  },
  {
    q: "Can I customize hotels, cab type, or add a daily hike around Pelling?",
    a: "Yes! Every itinerary is 100% customizable. You can mix Budget homestays with Luxury resorts, upgrade to an Innova Crysta, or add a half-day Khecheopalri / Pemayangtse hike right from our Rimbi Road, Pelling office."
  },
  {
    q: "Which days is Nathula Pass closed?",
    a: "Nathula Pass (Indo-China border) is closed every Monday (and occasionally Tuesday for maintenance). We always structure your Gangtok schedule so Tsomgo & Nathula fall on an open day."
  }
];
