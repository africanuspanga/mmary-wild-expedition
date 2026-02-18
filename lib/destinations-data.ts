export interface Destination {
  slug: string
  name: string
  tagline: string
  description: string
  highlights: string[]
  bestTime: string
  activities: string[]
  image: string
}

export const destinations: Destination[] = [
  {
    slug: "serengeti",
    name: "Serengeti National Park",
    tagline: "Home of the Great Migration",
    description:
      "Serengeti National Park is one of Africa's most famous wildlife destinations, home to the Great Migration and incredible wildlife viewing year-round. Spanning over 14,750 square kilometers of endless plains, the Serengeti offers unparalleled opportunities to witness the circle of life. Visitors can see lions, elephants, leopards, cheetahs, zebras, and thousands of wildebeest across vast golden savannah. The Great Migration, where over two million wildebeest and hundreds of thousands of zebras move across the plains, is one of nature's most spectacular events.",
    highlights: [
      "The Great Migration — over 2 million wildebeest",
      "Big Five game viewing year-round",
      "Predator-prey action on the open plains",
      "Hot air balloon safaris at sunrise",
      "Iconic African savannah landscapes",
      "Over 500 bird species",
    ],
    bestTime:
      "June to October for the Great Migration river crossings. December to March for calving season in the southern Serengeti. Game viewing is excellent year-round.",
    activities: [
      "Game drives",
      "Hot air balloon safaris",
      "Walking safaris",
      "Photography tours",
      "Bird watching",
      "Cultural visits to Maasai villages",
    ],
    image: "/SERENGETI 1.jpg",
  },
  {
    slug: "ngorongoro",
    name: "Ngorongoro Crater",
    tagline: "The Eighth Wonder of the World",
    description:
      "Ngorongoro Crater is one of Africa's most remarkable natural wonders — a vast volcanic caldera sheltering an incredible concentration of wildlife within its walls. Often called the 'Garden of Eden,' the crater floor spans 260 square kilometers and is home to approximately 25,000 large animals, including the Big Five. The steep crater walls create a natural enclosure, making this one of the best places in Africa for guaranteed wildlife sightings. The crater also supports Maasai communities who live in harmony with the wildlife on the crater rim.",
    highlights: [
      "World's largest unbroken volcanic caldera",
      "Guaranteed Big Five sightings",
      "Dense population of lions and hyenas",
      "Rare black rhinoceros",
      "Flamingos on Lake Magadi",
      "Maasai cultural heritage",
    ],
    bestTime:
      "Game viewing is excellent year-round. June to September is dry season with thinner vegetation making wildlife easier to spot. November to April offers lush green scenery.",
    activities: [
      "Crater floor game drives",
      "Rim walking and hiking",
      "Maasai village visits",
      "Bird watching",
      "Photography",
      "Archaeological site visits at Olduvai Gorge",
    ],
    image: "/NGORONGORO.jpg",
  },
  {
    slug: "tarangire",
    name: "Tarangire National Park",
    tagline: "Land of Giants — Elephants & Ancient Baobabs",
    description:
      "Tarangire National Park is famous for its massive elephant herds and iconic baobab trees that dot the landscape. During the dry season, the Tarangire River becomes a lifeline for wildlife, drawing large concentrations of elephants, buffalo, wildebeest, and zebras. The park covers 2,850 square kilometers of rolling savannah, seasonal marshes, and ancient baobab forests. It offers a quieter, more exclusive safari experience compared to the Serengeti, with fewer visitors and equally spectacular wildlife.",
    highlights: [
      "Largest elephant population in northern Tanzania",
      "Ancient baobab tree landscapes",
      "Over 550 bird species — a birder's paradise",
      "Tree-climbing pythons",
      "Seasonal migration of wildebeest and zebras",
      "Quiet, uncrowded safari experience",
    ],
    bestTime:
      "July to October when animals concentrate around the Tarangire River. The dry season offers the best wildlife viewing with large herds of elephants gathering at the river.",
    activities: [
      "Game drives",
      "Walking safaris",
      "Night game drives",
      "Bird watching",
      "Baobab forest exploration",
      "Cultural tours",
    ],
    image: "/beautiful-african-elephant.jpg",
  },
  {
    slug: "ruaha",
    name: "Ruaha National Park",
    tagline: "Tanzania's Hidden Wilderness Gem",
    description:
      "Ruaha National Park is Tanzania's largest national park and one of its best-kept secrets. Covering over 20,000 square kilometers of wild, untouched landscapes, Ruaha offers a raw and authentic safari experience far from the crowds. The park is known for its large lion and elephant populations, dramatic baobab-studded hills, and the Great Ruaha River which attracts spectacular wildlife gatherings during the dry season. For travelers seeking a genuine wilderness experience, Ruaha delivers like nowhere else.",
    highlights: [
      "Tanzania's largest national park",
      "One of Africa's largest lion populations",
      "Wild, untouched landscapes",
      "Dramatic Ruaha River crossings",
      "Large herds of elephants and buffalo",
      "Rare African wild dogs",
    ],
    bestTime:
      "June to November for best game viewing when animals gather along the Ruaha River. The dry season concentrates wildlife around water sources.",
    activities: [
      "Game drives",
      "Walking safaris",
      "Bird watching",
      "Fly camping",
      "Photography",
      "River-based game viewing",
    ],
    image: "/african-leopard-sitting-tree-looking-around-jungle.jpg",
  },
  {
    slug: "nyerere",
    name: "Nyerere National Park",
    tagline: "Africa's Largest Game Reserve",
    description:
      "Nyerere National Park (formerly Selous Game Reserve) is one of the largest protected areas in Africa, offering a wild, off-the-beaten-path safari experience. The park is renowned for its boat safaris along the Rufiji River, walking safaris, and incredible concentration of wildlife including the largest population of African wild dogs on the continent. With diverse ecosystems ranging from riverine forests to open grasslands and lakes, Nyerere provides a uniquely varied safari experience.",
    highlights: [
      "Largest population of African wild dogs",
      "Boat safaris on the Rufiji River",
      "Walking safari experiences",
      "Diverse ecosystems and landscapes",
      "Off-the-beaten-path exclusivity",
      "Large populations of elephants, hippos, and crocodiles",
    ],
    bestTime:
      "June to October for dry season game viewing. Boat safaris are best during this period when river levels make navigation ideal.",
    activities: [
      "Boat safaris on the Rufiji River",
      "Game drives",
      "Walking safaris",
      "Fly camping",
      "Fishing",
      "Bird watching",
    ],
    image: "/beautiful-shot-huge-rhinoceros-with-blurred-background.jpg",
  },
  {
    slug: "zanzibar",
    name: "Zanzibar Island",
    tagline: "Tropical Paradise in the Indian Ocean",
    description:
      "Zanzibar is a stunning tropical archipelago off the coast of Tanzania, famous for its pristine white sand beaches, crystal-clear turquoise waters, and rich cultural heritage. A perfect complement to any Tanzania safari, Zanzibar offers world-class snorkeling and diving, historic Stone Town (a UNESCO World Heritage Site), spice tours, and luxurious beach resorts. Whether you are looking for a romantic honeymoon destination, a relaxing beach holiday, or a cultural adventure, Zanzibar delivers a magical island experience.",
    highlights: [
      "World-class white sand beaches",
      "Crystal-clear turquoise waters",
      "Historic Stone Town — UNESCO World Heritage Site",
      "Famous spice tours",
      "Incredible snorkeling and diving",
      "Romantic sunset dhow cruises",
    ],
    bestTime:
      "June to October for dry, sunny weather. December to February is also excellent. The island is beautiful year-round with water temperatures perfect for swimming.",
    activities: [
      "Beach relaxation",
      "Snorkeling and diving",
      "Stone Town cultural tour",
      "Spice plantation tours",
      "Dhow sunset cruises",
      "Swimming with dolphins",
    ],
    image: "/istockphoto-1306316004-612x612.jpg",
  },
  {
    slug: "kilimanjaro",
    name: "Mount Kilimanjaro",
    tagline: "The Roof of Africa",
    description:
      "Mount Kilimanjaro is Africa's highest peak at 5,895 meters, and one of the most iconic mountains in the world. Rising majestically above the Tanzanian plains, Kilimanjaro is a bucket-list destination for adventurers worldwide. The mountain features multiple climbing routes ranging from 5 to 9 days, each offering unique landscapes from tropical rainforest to alpine desert to the famous snow-capped summit. Reaching Uhuru Peak at sunrise is a life-changing experience that rewards climbers with breathtaking views across the African continent.",
    highlights: [
      "Africa's highest peak — 5,895m",
      "No technical climbing required",
      "Five distinct climate zones",
      "Multiple route options",
      "Sunrise at Uhuru Peak",
      "Snow-capped equatorial summit",
    ],
    bestTime:
      "January to March and June to October offer the best climbing conditions. The dry seasons provide clearer skies and better summit views.",
    activities: [
      "Summit trekking (multiple routes)",
      "Acclimatization hikes",
      "Nature walks through rainforest zone",
      "Photography",
      "Cultural village visits",
      "Post-climb celebration",
    ],
    image: "/KILI 1.jpg",
  },
]

export function getDestination(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug)
}
