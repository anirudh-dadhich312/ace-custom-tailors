// Each suit carries a `color` (matches a BrowseByColour swatch name) and a
// `weddingType` (Formal / Destination / Traditional / Informal) so the wedding
// page can filter by both, per the client brief.
export const allSuits = [
  {
    id: 1,
    slug: "classic-navy-suit",
    title: "Classic Navy Suit",
    category: "classic",
    color: "Navy",
    weddingType: "Formal",
    price: "799",
    image: "/images/wedding/classic/navy.png",
  },
  {
    id: 2,
    slug: "classic-black-suit",
    title: "Classic Black Suit",
    category: "tuxedo",
    color: "Black",
    weddingType: "Formal",
    price: "799",
    image: "/images/wedding/classic/black.png",
  },
  {
    id: 3,
    slug: "classic-charcoal-suit",
    title: "Classic Charcoal Suit",
    category: "three-piece",
    color: "Grey",
    weddingType: "Traditional",
    price: "799",
    image: "/images/wedding/classic/charcoal.png",
  },
  {
    id: 4,
    slug: "classic-light-grey-suit",
    title: "Classic Light Grey Suit",
    category: "double-breasted",
    color: "Grey",
    weddingType: "Informal",
    price: "799",
    image: "/images/wedding/classic/light-grey.png",
  },
  {
    id: 5,
    slug: "classic-brown-suit",
    title: "Classic Brown Suit",
    category: "slim-fit",
    color: "Brown",
    weddingType: "Destination",
    price: "799",
    image: "/images/wedding/classic/brown.png",
  },
  {
    id: 6,
    slug: "classic-beige-suit",
    title: "Classic Beige Suit",
    category: "linen",
    color: "Beige",
    weddingType: "Destination",
    price: "799",
    image: "/images/wedding/classic/beige.png",
  },
  {
    id: 7,
    slug: "classic-midnight-blue-suit",
    title: "Classic Midnight Blue Suit",
    category: "classic",
    color: "Royal Blue",
    weddingType: "Traditional",
    price: "799",
    image: "/images/wedding/classic/midnight-blue.png",
  },
  {
    id: 8,
    slug: "classic-olive-green-suit",
    title: "Classic Olive Green Suit",
    category: "tuxedo",
    color: "Olive",
    weddingType: "Destination",
    price: "799",
    image: "/images/wedding/classic/olive.png",
  },
  {
    id: 9,
    slug: "classic-steel-grey-suit",
    title: "Classic Steel Grey Suit",
    category: "three-piece",
    color: "Grey",
    weddingType: "Formal",
    price: "799",
    image: "/images/wedding/classic/steel-grey.png",
  },
  {
    id: 10,
    slug: "classic-wine-suit",
    title: "Classic Wine Suit",
    category: "double-breasted",
    color: "Burgundy",
    weddingType: "Informal",
    price: "799",
    image: "/images/wedding/classic/wine.png",
  },
];

// Wedding-type filter options (per the proposal: Formal / Destination /
// Informal / Traditional). "all" shows everything.
export const weddingTypes = [
  { id: "all", label: "All Weddings" },
  { id: "Formal", label: "Formal" },
  { id: "Destination", label: "Destination" },
  { id: "Traditional", label: "Traditional" },
  { id: "Informal", label: "Informal" },
];




// Colours actually represented in the wedding suits above — so no swatch is a
// dead filter that returns zero results.
export const suitColors = [
  { id: 1, name: "Black", color: "#050507" },
  { id: 2, name: "Navy", color: "#1A237E" },
  { id: 3, name: "Royal Blue", color: "#17148D" },
  { id: 4, name: "Grey", color: "#9798A3" },
  { id: 5, name: "Brown", color: "#764634" },
  { id: 6, name: "Burgundy", color: "#5C2A34" },
  { id: 7, name: "Beige", color: "#F0D9B0" },
  { id: 8, name: "Olive", color: "#5C7530" },
];