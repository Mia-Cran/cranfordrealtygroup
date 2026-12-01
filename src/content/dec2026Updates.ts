import type { Listing } from "@/content/listings";

/** Dec 1, 2026: 330 Carillon Lane has been rented. It moves to the "Recently rented" section. */
export function applyCarillonRented(current: Listing[]): Listing[] {
  return current.map((listing) =>
    listing.slug === "330-carillon-ln-macon"
      ? {
          ...listing,
          status: "rented" as const,
          applyUrl: undefined,
          alert: undefined,
          alertEs: undefined,
          summary:
            "Rented! 4 bedroom, 3.5 bath home in the Providence (Carillon) neighborhood of North Macon. Looking for a rental, or want us to manage yours? Call Maria.",
          summaryEs:
            "¡Rentada! Casa de 4 recámaras y 3.5 baños en el vecindario Providence (Carillon) en el norte de Macon. ¿Busca casa para rentar, o quiere que administremos su propiedad? Llame a Maria.",
        }
      : listing,
  );
}

/**
 * Dec 1, 2026: the Ingleside duplex is under contract. The two rental cards (2107, 2109)
 * come off the Rentals page, and the for-sale card shows an "Under Contract" banner.
 */
export function applyInglesideUnderContract(current: Listing[]): Listing[] {
  const rentals = new Set(["2107-ingleside-ave-macon", "2109-ingleside-ave-macon"]);
  return current
    .filter((listing) => !rentals.has(listing.slug))
    .map((listing) =>
      listing.slug === "2103-ingleside-ave-macon"
        ? {
            ...listing,
            alert: "Under Contract",
            alertEs: "Bajo contrato",
            summary:
              "Under contract: duplex in Macon's Vineville area with two units, a 4 bedroom, 2 bath and a 1 bedroom, 1 bath. Thinking of selling your property? Call us.",
            summaryEs:
              "Bajo contrato: dúplex en el área de Vineville en Macon con dos unidades, una de 4 recámaras y 2 baños, y otra de 1 recámara y 1 baño. ¿Piensa vender su propiedad? Llámenos.",
          }
        : listing,
    );
}
