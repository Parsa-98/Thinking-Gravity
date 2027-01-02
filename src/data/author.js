// Parsa Abbasi in one place: the author box, the About page and the data for
// search engines all read from here.
export const author = {
  name: "Parsa Abbasi",
  role: "AI builder who focuses on SEO and marketing",
  bio: "I build AI workflows, and I do each step by hand first to see where AI makes mistakes. I started Thinking Gravity to explain AI in simple words.",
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
