// Single source of truth for navigation and footer links.

// The site's sections. Every page names the one it belongs to (or none), and
// the menu, breadcrumbs and search labels all read their names from here.
export const sections = {
  learn: { label: "Learn", href: "/learn/" },
  "use-ai": { label: "Use AI", href: "/use-ai/" },
  best: { label: "Best Picks", href: "/best/" },
  news: { label: "AI News", href: "/news/" },
  about: { label: "About", href: "/about/" },
};

/** The section an article belongs to, from its address: /use-ai/... is Use AI, the rest Learn. */
export const articleSection = (url = "") =>
  /^\/use-ai\//.test(new URL(url, "https://x").pathname) ? "use-ai" : "learn";

/**
 * Breadcrumb trail for a page: Home, then its section (unless the page is the
 * section page itself), then the page's own short name. The last item is the
 * current page and has no link.
 */
export function crumbsFor(section, current) {
  const trail = [{ label: "Home", href: "/" }];
  const s = sections[section];
  if (s && s.label !== current) trail.push({ label: s.label, href: s.href });
  trail.push({ label: current });
  return trail;
}

// Primary menu, in order. The logo links home, and the search icon sits after these.
export const mainNav = ["learn", "use-ai", "best", "about"].map((id) => ({
  id,
  ...sections[id],
}));

export const footerSections = [
  {
    heading: "Explore",
    links: [
      { label: "AI Skills Test", href: "/ai-skills-test/" },
      { label: "Learn", href: "/learn/" },
      { label: "Use AI", href: "/use-ai/" },
      { label: "Best Picks", href: "/best/" },
      { label: "AI News", href: "/news/" },
    ],
  },
  {
    heading: "About",
    links: [
      { label: "About", href: "/about/" },
      { label: "Editorial Policy", href: "/editorial-policy/" },
      { label: "Contact", href: "/contact/" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy/" },
      { label: "Terms of Use", href: "/terms-of-use/" },
      { label: "Cookie Policy", href: "/cookie-policy/" },
    ],
  },
];

// Social profiles, shown as round icons in the footer of every page.
// Available icons: twitter, linkedin, youtube, telegram, mail.
export const social = [
  { label: "Thinking Gravity on YouTube", href: "https://www.youtube.com/@Thinkinggravity", icon: "youtube" },
  { label: "Thinking Gravity on Telegram", href: "https://t.me/thinkinggravity", icon: "telegram" },
];

export const siteDescription =
  "Clear, accessible coverage of artificial intelligence and practical guidance for using it effectively.";
