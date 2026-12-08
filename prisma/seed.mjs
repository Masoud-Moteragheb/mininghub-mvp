// prisma/seed.mjs
// Real, sourced content for MiningHub (projects, events, community posts).
// Idempotent: every record has a fixed id and is upserted, so re-running is safe.
// Run with: npx prisma db seed   (uses DATABASE_URL from your environment)
// Facts checked 2026-12-08; event dates come from the organisers' own pages.

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const EDITORIAL_USER = {
  id: "seed-user-editorial",
  email: "editorial@mininghub.example",
  name: "MiningHub Editorial",
};

const projects = [
  {
    id: "seed-proj-rhine-water-pipeline",
    title: "Rhine Water Transport Pipeline – filling the Hambach and Garzweiler lignite pits (Germany)",
    summary:
      "RWE is building a ~45 km underground steel pipeline (2.20 m and 1.40 m diameter, ~10,000 pipe sections) from an intake on the Rhine near Dormagen to the Rhenish lignite district. " +
      "A distribution structure at Grevenbroich-Allrath splits the flow towards the Hambach and Garzweiler open pits; water enters the future Hambach lake at Elsdorf. " +
      "Approval was granted by Bezirksregierung Arnsberg in January 2026, construction started in March 2026 and takes about five years. Filling of Hambach is planned from 2030 and Garzweiler from 2036. " +
      "Source: https://www.rwe.com/presse/rwe-power/2026-03-17-spatenstich-fuer-die-rheinwassertransportleitung/",
    tags: ["Pit lakes", "Mine closure", "Pipelines", "Lignite", "Germany"],
  },
  {
    id: "seed-proj-ruhr-mine-water",
    title: "Ruhr hard-coal mine water concept – controlled mine water rise after 2018 (Germany)",
    summary:
      "After hard-coal mining in the Ruhr ended in 2018, RAG must pump mine water forever (an 'eternity task'). Its concept concentrates pumping at a few central sites, connected underground, " +
      "and lets mine water rise in a controlled way from more than 1,000 m to about 600 m depth, with safety margins below drinking-water aquifers and sensors that allow pumps to be restarted. " +
      "About 80 million m³ of mine water was being lifted from depths of up to 1.5 km; the RAG-Stiftung finances the eternity tasks (estimated ~€220 million per year). " +
      "Source: https://www.spektrum.de/news/nach-dem-steinkohleaus-kommt-das-wasser/1613698",
    tags: ["Mine water", "Hydrogeology", "Post-mining", "Coal", "Germany"],
  },
  {
    id: "seed-proj-wismut-schlema",
    title: "Wismut Schlema-Alberoda – treating flooded uranium mine water (Saxony, Germany)",
    summary:
      "Wismut GmbH remediates the legacy uranium mines of East Germany. At Schlema-Alberoda the flooded underground mine discharges water that is treated for uranium, radium, arsenic, iron and manganese before release. " +
      "The plant has a design capacity of 1,150 m³/h; its two nearly identical lines started in 1998 and 2000. Treatment residues are immobilised and placed in an engineered cell at waste rock dump 371. " +
      "Source: https://wismut.de/en/aue_water-treatment.php",
    tags: ["Water treatment", "Uranium", "Remediation", "Mine flooding", "Germany"],
  },
  {
    id: "seed-proj-lusatia-spree-ochre",
    title: "'Brown Spree' – fighting iron ochre from former lignite mines in Lusatia (Germany)",
    summary:
      "Groundwater lowering for lignite mining exposed pyrite and marcasite in Lusatian soils; as groundwater rebounds, iron hydroxide and sulphate reach the Spree and turn it brown. " +
      "LMBV and the mining authorities of Brandenburg and Saxony run a programme of modular water treatment plants (e.g. Ruhlmühle), a conditioning plant at the inflow to the Spremberg reservoir, " +
      "horizontal drains and well galleries, and a planned cutoff wall at the Lohsa II basin, backed by mine-hydrological monitoring. " +
      "Source: https://lmbv.de/bergbaufolgen/verockerung-versalzung/loesungen-fuer-die-spree",
    tags: ["Acid mine drainage", "Water treatment", "Lignite", "Post-mining", "Germany"],
  },
  {
    id: "seed-proj-vulcan-lionheart",
    title: "Vulcan Lionheart – geothermal lithium from Upper Rhine brines (Germany)",
    summary:
      "Vulcan Energy's Lionheart project in the Upper Rhine Valley extracts lithium from hot geothermal brines with its VULSORB sorption process and uses the brine's heat for processing. " +
      "It targets 24,000 t/y of lithium hydroxide monohydrate (enough for ~500,000 EV batteries) plus ~275 GWh of renewable power and ~560 GWh of heat per year, over an estimated 30-year life. " +
      "A €2.2 billion financing package reached financial close in May 2026. " +
      "Source: https://www.miningweekly.com/article/vulcan-reaches-financial-close-on-39bn-lionheart-lithium-hydroxide-monohydrate-plant-2026-05-28",
    tags: ["Lithium", "Geothermal", "Brine", "Critical raw materials", "Germany"],
  },
];

