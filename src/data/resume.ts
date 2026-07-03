// Source of truth: data/career/resumes/Unabridged Resume.md (working reference
// until data/case-study-library/ is ratified as SSOT). Curated for this surface —
// NOT a full resume. Reground from that file when it changes; don't hand-edit blind.

export const resume = {
  name: "Tim Beitz",
  title: "Creative Director",
  location: "Philadelphia, PA",

  contact: {
    email: "timbeitz@gmail.com",
    linkedin: "linkedin.com/in/timbeitz",
    website: "timbeitz.com",
  },

  // Experience — Shipyard, Mythic, 160over90 only (operator selection).
  experience: [
    {
      company: "Shipyard Design Studio",
      role: "Creative Director & Principal",
      years: "2014–Present",
    },
    {
      company: "Mythic Agency",
      role: "Director of User Experience",
      years: "2021–2022",
    },
    {
      company: "160over90",
      role: "Creative Director, Interactive",
      years: "2006–2014 · 2019–2020",
    },
  ],

  teaching: [
    {
      org: "Rutgers University · Mason Gross School of the Arts",
      role: "Lecturer, Typography I",
    },
    {
      org: "University of the Arts",
      role: "Lecturer, Interactive Design",
    },
  ],

  publications: [
    {
      title:
        "Mental health issues among international touring professionals in the music industry",
      venue: "Journal of Psychiatric Research",
      detail: "145:243–249",
      year: "2022",
      url: "https://doi.org/10.1016/j.jpsychires.2021.12.031",
    },
    {
      title:
        "Trait mindfulness plays a protective role in the positive relationships between stress, depressive symptoms, and suicidal behavior in an at-risk population: Music industry touring professionals",
      venue: "Psychology of Music",
      detail: "52(1):75–92",
      year: "2024",
      url: "https://doi.org/10.1177/03057356231159217",
    },
  ],

  awards: [
    "CASE Circle of Excellence — Gold, Interactive (2015)",
    "CASE Circle of Excellence — Silver ×3 (2015)",
    "Awwwards Website Award (2016)",
    "Print Magazine Regional Design Annual (2011)",
  ],

  // Select clients — curated recognizable names for the portfolio wall.
  // PRUNE ON REVIEW: mix of solo/studio work and 160over90-era agency clients;
  // trim to what you're comfortable attributing on a personal surface.
  selectClients: [
    "Disney",
    "Nike",
    "Mercedes-AMG",
    "MetLife",
    "Facebook",
    "UGG Australia",
    "Trex",
    "American Cancer Society",
    "WK Kellogg Foundation",
    "University of Pennsylvania",
    "University of Florida",
    "Colgate University",
    "Santa Fe Institute",
    "Wendell Potter",
    "Culture Collective",
  ],
};
