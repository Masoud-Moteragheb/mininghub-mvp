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
    id: "seed-proj-escondida-ews",
    title: "Escondida Water Supply (EWS) – seawater desalination for the world's largest copper mine",
    summary:
      "BHP's Escondida Water Supply project in northern Chile added a 2,500 L/s seawater desalination plant (on top of an existing 525 L/s plant). " +
      "Desalinated water is pumped through two 42-inch pipelines up to about 3,200 m above sea level to the mine, so that Escondida can progressively stop drawing on high-Andean aquifers. " +
      "Total investment was about US$3.43 billion, including pumping stations, a mine reservoir and high-voltage power infrastructure. " +
      "Source: https://www.bhp.com/news/media-centre/releases/2018/04/2500ls-plant-is-the-largest-in-latin-america",
    tags: ["Desalination", "Water supply", "Copper", "Chile", "Pumping"],
  },
  {
    id: "seed-proj-oyu-tolgoi-water",
    title: "Oyu Tolgoi – running a copper mine on a deep saline aquifer in the Gobi",
    summary:
      "Rio Tinto's Oyu Tolgoi mine in Mongolia's South Gobi takes its process water from the Gunii Hooloi aquifer, about 150 m deep and holding roughly 6.8 billion m³ of non-potable saline water, so it does not compete with herders' shallow wells. " +
      "The operation reported about 420 litres of water per tonne of ore processed (2016), roughly half the industry average, with a target of recycling more than 80% of the water used in production. " +
      "Source: https://ceowatermandate.org/resources/rio-tinto-optimizing-the-efficient-use-of-scarce-water-resources-at-oyu-tolgoi-mine-2017/",
    tags: ["Hydrogeology", "Water recycling", "Copper", "Mongolia", "Arid regions"],
  },
  {
    id: "seed-proj-quellaveco-water",
    title: "Quellaveco – using naturally unusable river water for a new copper mine",
    summary:
      "Anglo American's Quellaveco copper mine in southern Peru draws about 80% of its operating water from the Titire river, whose water is naturally too high in salt, boron and arsenic for human, livestock or agricultural use, " +
      "and about 20% from a new 60 million m³ dam and reservoir in the high mountains. Water reaches the mine through a 95 km gravity-fed pipeline, and a river diversion tunnel was built around the pit area. " +
      "Source: https://www.miningweekly.com/article/quellaveco-copper-project-peru-2019-10-18",
    tags: ["Water supply", "Dams", "Copper", "Peru", "Pipelines"],
  },
  {
    id: "seed-proj-persian-gulf-sirjan",
    title: "Persian Gulf to Sirjan water transfer – desalinated seawater for Iran's iron ore and copper industry",
    summary:
      "A roughly 300 km pipeline with seven pumping stations carries desalinated water from Bandar Abbas (Hormozgan) to Sirjan in Kerman province, with a planned capacity of about 200 million m³ per year. " +
      "Of the reported ~US$300 million cost, US$200 million came from Chadormalu Mining & Industrial Co., Gol-e-Gohar Mining & Industrial Co. and National Iranian Copper Industries Co.; " +
      "users include the Gol-e-Gohar complex and the Sarcheshmeh copper mine, as well as drinking water supply. Implemented by the Persian Gulf Water Supply and Transmission Company. " +
      "Source: https://www.thestar.com.my/news/world/2020/07/28/iran-plans-to-transfer-gulf-water-to-kerman-province-in-sw",
    tags: ["Desalination", "Water transfer", "Iron ore", "Copper", "Iran"],
  },
  {
    id: "seed-proj-kakula-dewatering",
    title: "Kakula mine (Kamoa-Kakula) – dewatering after the 2025 seismic event",
    summary:
      "After seismic activity in May 2025 damaged parts of Ivanhoe Mines' Kakula underground copper mine in the DRC and flooded the eastern side, the company ran a staged dewatering programme. " +
      "Stage 1 stabilised water levels (completed 2 June 2025). Stage 2 used five 650 L/s submersible pumps (one spare) installed in pairs down two 400 m shafts, powered by a dedicated 20 MW generator. " +
      "Stage 3 rehabilitates and recommissions the main underground pump stations. A useful real-world reference for emergency mine dewatering design. " +
      "Source: https://www.miningweekly.com/article/stage-two-dewatering-at-kakula-expected-to-start-imminently-2025-08-25",
    tags: ["Dewatering", "Underground mining", "Copper", "DRC", "Pumping"],
  },
];