const organizations = [
  { id: "seed-org-tu-clausthal", name: "TU Clausthal", country: "Germany", website: "https://www.tu-clausthal.de" },
  { id: "seed-org-messe-offenburg", name: "Messe Offenburg", country: "Germany", website: "https://www.geotherm-offenburg.de" },
  { id: "seed-org-tu-freiberg", name: "TU Bergakademie Freiberg", country: "Germany", website: "https://tu-freiberg.de" },
  { id: "seed-org-bmf-at", name: "Austrian Federal Ministry of Finance – Mining Section", country: "Austria", website: "https://www.bmf.gv.at" },
  { id: "seed-org-imwa", name: "International Mine Water Association (IMWA)", country: "International", website: "https://imwa.info" },
];

// Dates are stored at 00:00 UTC on the local start/end day.
const events = [
  {
    id: "seed-event-clausthal-blasting-2027",
    title: "25th Colloquium on Drilling and Blasting Technology (Kolloquium Bohr- und Sprengtechnik) 2027",
    description: "German-language colloquium on drilling and blasting in mining, quarrying and tunnelling, held at TU Clausthal.",
    date: "2027-02-03", endDate: "2027-02-04",
    location: "Aula Academica, Clausthal-Zellerfeld", country: "Germany",
    url: "https://mining-report.de/english/events/2027-02-04/", organizationId: "seed-org-tu-clausthal",
  },
  {
    id: "seed-event-geotherm-2027",
    title: "GeoTHERM 2027 – Expo & Congress",
    description: "Europe's large geothermal trade fair and congress; relevant for geothermal lithium and synergies with oil, gas and mining.",
    date: "2027-02-25", endDate: "2027-02-26",
    location: "Messe Offenburg, Offenburg", country: "Germany",
    url: "https://www.geotherm-offenburg.de/en/presse/geotherm-2027-advance-ticket-sales-anniversary-event-have-begun-tickets-available-online", organizationId: "seed-org-messe-offenburg",
  },
  {
    id: "seed-event-bht-freiberg-2027",
    title: "78th BHT – Freiberg University Forum 2027",
    description: "TU Bergakademie Freiberg's annual forum with colloquia on mining, geotechnics, raw materials and metallurgy, plus a PhD conference.",
    date: "2027-06-02", endDate: "2027-06-04",
    location: "TU Bergakademie Freiberg, Freiberg", country: "Germany",
    url: "https://tu-freiberg.de/en/bht", organizationId: "seed-org-tu-freiberg",
  },
  {
    id: "seed-event-mining-safety-at-2027",
    title: "Annual Conference on Mining Safety 2027 (Jahrestagung für Sicherheit im Bergbau)",
    description: "Austria's annual mining safety conference with talks and visits to mining operations.",
    date: "2027-06-16", endDate: "2027-06-18",
    location: "Congresszentrum Zehnerhaus, Bad Radkersburg", country: "Austria",
    url: "https://www.bmf.gv.at/themen/bergbau/sicherheit-im-bergbau/jahrestagung-fuer-sicherheit-im-bergbau/vorankuendigung-2027.html", organizationId: "seed-org-bmf-at",
  },
  {
    id: "seed-event-imwa-2027",
    title: "IMWA 2027 – Mining Legacy and Opportunities (16th IMWA Congress)",
    description: "The International Mine Water Association congress: mine water treatment, hydrogeology, dewatering and legacy sites.",
    date: "2027-09-06", endDate: "2027-09-09",
    location: "Košice", country: "Slovakia",
    url: "https://imwa.info/imwaconferencesandcongresses.html", organizationId: "seed-org-imwa",
  },
];

