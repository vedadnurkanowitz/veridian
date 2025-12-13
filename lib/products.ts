export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  tag?: string;
  tagline?: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Pure Moringa Oil",
    price: 32.0,
    image: "/assets/moringa-pure-oil.png",
    tag: "Best Seller",
    tagline: "Deeply Nourishing Elixir",
  },
  {
    id: 2,
    name: "Moringa Facial Mist",
    price: 24.0,
    image: "/assets/moringa-facial-mist.png",
    tag: "New",
    tagline: "Hydrating & Refreshing",
  },
  {
    id: 3,
    name: "Body Butter",
    price: 45.0,
    image: "/assets/moringa-body-butter.png",
    tagline: "Rich & Creamy Moisture",
  },
  {
    id: 4,
    name: "Exfoliating Scrub",
    price: 28.0,
    image: "/assets/exfoliating-scrub.png",
    tagline: "Gentle Exfoliation",
  },
  {
    id: 5,
    name: "Hair Serum",
    price: 38.0,
    image: "/assets/moringa-hair-serum.png",
    tagline: "Strength & Shine",
  },
  {
    id: 6,
    name: "Lip Balm",
    price: 12.0,
    image: "/assets/moringa-lip-balm.png",
    tagline: "Daily Protection",
  },
  {
    id: 7,
    name: "Moringa Powder",
    tagline: "Pure Vitamin Boost",
    price: 28.0,
    image: "/assets/moringa-powder.png",
  },
  {
    id: 8,
    name: "Moringa Capsules",
    tagline: "Daily Essentials",
    price: 24.0,
    image: "/assets/moringa-capsules.png",
  },
];