const organizations = [
  { id: "seed-org-pdac", name: "Prospectors & Developers Association of Canada (PDAC)", country: "Canada", website: "https://www.pdac.ca" },
  { id: "seed-org-indaba", name: "Investing in African Mining Indaba", country: "South Africa", website: "https://miningindaba.com" },
  { id: "seed-org-sme", name: "Society for Mining, Metallurgy & Exploration (SME)", country: "USA", website: "https://www.smenet.org" },
  { id: "seed-org-ausimm", name: "AusIMM", country: "Australia", website: "https://www.ausimm.com" },
  { id: "seed-org-imwa", name: "International Mine Water Association (IMWA)", country: "International", website: "https://imwa.info" },
  { id: "seed-org-imarc", name: "IMARC", country: "Australia", website: "https://imarcglobal.com" },
];

// Dates are stored at 00:00 UTC on the local start/end day.
const events = [
  {
    id: "seed-event-indaba-2027",
    title: "Investing in African Mining Indaba 2027",
    description: "Africa's largest mining investment conference, bringing together governments, miners, investors and suppliers.",
    date: "2027-02-08", endDate: "2027-02-11",
    location: "CTICC, Cape Town", country: "South Africa",
    url: "https://miningindaba.com/Page/about", organizationId: "seed-org-indaba",
  },
  {
    id: "seed-event-minexchange-2027",
    title: "MINEXCHANGE 2027 SME Annual Conference & Expo",
    description: "SME's annual conference and expo with technical sessions across mining, mineral processing, geotechnics and environment.",
    date: "2027-02-28", endDate: "2027-03-03",
    location: "Denver, Colorado", country: "USA",
    url: "https://aimehq.org/how-to-get-involved/events/minexchange-2027-sme-annual-conference-expo", organizationId: "seed-org-sme",
  },
  {
    id: "seed-event-pdac-2027",
    title: "PDAC 2027 Convention",
    description: "The world's premier mineral exploration and mining convention.",
    date: "2027-03-07", endDate: "2027-03-10",
    location: "Toronto", country: "Canada",
    url: "https://pdac.ca/convention-2027", organizationId: "seed-org-pdac",
  },
  {
    id: "seed-event-lom-tailings-2027",
    title: "Life of Mine | Mine Waste and Tailings Conference 2027",
    description: "AusIMM conference on mine planning for closure, mine waste and tailings management.",
    date: "2027-07-27", endDate: "2027-07-29",
    location: "Brisbane Convention & Exhibition Centre, Brisbane", country: "Australia",
    url: "https://www.ausimm.com/conferences-and-events/life-of-mine-and-mine-waste-and-tailings-conference/", organizationId: "seed-org-ausimm",
  },
  {
    id: "seed-event-imwa-2027",
    title: "IMWA 2027 – Mining Legacy and Opportunities (16th IMWA Congress)",
    description: "The International Mine Water Association congress: mine water treatment, hydrogeology, dewatering and legacy sites.",
    date: "2027-09-06", endDate: "2027-09-09",
    location: "Košice", country: "Slovakia",
    url: "https://imwa.info/imwaconferencesandcongresses.html", organizationId: "seed-org-imwa",
  },
  {
    id: "seed-event-imarc-2027",
    title: "IMARC 2027 – International Mining and Resources Conference + Expo",
    description: "Australia's largest mining event, covering mining, investment, technology and METS.",
    date: "2027-10-12", endDate: "2027-10-14",
    location: "ICC Sydney", country: "Australia",
    url: "https://imarcglobal.com/connect", organizationId: "seed-org-imarc",
  },
];