// Thread.tags use the "key:value" format read by app/api/community/route.ts.
const threads = [
  {
    id: "seed-thread-crma-strategic-projects",
    title: "EU Critical Raw Materials Act: 47 strategic projects selected in 13 member states",
    body:
      "In March 2025 the European Commission selected the first 47 Strategic Projects under the Critical Raw Materials Act, in 13 member states including Germany, " +
      "with about €22.5 billion of expected capital investment (25 extraction, 24 processing, 10 recycling, 2 substitution; 22 of them involve lithium). " +
      "Strategic projects get faster permitting: at most 27 months for extraction and 15 months for other projects. The CRMA 2030 benchmarks are 10% of EU demand from EU extraction, 40% from processing and 25% from recycling.\n\n" +
      "Is anyone working on one of these projects? Has the faster permitting made a difference in practice?\n\n" +
      "Source: https://iom3.org/resource/eu-selects-47-raw-material-projects.html",
    tags: ["tag:News", "country:EU", "commodity:Critical raw materials"],
  },
  {
    id: "seed-thread-aznalcollar",
    title: "Case study: Aznalcóllar (Los Frailes) tailings dam failure, Spain 1998",
    body:
      "On 25 April 1998 the tailings dam of the Boliden-Apirsa mine at Aznalcóllar (Andalusia) failed and released about 2 million m³ of pyritic sludge and 4 million m³ of acidic water into the Guadiamar river, towards the Doñana wetlands. " +
      "The failure was caused by sliding in weak marly clay beneath the dam foundation, whose geology had not been adequately investigated.\n\n" +
      "Discussion: what site investigation would you require today before raising a dam on overconsolidated clay?\n\n" +
      "Source: https://www.stava1985.it/aznacollar-mine-reservoir-collapse-spain/?lang=en",
    tags: ["tag:Case Study", "mine:Aznalcóllar", "mineType:Open pit", "country:Spain", "commodity:Zinc-Lead-Copper"],
  },
  {
    id: "seed-thread-ajka",
    title: "Case study: Ajka red mud spill, Hungary 2010",
    body:
      "On 4 October 2010 a corner of a red mud reservoir at the Ajka alumina plant in western Hungary collapsed and released about 1 million m³ of highly alkaline red mud (pH around 13). " +
      "It flooded Kolontár and Devecser, killed 10 people, injured more than a hundred and reached the Danube three days later. In 2019 ten managers and employees were convicted of violating waste-storage safety rules.\n\n" +
      "What does this case teach about monitoring and emergency planning for facilities that store non-mining process residues?\n\n" +
      "Source: https://en.wikipedia.org/wiki/Ajka_alumina_plant_accident",
    tags: ["tag:Case Study", "mine:Ajka alumina plant", "country:Hungary", "commodity:Bauxite-Alumina"],
  },
  {
    id: "seed-thread-mine-water-rise",
    title: "Q&A: How do you monitor a controlled mine water rise after closure?",
    body:
      "In the Ruhr, RAG lets mine water rise from over 1,000 m to about 600 m depth while keeping a safety margin below drinking-water aquifers. In Lusatia, groundwater rebound after lignite mining is mobilising iron and sulphate into the Spree. " +
      "For those working on post-mining water: which parameters and warning thresholds do you track (water level, pressure, chemistry, ground movement, methane), and how do you set trigger levels for restarting pumps?\n\n" +
      "See the Ruhr and Lusatia project pages on MiningHub for background.",
    tags: ["tag:Q&A", "country:Germany", "commodity:Coal-Lignite"],
  },
];

async function main() {
  const owner = await prisma.user.upsert({
    where: { email: EDITORIAL_USER.email },
    update: { name: EDITORIAL_USER.name },
    create: EDITORIAL_USER,
  });

  for (const p of projects) {
    await prisma.project.upsert({
      where: { id: p.id },
      update: { title: p.title, summary: p.summary, tags: p.tags },
      create: { ...p, ownerId: owner.id },
    });
  }

  for (const o of organizations) {
    await prisma.organization.upsert({ where: { id: o.id }, update: o, create: o });
  }

  for (const e of events) {
    const data = { ...e, date: new Date(e.date), endDate: e.endDate ? new Date(e.endDate) : null };
    await prisma.event.upsert({ where: { id: e.id }, update: data, create: data });
  }

  for (const t of threads) {
    await prisma.thread.upsert({
      where: { id: t.id },
      update: { title: t.title, body: t.body, tags: t.tags },
      create: t,
    });
  }

  console.log(
    `Seeded ${projects.length} projects, ${organizations.length} organizations, ${events.length} events, ${threads.length} community threads.`
  );
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
