export interface Safari {
  slug: string
  title: string
  duration: string
  description: string
  highlights: string[]
  inclusions: string[]
  exclusions: string[]
  itinerary: { day: number; title: string; description: string }[]
  price: string
  image: string
}

export const safaris: Safari[] = [
  {
    slug: "3-day-serengeti-ngorongoro",
    title: "3-Day Serengeti & Ngorongoro Safari",
    duration: "3 Days / 2 Nights",
    description:
      "A classic short safari exploring two of Tanzania's most iconic wildlife destinations. Experience the endless plains of the Serengeti and descend into the Ngorongoro Crater for unforgettable Big Five encounters.",
    highlights: [
      "Full-day Serengeti game drive",
      "Ngorongoro Crater descent",
      "Big Five wildlife viewing",
      "Professional safari guide",
      "Comfortable lodge accommodation",
    ],
    inclusions: [
      "Professional English-speaking safari guide",
      "4x4 safari vehicle with pop-up roof",
      "All park entry fees",
      "Lodge accommodation with full board",
      "Drinking water during game drives",
      "Airport/hotel pickup and drop-off",
    ],
    exclusions: [
      "International flights",
      "Travel insurance",
      "Personal items and tips",
      "Alcoholic beverages",
      "Optional activities",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arusha to Serengeti National Park",
        description:
          "Early morning departure from Arusha. Drive through the Ngorongoro highlands with stunning views. Enter Serengeti for an afternoon game drive across the endless plains. Overnight at safari lodge.",
      },
      {
        day: 2,
        title: "Full Day Serengeti Safari",
        description:
          "Full day exploring the Serengeti with morning and afternoon game drives. Search for lions, leopards, elephants, and witness the incredible wildlife of the savannah. Overnight at safari lodge.",
      },
      {
        day: 3,
        title: "Ngorongoro Crater & Return",
        description:
          "Early morning drive to Ngorongoro Crater. Descend into the caldera for a half-day game drive among the Big Five. Afternoon drive back to Arusha.",
      },
    ],
    price: "From $850 per person",
    image: "/SERENGETI 2.jpg",
  },
  {
    slug: "5-day-northern-circuit",
    title: "5-Day Northern Circuit Safari",
    duration: "5 Days / 4 Nights",
    description:
      "The ultimate northern Tanzania safari covering Tarangire, Serengeti, and Ngorongoro. See massive elephant herds, the Great Migration, and the world-famous crater all in one incredible trip.",
    highlights: [
      "Three iconic national parks",
      "Tarangire elephant herds and baobabs",
      "Serengeti Great Migration (seasonal)",
      "Ngorongoro Crater Big Five",
      "Diverse landscapes and ecosystems",
    ],
    inclusions: [
      "Professional English-speaking safari guide",
      "4x4 safari vehicle with pop-up roof",
      "All park entry fees",
      "Lodge or tented camp accommodation",
      "Full board meals",
      "Drinking water",
      "Airport/hotel transfers",
    ],
    exclusions: [
      "International flights",
      "Travel insurance",
      "Tips and gratuities",
      "Alcoholic beverages",
      "Optional balloon safari",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arusha to Tarangire National Park",
        description:
          "Drive to Tarangire for a full day among giant baobab trees and massive elephant herds. Enjoy game drives along the Tarangire River. Overnight at lodge.",
      },
      {
        day: 2,
        title: "Tarangire to Serengeti",
        description:
          "Morning drive through the Ngorongoro highlands to the Serengeti. Afternoon game drive on the endless plains searching for predators and prey. Overnight at safari camp.",
      },
      {
        day: 3,
        title: "Full Day Serengeti",
        description:
          "Full day exploring different areas of the Serengeti. Morning and afternoon game drives with picnic lunch in the bush. Look for lion prides, cheetahs, and the Great Migration herds.",
      },
      {
        day: 4,
        title: "Serengeti to Ngorongoro",
        description:
          "Morning game drive in the Serengeti before driving to Ngorongoro Conservation Area. Afternoon at leisure on the crater rim with stunning views. Overnight at crater rim lodge.",
      },
      {
        day: 5,
        title: "Ngorongoro Crater & Return to Arusha",
        description:
          "Early morning descent into the Ngorongoro Crater. Half-day game drive in this natural amphitheater. Afternoon drive back to Arusha.",
      },
    ],
    price: "From $1,650 per person",
    image: "/Tanzania-safari-tours-1024x682.jpg",
  },
  {
    slug: "7-day-grand-tanzania",
    title: "7-Day Grand Tanzania Safari",
    duration: "7 Days / 6 Nights",
    description:
      "Our most comprehensive Tanzania safari experience. Explore Tarangire, Serengeti, Ngorongoro, and Lake Manyara with ample time to witness the full diversity of Tanzania's wildlife and landscapes.",
    highlights: [
      "Four major wildlife areas",
      "Extended Serengeti game drives",
      "Ngorongoro Crater descent",
      "Lake Manyara tree-climbing lions",
      "Tarangire elephant encounters",
      "Premium lodge accommodation",
    ],
    inclusions: [
      "Professional English-speaking safari guide",
      "4x4 safari vehicle with pop-up roof",
      "All park and conservation fees",
      "Premium lodge accommodation",
      "Full board meals throughout",
      "Drinking water and soft drinks",
      "Airport/hotel transfers",
      "Flying Doctor emergency evacuation insurance",
    ],
    exclusions: [
      "International flights",
      "Travel insurance",
      "Tips and gratuities",
      "Alcoholic beverages",
      "Optional activities (balloon safari, etc.)",
      "Visa fees",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Arusha",
        description:
          "Arrive in Arusha. Meet your safari guide for a briefing about your adventure. Relax at your hotel and prepare for the days ahead. Overnight in Arusha.",
      },
      {
        day: 2,
        title: "Arusha to Tarangire",
        description:
          "Drive to Tarangire National Park for full-day game drives among baobab forests and elephant herds along the Tarangire River. Overnight at Tarangire lodge.",
      },
      {
        day: 3,
        title: "Tarangire to Serengeti",
        description:
          "Morning drive through the Great Rift Valley and Ngorongoro highlands to the Serengeti. Afternoon game drive on arrival. Overnight at Serengeti lodge.",
      },
      {
        day: 4,
        title: "Full Day Serengeti",
        description:
          "Full day exploring the Serengeti with game drives in the central and southern regions. Watch for the Great Migration herds, lion prides, and cheetah hunts.",
      },
      {
        day: 5,
        title: "Serengeti Morning & Transfer to Ngorongoro",
        description:
          "Early morning game drive in the Serengeti. After lunch, drive to the Ngorongoro Conservation Area. Enjoy sunset views from the crater rim. Overnight at rim lodge.",
      },
      {
        day: 6,
        title: "Ngorongoro Crater",
        description:
          "Descend into the Ngorongoro Crater for a full-day game drive. Encounter the Big Five, flamingos at Lake Magadi, and hippo pools. Overnight at rim lodge.",
      },
      {
        day: 7,
        title: "Lake Manyara & Return",
        description:
          "Morning visit to Lake Manyara National Park, famous for tree-climbing lions and flocks of flamingos. Afternoon drive back to Arusha. End of safari.",
      },
    ],
    price: "From $2,800 per person",
    image: "/Big-Five-safaris-Tanzania.webp",
  },
  {
    slug: "4-day-ruaha-safari",
    title: "4-Day Ruaha Wilderness Safari",
    duration: "4 Days / 3 Nights",
    description:
      "Explore Tanzania's largest and wildest national park. Ruaha offers an exclusive, off-the-beaten-path safari experience with incredible predator sightings and untouched wilderness far from the tourist crowds.",
    highlights: [
      "Tanzania's largest national park",
      "Exclusive wilderness experience",
      "Large lion and wild dog populations",
      "Great Ruaha River wildlife gatherings",
      "Walking safari options",
      "Far from tourist crowds",
    ],
    inclusions: [
      "Professional safari guide",
      "4x4 safari vehicle",
      "All park entry fees",
      "Lodge accommodation with full board",
      "Domestic flights (Arusha-Ruaha-Arusha)",
      "Drinking water",
      "Airport transfers",
    ],
    exclusions: [
      "International flights",
      "Travel insurance",
      "Tips and personal expenses",
      "Alcoholic beverages",
    ],
    itinerary: [
      {
        day: 1,
        title: "Fly to Ruaha National Park",
        description:
          "Morning flight from Arusha to Ruaha. Arrive and begin your first game drive along the Great Ruaha River. Overnight at wilderness lodge.",
      },
      {
        day: 2,
        title: "Full Day Ruaha Safari",
        description:
          "Full day exploring Ruaha's diverse landscapes. Morning and afternoon game drives through baobab-studded hills, river valleys, and open plains. Look for lions, leopards, wild dogs, and elephants.",
      },
      {
        day: 3,
        title: "Ruaha Walking Safari & Game Drive",
        description:
          "Morning walking safari with an armed ranger for an intimate bush experience. Afternoon game drive focusing on predator activity along the river. Overnight at lodge.",
      },
      {
        day: 4,
        title: "Final Game Drive & Return",
        description:
          "Early morning game drive. After brunch, transfer to the airstrip for your flight back to Arusha.",
      },
    ],
    price: "From $2,200 per person",
    image: "/african-leopard-sitting-tree-looking-around-jungle.jpg",
  },
  {
    slug: "6-day-safari-zanzibar",
    title: "6-Day Safari & Zanzibar Combo",
    duration: "6 Days / 5 Nights",
    description:
      "The perfect combination of thrilling wildlife safari and tropical beach paradise. Experience the best of Tanzania's national parks followed by relaxation on Zanzibar's stunning white sand beaches.",
    highlights: [
      "Serengeti and Ngorongoro safari",
      "Zanzibar beach relaxation",
      "Big Five encounters",
      "White sand beaches and turquoise waters",
      "Stone Town cultural experience",
      "Best of both worlds",
    ],
    inclusions: [
      "Professional safari guide",
      "4x4 safari vehicle with pop-up roof",
      "All park entry fees",
      "Lodge and beach resort accommodation",
      "Full board on safari, half board on Zanzibar",
      "Domestic flight to Zanzibar",
      "Stone Town tour",
      "Airport transfers throughout",
    ],
    exclusions: [
      "International flights",
      "Travel insurance",
      "Tips and gratuities",
      "Water sports and optional activities",
      "Alcoholic beverages",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arusha to Serengeti",
        description:
          "Drive from Arusha to Serengeti National Park with game viewing en route through the Ngorongoro highlands. Afternoon game drive. Overnight at Serengeti lodge.",
      },
      {
        day: 2,
        title: "Full Day Serengeti",
        description:
          "Full day exploring the Serengeti plains with morning and afternoon game drives. Witness incredible wildlife encounters. Overnight at lodge.",
      },
      {
        day: 3,
        title: "Ngorongoro Crater & Fly to Zanzibar",
        description:
          "Early morning Ngorongoro Crater game drive. Afternoon transfer to Arusha airport for your flight to Zanzibar. Evening at your beach resort.",
      },
      {
        day: 4,
        title: "Zanzibar Beach Day",
        description:
          "Full day enjoying Zanzibar's beautiful beaches. Swim in turquoise waters, snorkel over coral reefs, or simply relax on white sand. Overnight at beach resort.",
      },
      {
        day: 5,
        title: "Stone Town & Spice Tour",
        description:
          "Morning visit to historic Stone Town, exploring narrow streets, markets, and cultural landmarks. Afternoon spice plantation tour. Overnight at beach resort.",
      },
      {
        day: 6,
        title: "Zanzibar Departure",
        description:
          "Enjoy a final morning on the beach before transfer to Zanzibar airport for your departure. End of trip.",
      },
    ],
    price: "From $2,400 per person",
    image: "/istockphoto-1306316004-612x612.jpg",
  },
]

export function getSafari(slug: string): Safari | undefined {
  return safaris.find((s) => s.slug === slug)
}
