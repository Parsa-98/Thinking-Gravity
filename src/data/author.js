// The team and Parsa Abbasi in one place: the author box, the About page and the
// data for search engines all read from here.
export const team = {
  name: "Thinking Gravity team",
  bio: "We’re a team of 8 with researchers, AI engineers and writers. We explain AI in simple words, so you can use it without a technical background.",
};

export const author = {
  name: "Parsa Abbasi",
  role: "AI builder who focuses on SEO and marketing",
  photo: "/img/about/parsa-abbasi-author.webp",
  linkedin: "https://www.linkedin.com/in/parsaabbasii/",
};

/** The author as a schema.org Person. */
export const personSchema = (site) => ({
  "@type": "Person",
  "@id": new URL("/about/#parsa-abbasi", site).href,
  name: author.name,
  url: new URL("/about/", site).href,
  image: new URL(author.photo, site).href,
  jobTitle: "AI builder",
  description: "AI builder who focuses on SEO and marketing, and founder of Thinking Gravity.",
  knowsAbout: ["AI workflows", "AI automation", "SEO", "AI search", "Marketing"],
  sameAs: [author.linkedin],
});

/** Who wrote an article: the team first, then Parsa, who approves it. */
export const authorsSchema = (site) => [
  {
    "@type": "Organization",
    "@id": new URL("/#organization", site).href,
    name: "Thinking Gravity",
    url: new URL("/", site).href,
  },
  personSchema(site),
];
