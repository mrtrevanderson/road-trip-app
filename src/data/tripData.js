export const tripData = {
  title: "Jacksonville to Raleigh Road Trip",
  travelers: ["Trevor", "Travel Partner"],
  departureCity: "Jacksonville, FL",
  startDate: "2026-07-01",
  endDate: "2026-07-12",
  totalMiles: 820,
  totalDrivingHours: 13,
  rentalCar: {
    company: "Enterprise",
    vehicle: "Nissan Rogue or similar (Intermediate SUV)",
    costcoConfirmation: "C494688072",
    enterpriseConfirmation: "2119851132",
    pickup: { date: "2026-07-01", time: "8:30 PM", location: "Jacksonville International Airport, 2400 Yankee Clipper Dr, Jacksonville FL 32218", phone: "833-856-0894" },
    dropoff: { date: "2026-07-07", time: "12:00 PM", location: "Enterprise Raleigh S. Wilmington St, 3600 S Wilmington St, Raleigh, NC 27603", phone: "919-771-1300" },
    totalPrice: 347.01,
    notes: "Reserve Now, Pay Later — $347.01 due at agency. Unlimited mileage. Bring Costco membership card at pickup."
  },
  days: [
    {
      id: 1,
      date: "2026-07-01",
      label: "Day 1",
      title: "Arrive Jacksonville → St. Augustine",
      driving: { from: "Jacksonville Airport (JAX)", to: "St. Augustine, FL", miles: 48, hours: 1 },
      overnight: "St. Augustine, FL",
      stops: [
        {
          id: "jax-airport",
          name: "Jacksonville International Airport (JAX)",
          type: "transit",
          lat: 30.4941,
          lng: -81.6879,
          description: "Pick up your Enterprise rental (Nissan Rogue or similar) at 8:30 PM — the counter is by baggage claim, self-service kiosks available. Bring your Costco membership card. You are officially on the road!",
          highlights: [
            "Enterprise counter at baggage claim — look for self-service kiosks",
            "Enterprise Confirmation: #2119851132 · Costco: #C494688072",
            "Vehicle: Nissan Rogue or similar · Unlimited mileage"
          ],
          food: [],
          tips: [
            "Bring your Costco membership card — required at pickup",
            "Fill up gas before leaving Jacksonville — price at the airport is higher",
            "The drive south on I-95 is smooth and takes about 45 minutes",
            "DoubleTree check-in is 4pm — call ahead if arriving earlier, they may have your room ready"
          ],
          duration: "Pickup 8:30 PM"
        },
        {
          id: "st-augustine-day1",
          name: "St. Augustine Historic District",
          type: "historic",
          lat: 29.8995,
          lng: -81.3146,
          description: "The oldest European settlement in the continental United States, founded in 1565. Walking these streets feels like stepping into a Spanish colonial time capsule. You have two full days to explore.",
          highlights: [
            "Castillo de San Marcos — 17th-century Spanish fort, one of the best-preserved in the Western Hemisphere",
            "St. George Street — pedestrian shopping and dining street in the heart of the historic district",
            "Flagler College — stunning Spanish Renaissance architecture built by oil tycoon Henry Flagler",
            "The Bridge of Lions — gorgeous drawbridge and great photo opportunity"
          ],
          food: [
            { name: "The Floridian", type: "dinner", vibe: "Farm-to-table Southern comfort, great shrimp and grits", priceRange: "$$" },
            { name: "Collage Restaurant", type: "dinner", vibe: "Upscale fusion, waterfront views, fantastic wine list", priceRange: "$$$" },
            { name: "St. Augustine Fish Camp", type: "lunch", vibe: "Casual waterfront seafood, killer fish tacos", priceRange: "$$" }
          ],
          tips: ["Park once and walk everywhere — the historic district is very walkable", "Check tide times for Anastasia Island beach"],
          duration: "2 nights"
        }
      ],
      hotel: {
        name: "DoubleTree by Hilton St. Augustine Historic District",
        address: "116 San Marco Avenue, St. Augustine, FL 32084",
        stars: 3,
        priceRange: "Booked ✓",
        lat: 29.9017,
        lng: -81.3145,
        notes: "Confirmation #97861201 · Check-in: Wed Jul 1, 4:00 PM · Check-out: Fri Jul 3, 11:00 AM · Hilton Honors #1932674425. Phone: +1 904-825-1923.",
        bookingUrl: "https://www.hilton.com",
        alternates: []
      }
    },
    {
      id: 2,
      date: "2026-07-02",
      label: "Day 2",
      title: "Full Day in St. Augustine",
      driving: null,
      overnight: "St. Augustine, FL",
      stops: [
        {
          id: "anastasia-state-park",
          name: "Anastasia State Park",
          type: "beach",
          lat: 29.869,
          lng: -81.267,
          description: "Over 1,600 acres of pristine Atlantic beachfront with white sand, warm water, and sea turtles nesting in summer. One of Florida's best state parks.",
          highlights: [
            "4 miles of uncrowded Atlantic beach",
            "Salt Run lagoon — calm water perfect for kayaking",
            "Loggerhead sea turtle nesting season (June–August)",
            "Nature trails through coastal hammock"
          ],
          food: [],
          tips: ["Arrive before 9am in July — parking fills up fast", "Bring water shoes, the sand gets very hot", "Rent kayaks at the park concession stand"],
          duration: "Morning, 3–4 hours"
        },
        {
          id: "lightner-museum",
          name: "Lightner Museum",
          type: "museum",
          lat: 29.8953,
          lng: -81.3136,
          description: "Housed in Henry Flagler's former Alcazar Hotel (1888), this museum holds a remarkable collection of Gilded Age antiques, art, and curiosities. The building itself is the exhibit.",
          highlights: [
            "Stunning Spanish Renaissance interior architecture",
            "Victorian-era mechanical musical instruments",
            "Antique glassware collection",
            "Café Alcazar in the former hotel pool"
          ],
          food: [
            { name: "Café Alcazar", type: "lunch", vibe: "Casual cafe literally inside an old swimming pool. Surreal and delightful.", priceRange: "$$" }
          ],
          tips: ["Allow 1.5 hours minimum", "The pool-turned-cafe is a must — sit and have lunch there"],
          duration: "2 hours"
        },
        {
          id: "st-augustine-evening",
          name: "Evening on the Bayfront",
          type: "food",
          lat: 29.891,
          lng: -81.311,
          description: "End the day with sunset cocktails overlooking Matanzas Bay, followed by dinner on Avenida Menendez.",
          highlights: [
            "Sunset from the seawall is spectacular",
            "Ghost Tour of St. Augustine — departs at 8pm from the Old Jail",
            "AIA Ale Works — rooftop bar with bay views"
          ],
          food: [
            { name: "AIA Ale Works", type: "drinks", vibe: "Rooftop bar, great craft beer, best sunset views in the city", priceRange: "$$" },
            { name: "O.C. White's Seafood & Spirits", type: "dinner", vibe: "Classic St. Augustine waterfront dining, great grouper", priceRange: "$$" }
          ],
          tips: ["Book the ghost tour online in advance — they sell out in July", "The bridge at sunset is a great photo spot"],
          duration: "Evening"
        }
      ],
      hotel: {
        name: "DoubleTree by Hilton St. Augustine Historic District",
        address: "116 San Marco Avenue, St. Augustine, FL 32084",
        stars: 3,
        priceRange: "Booked ✓",
        lat: 29.9017,
        lng: -81.3145,
        notes: "Night 2 — Checkout tomorrow (Jul 3) by 11:00 AM.",
        bookingUrl: "https://www.hilton.com",
        alternates: []
      }
    },
    {
      id: 3,
      date: "2026-07-03",
      label: "Day 3",
      title: "Checkout → Drive Through Savannah → Mt. Pleasant Airbnb",
      driving: { from: "St. Augustine, FL", to: "Mt. Pleasant, SC", miles: 290, hours: 4.5, stops: ["Savannah, GA (lunch/drive-through stop)"] },
      overnight: "Mt. Pleasant, SC",
      stops: [
        {
          id: "savannah-drivethrough",
          name: "Savannah Drive-Through & Lunch Stop",
          type: "food",
          lat: 32.0835,
          lng: -81.0998,
          description: "You are passing through one of the most beautiful cities in America — worth a quick stop for lunch and a short walk through the famous moss-draped squares, even if you're not staying the night.",
          highlights: [
            "Forsyth Park — 10-minute detour for the famous fountain and Spanish moss canopy",
            "River Street — quick waterfront walk, great for a coffee or bite",
            "The 22 Historic Squares — even a 30-minute drive through gives a feel for the magic"
          ],
          food: [
            { name: "The Collins Quarter", type: "lunch", vibe: "Melbourne-style cafe, incredible coffee and food, one of Savannah's best", priceRange: "$$" },
            { name: "Clary's Cafe", type: "lunch", vibe: "Old-school Savannah diner since 1903, featured in Midnight in the Garden of Good and Evil", priceRange: "$" },
            { name: "Zunzi's", type: "lunch", vibe: "Legendary Savannah takeout spot — South African inspired, long lines but worth it", priceRange: "$" }
          ],
          tips: [
            "Keep the stop to 1–1.5 hours to hit Mt. Pleasant by 4pm check-in",
            "Savannah allows open-container drinking — grab a to-go drink and walk a square",
            "Park near Forsyth Park or River Street for the most walkable lunch access"
          ],
          duration: "1–1.5 hour stop"
        },
        {
          id: "mt-pleasant-airbnb-arrive",
          name: "Mt. Pleasant, SC — Airbnb Arrival",
          type: "family",
          lat: 32.792,
          lng: -79.877,
          description: "Mt. Pleasant is directly across the Ravenel Bridge from downtown Charleston — you are essentially staying in the Charleston metro with a local neighborhood feel. Check-in at 4pm at your Airbnb on Cooper Village Lane.",
          highlights: [
            "Just 5–10 minutes from downtown Charleston via the Arthur Ravenel Jr. Bridge",
            "Coleman Blvd — the main strip in Mt. Pleasant, lined with restaurants and shops",
            "Shem Creek — beautiful tidal creek area with great casual seafood restaurants and sunset views",
            "Sullivan's Island and Isle of Palms beaches are 15 minutes away"
          ],
          food: [
            { name: "Shem Creek Bar & Grill", type: "dinner", vibe: "Classic waterfront seafood on the creek, great sunset views", priceRange: "$$" },
            { name: "Red's Ice House", type: "dinner", vibe: "Casual, fun, outdoor seating over the water — local institution", priceRange: "$$" },
            { name: "Page's Okra Grill", type: "dinner", vibe: "Southern comfort food beloved by locals, great shrimp and grits", priceRange: "$$" }
          ],
          tips: [
            "Tonight is a good low-key night — you've had a long drive. Shem Creek is perfect for a casual dinner",
            "Unpack and get settled — you have tomorrow (4th of July) for the big Charleston day"
          ],
          duration: "Arrival evening"
        }
      ],
      hotel: {
        name: "Airbnb — Mt. Pleasant",
        address: "525 Cooper Village Lane, Mt. Pleasant, SC",
        stars: null,
        priceRange: "Booked ✓",
        lat: 32.792,
        lng: -79.877,
        notes: "Check-in: Fri Jul 3, 4:00 PM · Check-out: Sun Jul 5, 11:00 AM. 2 nights. Private home in Mt. Pleasant — 5 min to Ravenel Bridge, 10 min to downtown Charleston.",
        bookingUrl: null,
        alternates: []
      }
    },
    {
      id: 4,
      date: "2026-07-04",
      label: "Day 4",
      title: "4th of July! Full Day in Charleston",
      driving: null,
      overnight: "Mt. Pleasant, SC",
      stops: [
        {
          id: "charleston-4th",
          name: "Historic Downtown Charleston",
          type: "historic",
          lat: 32.7761,
          lng: -79.9310,
          description: "The 4th of July in Charleston is something special. The city celebrates with fireworks over the harbor, live music in the streets, and an infectious patriotic energy in one of America's most beautiful and historic cities. You are a 10-minute drive from everything.",
          highlights: [
            "Rainbow Row — the most photographed block in Charleston, 13 colorful antebellum houses along East Bay St",
            "The Battery — stately promenade with antebellum mansions facing Charleston Harbor",
            "White Point Garden — beautiful park at the tip of the peninsula",
            "4th of July fireworks over the harbor — best viewed from Waterfront Park or the Ravenel Bridge",
            "French Quarter — dense with art galleries, boutiques, and historic churches",
            "St. Philip's Church (1836) — elegant neoclassical steeple dominates the skyline"
          ],
          food: [
            { name: "Husk Charleston", type: "dinner", vibe: "The original location. Sean Brock's legendary Southern fine dining — probably the most important restaurant in modern American Southern cuisine.", priceRange: "$$$" },
            { name: "Poogan's Porch", type: "lunch", vibe: "Classic Charleston Southern cooking since 1976 in a Victorian house. Shrimp and grits are legendary.", priceRange: "$$" },
            { name: "FIG", type: "dinner", vibe: "Outstanding farm-to-table, rotating seasonal menu, beloved by locals", priceRange: "$$$" },
            { name: "The Glass Onion", type: "breakfast", vibe: "Local favorite, old-school Southern breakfast, great biscuits", priceRange: "$" }
          ],
          tips: [
            "Drive into the peninsula and park early — by afternoon the 4th of July crowds make parking brutal",
            "Waterfront Park (Vendue Range) is the best spot for fireworks viewing over the harbor",
            "Book dinner reservations well in advance — 4th of July week is one of the busiest of the year",
            "The walk back over the Ravenel Bridge at night is spectacular if you're feeling adventurous"
          ],
          duration: "Full day + fireworks evening"
        },
        {
          id: "sullivan-island-4th",
          name: "Sullivan's Island Beach",
          type: "beach",
          lat: 32.7622,
          lng: -79.8428,
          description: "Just 15 minutes from your Mt. Pleasant Airbnb, Sullivan's Island has some of the cleanest, least crowded beaches near Charleston. A perfect morning stop before heading into the city.",
          highlights: [
            "Wide, clean Atlantic beach with a laid-back local vibe",
            "Edgar Allan Poe's former military station — he was posted here in 1827",
            "Sullivan's Island Lighthouse",
            "Poe's Tavern for lunch after the beach"
          ],
          food: [
            { name: "Poe's Tavern", type: "lunch", vibe: "Burger bar named after Edgar Allan Poe, beloved institution, great outdoor seating", priceRange: "$$" }
          ],
          tips: ["Free street parking near the beach", "Go in the morning — by afternoon the 4th crowds will be here too"],
          duration: "Morning option"
        }
      ],
      hotel: {
        name: "Airbnb — Mt. Pleasant",
        address: "525 Cooper Village Lane, Mt. Pleasant, SC",
        stars: null,
        priceRange: "Booked ✓",
        lat: 32.792,
        lng: -79.877,
        notes: "Night 2 of 2 — Check-out tomorrow (Jul 5) by 11:00 AM.",
        bookingUrl: null,
        alternates: []
      }
    },
    {
      id: 5,
      date: "2026-07-05",
      label: "Day 5",
      title: "Check Out → Wilmington (Optional Overnight) or Raleigh",
      driving: { from: "Mt. Pleasant, SC", to: "Wilmington, NC (or Raleigh direct)", miles: 170, hours: 2.5 },
      overnight: "Wilmington, NC (tentative) or Angier, NC",
      stops: [
        {
          id: "checkout-mt-pleasant",
          name: "Check Out Mt. Pleasant Airbnb",
          type: "transit",
          lat: 32.792,
          lng: -79.877,
          description: "Checkout by 11:00 AM. Pack up and hit the road north. From here you have two options: spend the night in Wilmington for a coastal bonus night, or drive straight to Raleigh (about 5 hours).",
          highlights: [],
          food: [],
          tips: [
            "OPTION A: Wilmington overnight — 2.5 hrs from Mt. Pleasant. Stay at Airbnb or hotel in Wilmington, then 2 hrs to Raleigh on Jul 6",
            "OPTION B: Drive straight to Raleigh — ~5 hrs total. Arrive evening Jul 5 and start family time a day early",
            "Wilmington is absolutely worth a night if you can swing it — great riverfront, relaxed vibe"
          ],
          duration: "Checkout 11:00 AM"
        },
        {
          id: "wilmington-stop",
          name: "Wilmington Historic District & Riverfront",
          type: "historic",
          lat: 34.237,
          lng: -77.9467,
          description: "If you're taking the Wilmington option — this is a gem of a stop. The riverfront has great restaurants and a beautiful 1.75-mile boardwalk along the Cape Fear River. A laid-back, low-key coastal city that most people skip.",
          highlights: [
            "Riverwalk — 1.75-mile boardwalk along the Cape Fear River",
            "Battleship North Carolina — massive WWII battleship docked on the river",
            "Cotton Exchange — historic 1800s building now housing shops and restaurants",
            "Chandler's Wharf — converted warehouse district with great cafes",
            "Wrightsville Beach — 15 minutes east, beautiful barrier island beach"
          ],
          food: [
            { name: "PinPoint Restaurant", type: "dinner", vibe: "Outstanding Southern coastal cuisine, local seafood, great riverside atmosphere", priceRange: "$$" },
            { name: "Elijah's Restaurant", type: "lunch", vibe: "Casual waterfront dining, great crab dip and fish tacos", priceRange: "$$" },
            { name: "Benny's Big Burgers", type: "lunch", vibe: "Local cult burger joint, cash only, legendary among locals", priceRange: "$" }
          ],
          tips: [
            "Park at the Water Street Parking Deck right on the riverfront",
            "Drive 15 min to Wrightsville Beach for an afternoon dip if you have time",
            "July 5 is a Sunday — the town will be relaxed after 4th of July weekend"
          ],
          duration: "Afternoon + optional overnight"
        }
      ],
      hotel: {
        name: "TBD — Wilmington or Raleigh",
        address: "Wilmington, NC (tentative)",
        stars: null,
        priceRange: "TBD",
        lat: 34.237,
        lng: -77.9467,
        notes: "If staying in Wilmington: look for downtown Airbnb near the riverfront, or Hotel Ballast (~$150/night). If driving straight to Raleigh, staying with family.",
        bookingUrl: null,
        alternates: ["Hotel Ballast Wilmington (~$150/night, great riverfront location)", "Graduate Wilmington (~$130/night)", "Skip Wilmington → arrive Raleigh evening Jul 5"]
      }
    },
    {
      id: 6,
      date: "2026-07-06",
      label: "Day 6",
      title: "Arrive Raleigh — Family Time Begins",
      driving: { from: "Wilmington, NC (or Mt. Pleasant direct)", to: "Angier, NC", miles: 130, hours: 2 },
      overnight: "Angier, NC",
      stops: [
        {
          id: "enterprise-return",
          name: "Enterprise Car Return — Raleigh",
          type: "transit",
          lat: 35.7503,
          lng: -78.6441,
          description: "Return the Nissan Rogue to the Enterprise location at 3600 S Wilmington St, Raleigh by noon on July 7. The Raleigh S. Wilmington St branch is open 8am–6pm. You will not need the car for the rest of the trip.",
          highlights: [
            "Enterprise Confirmation: #2119851132",
            "Drop-off: Jul 7, 2026 · 12:00 PM",
            "3600 S Wilmington St, Raleigh, NC 27603 · Ph: 919-771-1300",
            "Return with a full tank to avoid refueling charges"
          ],
          food: [],
          tips: [
            "Gas stations are right near the drop-off location on S Wilmington St",
            "The branch closes at 6pm — confirm hours if returning outside that window",
            "Get your receipt from the counter or via enterprise.com after 48 hours"
          ],
          duration: "Jul 7 by 12:00 PM"
        },
        {
          id: "raleigh-arrival",
          name: "Downtown Raleigh & Family",
          type: "family",
          lat: 35.7822,
          lng: -78.6285,
          description: "You have made it! The city has grown into one of the best food and culture cities in the Southeast. You will have several nights here with family — the new baby, your brother-in-law, and home cooking.",
          highlights: [
            "Glenwood South — Raleigh's premier restaurant and nightlife corridor",
            "NC Museum of Natural Sciences — world-class free museum",
            "Pullen Park — beautiful historic park with an antique carousel",
            "North Hills area for great local dining and grocery runs",
            "Moore Square and City Market area for craft beer and food halls",
            "Falls Lake State Recreation Area — 30 minutes out, beautiful reservoir"
          ],
          food: [
            { name: "Bida Manda", type: "dinner", vibe: "Outstanding Lao cuisine, James Beard-nominated, a Raleigh institution", priceRange: "$$" },
            { name: "Death & Taxes", type: "dinner", vibe: "Wood-fired Southern cooking from the team behind Husk. Outstanding.", priceRange: "$$$" },
            { name: "Second Empire", type: "dinner", vibe: "Special occasion fine dining in a Victorian mansion", priceRange: "$$$" }
          ],
          tips: ["Grocery run first — stock up if staying at family's place", "Ask your brother-in-law for his current restaurant favorites — the food scene moves fast in Raleigh"],
          duration: "Through Jul 11"
        }
      ],
      hotel: {
        name: "Staying with family",
        address: "Angier, NC",
        stars: null,
        priceRange: "N/A",
        lat: 35.7822,
        lng: -78.6285,
        notes: "Several nights with brother-in-law and the new baby. Enjoy every moment!",
        bookingUrl: null,
        alternates: ["Marriott Raleigh City Center (~$160/night if needed)", "Hyatt House Raleigh North Hills (~$140/night if needed)"]
      }
    },
    {
      id: 7,
      date: "2026-07-07",
      label: "Days 7–11",
      title: "Raleigh Family Time",
      driving: null,
      overnight: "Angier, NC",
      stops: [
        {
          id: "raleigh-family",
          name: "Quality Time in Raleigh",
          type: "family",
          lat: 35.7822,
          lng: -78.6285,
          description: "Five full days with your brother-in-law and the newest member of the family. Return the rental car by noon today (Enterprise, 3600 S Wilmington St). Take it slow, enjoy the moments, and let Raleigh surprise you.",
          highlights: [
            "🚗 Enterprise car return today by noon — 3600 S Wilmington St · Enterprise #2119851132",
            "NC Museum of Natural Sciences — massive, free, excellent for a low-key afternoon",
            "Pullen Park — one of the oldest amusement parks in the US, charming and historic",
            "Falls Lake State Recreation Area — 30 min out, beautiful reservoir for swimming and hiking",
            "Raleigh Beer Garden — largest draft beer selection in the world (400+ taps)",
            "Transfer Food Hall — great for a casual group dinner with lots of options",
            "State Farmers Market — Saturday morning, one of the best in the South"
          ],
          food: [],
          tips: ["The area code here is 919 — save it for local search if needed", "Trader Joe's and Whole Foods both in North Hills area for grocery runs"],
          duration: "July 7–11"
        }
      ],
      hotel: {
        name: "Staying with family",
        address: "Angier, NC",
        stars: null,
        priceRange: "N/A",
        lat: 35.7822,
        lng: -78.6285,
        notes: "",
        bookingUrl: null,
        alternates: []
      }
    },
    {
      id: 8,
      date: "2026-07-12",
      label: "Day 12",
      title: "Fly Home from Raleigh-Durham (RDU)",
      driving: { from: "Angier, NC", to: "Raleigh-Durham International Airport (RDU)", miles: 16, hours: 0.3 },
      overnight: null,
      stops: [
        {
          id: "rdu-departure",
          name: "Raleigh-Durham International Airport (RDU)",
          type: "transit",
          lat: 35.877,
          lng: -78.7875,
          description: "RDU is a pleasant, easy airport. Breeze Airways Flight 707 — allow 1.5 hours before your flight for security. The rental car was already returned on Jul 7, so it's a simple rideshare or family drop-off to the airport.",
          highlights: [
            "Breeze Airways Flight 707",
            "TSA PreCheck available at both terminals",
            "No rental car to return — already dropped off Jul 7"
          ],
          food: [
            { name: "Fly Pie", type: "breakfast", vibe: "Great breakfast sandwiches in the airport, pre-security in Terminal 2", priceRange: "$" }
          ],
          tips: [
            "July 12 is a Sunday — allow extra time for security lines",
            "Rideshare or have family drop you at the terminal",
            "RDU is never chaotic — 1.5 hours early is plenty"
          ],
          duration: "Departure day"
        }
      ],
      hotel: null
    }
  ],
  packingList: {
    categories: [
      {
        name: "Documents & Essentials",
        items: [
          "Passports / IDs",
          "Breeze Airways confirmation (Flight 707)",
          "Costco membership card (required for Enterprise pickup!)",
          "Enterprise confirmation #2119851132 / Costco #C494688072",
          "DoubleTree confirmation #97861201",
          "Mt. Pleasant Airbnb address & check-in details",
          "Travel insurance docs",
          "Credit cards + small cash"
        ]
      },
      {
        name: "Clothing (July heat + humidity)",
        items: ["Lightweight breathable shirts (6–8)", "Shorts (4–5 pairs)", "One pair of pants/jeans for nice dinners", "Swimsuits (2 each)", "One light cardigan or layer for AC restaurants", "Comfortable walking shoes", "Sandals or flip flops", "Dress shoes or nice sandals for nicer dinners", "Sun hat", "Sunglasses"]
      },
      {
        name: "Beach & Outdoor",
        items: ["Sunscreen SPF 50+ (bring extra — July sun is intense)", "Aloe vera gel", "Beach towels (2)", "Reusable water bottles", "Portable phone charger / power bank", "Bug spray (for Savannah's evening squares)"]
      },
      {
        name: "Tech & Entertainment",
        items: ["Phone chargers + car charger", "Earbuds / AirPods", "Downloaded Spotify playlists for the drive", "Google Maps offline maps downloaded for FL, GA, SC, NC", "Camera or extra phone storage", "Car aux cable or Bluetooth adapter"]
      },
      {
        name: "Snacks & Car Essentials",
        items: ["Road trip snacks (nuts, jerky, fruit)", "Reusable grocery bag", "Ziplock bags for beach items", "Small first aid kit", "Antacids (rich Southern food incoming)", "Hand sanitizer"]
      }
    ]
  },
  tripStats: {
    totalMiles: 820,
    totalDrivingHours: 13,
    totalCities: 6,
    totalNights: 11,
    longestDrive: { route: "St. Augustine to Mt. Pleasant (via Savannah)", miles: 290, hours: 4.5 },
    shortestDrive: { route: "Jacksonville to St. Augustine", miles: 48, hours: 1 }
  },
  weather: [
    { city: "St. Augustine, FL", avgHigh: 91, avgLow: 74, rainfall: 5.8, humidity: "High", icon: "sun" },
    { city: "Savannah, GA", avgHigh: 92, avgLow: 75, rainfall: 6.1, humidity: "Very High", icon: "cloud-sun" },
    { city: "Charleston, SC", avgHigh: 90, avgLow: 74, rainfall: 5.5, humidity: "High", icon: "sun" },
    { city: "Wilmington, NC", avgHigh: 89, avgLow: 72, rainfall: 5.2, humidity: "High", icon: "sun" },
    { city: "Angier, NC", avgHigh: 90, avgLow: 70, rainfall: 4.3, humidity: "Moderate", icon: "sun" }
  ]
};
