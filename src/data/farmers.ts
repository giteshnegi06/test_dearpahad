export type Farmer = {
  name: string;
  /** Village or region, shown under the name. */
  place?: string;
  /** Square photo in public/, such as "/images/farmers/name.jpg". Without one, a plain figure is shown. */
  photo?: string;
};

/** Background film of the farmers section, with a lighter, narrower version for phones. */
export const farmersFilm = {
  src: "/videos/farmers-v2.mp4",
  mobileSrc: "/videos/farmers-mobile.mp4",
  /** First frame of the film, shown until it plays. */
  cover: "/images/farmers/film-cover.webp",
};

// TODO: replace these placeholders with the real farmers.
export const farmers: Farmer[] = [
  { name: "Farmer name", place: "Village" },
  { name: "Farmer name", place: "Village" },
  { name: "Farmer name", place: "Village" },
  { name: "Farmer name", place: "Village" },
  { name: "Farmer name", place: "Village" },
  { name: "Farmer name", place: "Village" },
];
