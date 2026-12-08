// lib/profile.ts
// The person behind MiningHub. Shown on /about and in the footer.
// Only public contact details belong here (no phone number or home address).

export const PROFILE = {
  name: "Masoud Moteragheb Jafarpour",
  initials: "MM",
  role: "M.Sc. Candidate in Groundwater Management",
  tagline: "Python, data analysis & scientific modeling for groundwater and mining-influenced waters",
  location: "Freiberg, Germany",
  // Public contact email (shown on /about and in the footer when set).
  email: "Masoud_moteragheb@yahoo.com",
  linkedin: "https://www.linkedin.com/in/Masoud-Moteragheb-Jafarpour",
  github: "https://github.com/Masoud-Moteragheb",
  bio: [
    "I am an M.Sc. candidate in Groundwater Management at TU Bergakademie Freiberg, with an interdisciplinary background in civil engineering and computer engineering. My focus is Python-based data analysis and scientific modeling for environmental and engineering problems.",
    "My academic work covers the analysis and modeling of ion-exchange processes for metal removal and recovery from mining-influenced waters: experimental data analysis, breakthrough curves and PHREEQC simulations. I also apply data-driven and machine-learning methods to modeling and prediction tasks.",
    "I built MiningHub to bring real mining and mine-water projects, field lessons and events together in one place for engineers.",
  ],
  thesis:
    "Hybrid PHREEQC–Python Modeling of Pretreatment, Ion-Exchange Loading, and Post-Treatment for Selective Cu/Ni/Zn Recovery from Mining-Influenced Waters",
  skills: [
    "Python",
    "Scientific data processing",
    "Data visualization",
    "Machine learning",
    "PHREEQC",
    "Ion-exchange modeling",
    "Breakthrough curve analysis",
    "QGIS",
    "Google Earth Engine",
    "Git / GitHub",
  ],
  study: {
    degree: "M.Sc. Groundwater Management",
    school: "TU Bergakademie Freiberg, Germany",
    period: "Since October 2023",
  },
  interests: [
    "Data analysis and scientific programming in Python",
    "Groundwater and environmental modeling",
    "Treatment and metal recovery from mining-influenced waters",
    "Geochemical modeling with PHREEQC",
    "Machine learning for modeling and prediction",
    "Interactive tools that make engineering data easier to use",
  ],
  projects: [
    {
      name: "MiningHub",
      text: "This platform: real mining and mine-water projects, community posts and events.",
      url: "https://mininghub-mvp.vercel.app/",
    },
    {
      name: "Mineral Processing Flowsheet Simulator",
      text: "Interactive tool for designing Cu/Zn flowsheets and estimating throughput and product grade.",
      url: "https://flowsheet-tool-1oz8.vercel.app/flowsheet-tool",
    },
    {
      name: "IX Synthetic Data Generator Pro",
      text: "Streamlit prototype that generates and compares Cu/Co ion-exchange breakthrough curves.",
      url: "https://ix-chart-maker.streamlit.app/",
    },
  ],
} as const;