// Thread.tags use the "key:value" format read by app/api/community/route.ts.
const threads = [
  {
    id: "seed-thread-gistm-progress",
    title: "GISTM: two-thirds of ICMM members' tailings facilities now in full conformance",
    body:
      "The Global Industry Standard on Tailings Management (GISTM) was launched in August 2020 by ICMM, UNEP and PRI. " +
      "ICMM members had to disclose the conformance status of every tailings facility by August 2025. ICMM's progress report says 67% of 836 member facilities are in full conformance and the rest in partial conformance, " +
      "while more than 80% of 'extreme' or 'very high' consequence facilities are fully conformant.\n\n" +
      "If you work on a TSF: which GISTM requirements have been hardest to close out at your site (e.g. Engineer of Record, independent review, breach analysis)?\n\n" +
      "Source: https://magazine.cim.org/en/news/2025/icmm-reports-two-thirds-of-tailings-facilities-now-in-full-conformance-with-global-standard-en/",
    tags: ["tag:News", "commodity:All"],
  },
  {
    id: "seed-thread-mount-polley",
    title: "Case study: Mount Polley tailings dam failure (2014) – what went wrong",
    body:
      "On 4 August 2014 the tailings storage facility embankment at Imperial Metals' Mount Polley copper-gold mine in British Columbia failed and released millions of cubic metres of tailings and water into Polley Lake and Hazeltine Creek. " +
      "The independent expert panel found that the failure was triggered in a weak glaciolacustrine layer in the dam foundation that had not been properly characterised, combined with an oversteepened downstream slope. " +
      "The case changed tailings practice worldwide: better site investigation, more conservative design, independent review, and fewer water-covered tailings.\n\n" +
      "Discussion: how does your team investigate and model weak foundation layers before raising an embankment?\n\n" +
      "Source: https://www2.gov.bc.ca/gov/content/industry/mineral-exploration-mining/health-safety/incident-information/incident-information/mount-polley-tailings-breach",
    tags: ["tag:Case Study", "mine:Mount Polley", "mineType:Open pit", "country:Canada", "commodity:Copper-Gold"],
  },
  {
    id: "seed-thread-desal-vs-groundwater",
    title: "Q&A: When does seawater desalination beat groundwater for a mine water supply?",
    body:
      "Escondida (Chile) and the Persian Gulf–Sirjan pipeline (Iran) both moved to desalinated seawater, while Oyu Tolgoi (Mongolia) uses a deep saline aquifer. " +
      "For those of you who have done water supply studies: what drove the decision at your site? Pumping head and energy cost, aquifer sustainability and permitting, community water use, or brine disposal?\n\n" +
      "See the project pages on MiningHub for the numbers behind each example.",
    tags: ["tag:Q&A", "commodity:Copper"],
  },
  {
    id: "seed-thread-kakula-dewatering",
    title: "Case study: staged dewatering of a flooded underground mine (Kakula, 2025)",
    body:
      "After a seismic event in May 2025 flooded part of the Kakula mine in the DRC, Ivanhoe Mines ran a three-stage plan: stabilise the water level, " +
      "then pump with high-capacity submersible pumps (5 × 650 L/s, installed in pairs down two 400 m shafts, on a dedicated 20 MW generator), then rehabilitate the permanent pump stations.\n\n" +
      "What lessons would you take for emergency dewatering design and for sizing standby pumping capacity in new underground mines?\n\n" +
      "Source: https://www.miningweekly.com/article/stage-two-dewatering-at-kakula-expected-to-start-imminently-2025-08-25",
    tags: ["tag:Case Study", "mine:Kakula", "mineType:Underground", "country:DRC", "commodity:Copper"],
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
