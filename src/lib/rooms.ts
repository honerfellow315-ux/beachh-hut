import oceanSuite from "@/assets/room-ocean-suite.jpg";
import beachVilla from "@/assets/room-beach-villa.jpg";
import overwater from "@/assets/room-overwater.jpg";
import penthouse from "@/assets/room-penthouse.jpg";

export interface Room {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  price: number;
  size: string;
  guests: number;
  beds: string;
  view: string;
  amenities: string[];
}

export const rooms: Room[] = [
  {
    slug: "ocean-suite",
    name: "Ocean View Suite",
    tagline: "Sunlit serenity with panoramic horizons",
    description:
      "Floor-to-ceiling windows frame an ever-changing seascape. Hand-finished teak, linen drapery, and a private terrace make this our most beloved retreat for romantic escapes.",
    image: oceanSuite,
    price: 420,
    size: "65 m²",
    guests: 2,
    beds: "1 King Bed",
    view: "Ocean Front",
    amenities: ["Private Terrace", "Rainfall Shower", "Espresso Bar", "Smart Lighting"],
  },
  {
    slug: "beach-villa",
    name: "Private Beach Villa",
    tagline: "Your own stretch of shoreline",
    description:
      "A standalone sanctuary steps from the sand, featuring a glass-edge plunge pool, outdoor lounge, and butler service. Designed for those who measure luxury in quiet moments.",
    image: beachVilla,
    price: 780,
    size: "120 m²",
    guests: 3,
    beds: "1 King + Daybed",
    view: "Beachfront",
    amenities: ["Plunge Pool", "Outdoor Shower", "Butler Service", "Sunset Deck"],
  },
  {
    slug: "overwater-bungalow",
    name: "Overwater Bungalow",
    tagline: "Suspended above turquoise stillness",
    description:
      "Wake to gentle waves beneath your bed. Glass floor panels, a private dock, and direct lagoon access bring the sea closer than ever — a signature Beach Hut experience.",
    image: overwater,
    price: 950,
    size: "90 m²",
    guests: 2,
    beds: "1 King Bed",
    view: "Lagoon",
    amenities: ["Glass Floor", "Private Dock", "Snorkel Kit", "Sun Deck"],
  },
  {
    slug: "penthouse",
    name: "Skyline Penthouse",
    tagline: "Two bedrooms, one breathtaking view",
    description:
      "Our crown jewel — a sprawling top-floor residence with a wraparound terrace, infinity hot tub, and curated mini-bar. Ideal for families and small celebrations by the sea.",
    image: penthouse,
    price: 1280,
    size: "210 m²",
    guests: 5,
    beds: "2 Kings + Sofa Bed",
    view: "360° Ocean",
    amenities: ["Wraparound Terrace", "Infinity Hot Tub", "Private Chef", "Dining for 8"],
  },
];
