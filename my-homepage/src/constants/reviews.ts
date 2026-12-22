import type { GoogleRating, Review } from "@/types";

export const FEATURED_REVIEW: Review = {
  quote:
    "Harry tailored my wedding suit and it fit like a glove. The attention to detail on the lapels and the fit through the shoulders was exactly what I wanted. Worth every penny.",
  author: "Marcus W.",
  initials: "MW",
  meta: "5 months ago · Google review",
  rating: 5,
};

export const GOOGLE_RATING: GoogleRating = {
  score: "5.0",
  rating: 5,
  basedOn: "Based on 5+ Google reviews",
  // Replace with the shop's Google reviews link
  url: "/#reviews",
};
