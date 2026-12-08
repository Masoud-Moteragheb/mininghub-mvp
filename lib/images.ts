// lib/images.ts
// Cover images for projects, events and community posts.
// All pictures are freely licensed files on Wikimedia Commons, loaded from
// Commons itself, and every one is credited where it is shown and on /credits.

export type CoverImage = {
  src: string;
  alt: string;
  author: string;
  license: string;
  sourceUrl: string;
};

function commons(
  file: string,
  alt: string,
  author: string,
  license: string,
): CoverImage {
  const name = file.replace(/ /g, "_");
  return {
    src: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(name)}?width=1280`,
    alt,
    author,
    license,
    sourceUrl: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(name)}`,
  };
}

const IMG = {
  hambach: commons("Tagebau Hambach DE 2018.jpg", "The Hambach open-pit lignite mine in Germany", "Clemens Vasters", "CC BY 2.0"),
  mineWater: commons("Bochum - Werner Straße - Harpener Teiche - Grubenwasser 01 ies.jpg", "Mine water flowing into the Harpener Teiche ponds in Bochum", "Frank Vincentz", "CC BY-SA 3.0"),
  mineWater2: commons("Bochum - Werner Straße - Harpener Teiche - Grubenwasser 09 ies.jpg", "Mine water discharge at the Harpener Teiche in Bochum", "Frank Vincentz", "CC BY-SA 3.0"),
  wismut: commons("Schacht371.jpg", "Headframe of Wismut shaft 371 in Saxony", "Geomartin", "CC BY-SA 3.0"),
  ochre: commons("Sachsen, Trebendorf, Ortsteil Ruhlmühle NIK 6170.JPG", "Iron-ochre coloured stream at Ruhlmühle in Lusatia", "Nightflyer", "CC BY-SA 4.0"),
  insheim: commons("Geothermiebohrung Insheim am 23.7.2009.JPG", "Geothermal drilling rig at Insheim in the Upper Rhine valley", "Claus Ableiter", "CC BY 3.0"),
  landau: commons("Geothermiekraftwerk Landau-Pfalz - geo.hlipp.de - 145.jpg", "Geothermal power plant in Landau, Palatinate", "Horst Bauer (geo.hlipp.de)", "CC BY-SA 2.0"),
  clausthal: commons("Clausthal-Zellerfeld Bergwerksmuseum.jpg", "Upper Harz Mining Museum in Clausthal-Zellerfeld", "Axel Hindemith", "Public domain"),
  freiberg: commons("Bergwerk Reiche Zeche Freiberg 05.JPG", "Reiche Zeche research mine of TU Bergakademie Freiberg", "Dr. Bernd Gross", "CC BY-SA 3.0"),
  erzberg: commons("18-08-08-Erzberg RRK6017.jpg", "The Erzberg open-pit iron ore mine in Styria, Austria", "Ralf Roletschek", "GFDL 1.2"),
  kosice: commons("Kosice - St. Michael Chapel, Cathedral, Park.jpg", "St. Elisabeth Cathedral in Košice, Slovakia", "Ingo Mehling", "CC BY-SA 4.0"),
  aznalcollar: commons("Aznalcóllar mine 2.jpg", "The Aznalcóllar mine site in Andalusia, Spain", "kallerna", "CC BY-SA 4.0"),
  ajka: commons("Ajka accident 7b9017f332 b.jpg", "Aerial view of the Ajka red mud reservoir after the 2010 dam failure", "Hungarian Government (Ministry of Public Administration and Justice)", "Copyrighted free use"),
  kiruna: commons("Kiruna mina LKAB 2941.JPG", "LKAB iron ore mine in Kiruna, Sweden", "Amadalvarez", "CC BY-SA 4.0"),
} satisfies Record<string, CoverImage>;

const BY_ID: Record<string, CoverImage> = {
  "seed-proj-rhine-water-pipeline": IMG.hambach,
  "seed-proj-ruhr-mine-water": IMG.mineWater,
  "seed-proj-wismut-schlema": IMG.wismut,
  "seed-proj-lusatia-spree-ochre": IMG.ochre,
  "seed-proj-vulcan-lionheart": IMG.insheim,
  "seed-event-clausthal-blasting-2027": IMG.clausthal,
  "seed-event-geotherm-2027": IMG.landau,
  "seed-event-bht-freiberg-2027": IMG.freiberg,
  "seed-event-mining-safety-at-2027": IMG.erzberg,
  "seed-event-imwa-2027": IMG.kosice,
  "seed-thread-crma-strategic-projects": IMG.kiruna,
  "seed-thread-aznalcollar": IMG.aznalcollar,
  "seed-thread-ajka": IMG.ajka,
  "seed-thread-mine-water-rise": IMG.mineWater2,
};

// For content added later by users: pick a fitting picture from its words.
const BY_KEYWORD: [RegExp, CoverImage][] = [
  [/geotherm|lithium|brine/i, IMG.insheim],
  [/ochre|acid|drainage|amd|treatment/i, IMG.ochre],
  [/uranium|shaft|underground/i, IMG.wismut],
  [/mine water|groundwater|dewater|hydrogeolog|pump/i, IMG.mineWater],
  [/tailings|red mud|dam/i, IMG.ajka],
  [/iron|ore|metal/i, IMG.erzberg],
  [/lignite|coal|open.?pit|pit lake/i, IMG.hambach],
];

const FALLBACKS = [IMG.hambach, IMG.erzberg, IMG.mineWater, IMG.freiberg];

export function coverFor(item: { id: string; title?: string | null; tags?: string[] | null }): CoverImage {
  const known = BY_ID[item.id];
  if (known) return known;
  const text = `${item.title ?? ""} ${(item.tags ?? []).join(" ")}`;
  for (const [re, img] of BY_KEYWORD) if (re.test(text)) return img;
  let h = 0;
  for (const ch of item.id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return FALLBACKS[h % FALLBACKS.length];
}

export const ALL_IMAGES: CoverImage[] = Object.values(IMG);
export const HERO_IMAGE = IMG.hambach;
