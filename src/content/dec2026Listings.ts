import type { Listing } from "@/content/listings";

const photos = (dir: string, count: number) =>
  Array.from({ length: count }, (_, i) => `/listings/${dir}/${String(i + 1).padStart(2, "0")}.jpg`);

export const WILLIAMSON_LISTING: Listing = {
  slug: "1464-williamson-rd-macon",
  status: "active",
  type: "house",
  address: "1464 Williamson Rd",
  city: "Macon",
  state: "GA",
  zip: "31206",
  price: 120000,
  image: "/listings/williamson/01.jpg",
  photos: photos("williamson", 19),
  agents: ["Bertha Cranford", "Mayra Dominy", "Maria Cranford"],
  summary:
    "Newly updated brick ranch in Macon with new gray flooring throughout, an updated kitchen with stainless appliances, a brick fireplace, and renovated bathrooms. Large yard with a carport. Call Bertha, Mayra, or Maria to see it.",
  summaryEs:
    "Casa de ladrillo de una planta recién renovada en Macon, con pisos nuevos en toda la casa, cocina actualizada con electrodomésticos de acero inoxidable, chimenea de ladrillo y baños renovados. Patio grande con cochera. Llame a Bertha, Mayra o Maria para verla. Hablamos español.",
};

export const WORSHAM_LISTING: Listing = {
  slug: "4092-worsham-ave-macon",
  status: "active",
  type: "house",
  address: "4092 Worsham Ave",
  city: "Macon",
  state: "GA",
  zip: "31206",
  price: 115000,
  image: "/listings/worsham/01.jpg",
  photos: photos("worsham", 31),
  agents: ["Bertha Cranford", "Mayra Dominy", "Maria Cranford"],
  summary:
    "Freshly renovated home in Macon with a covered front porch, new flooring, a bright kitchen with white cabinets, updated bathrooms, a rear deck, and a large back yard. Call Bertha, Mayra, or Maria to see it.",
  summaryEs:
    "Casa recién renovada en Macon con porche cubierto al frente, pisos nuevos, cocina luminosa con gabinetes blancos, baños actualizados, terraza trasera y un patio grande. Llame a Bertha, Mayra o Maria para verla. Hablamos español.",
};

/** Dec 14, 2026: adds 1464 Williamson Rd ($120,000) and 4092 Worsham Ave ($115,000) at the top (once). */
export function applyDec2026NewListings(current: Listing[]): Listing[] {
  const have = new Set(current.map((listing) => listing.slug));
  const add = [WILLIAMSON_LISTING, WORSHAM_LISTING].filter((listing) => !have.has(listing.slug));
  return [...add, ...current];
}
