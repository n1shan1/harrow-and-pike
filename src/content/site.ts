export const NAME = "Harrow & Pike Roofing";
export const TITLE = "Roof repair and replacement, Columbus Ohio | Harrow & Pike";
export const DESCRIPTION = "Harrow & Pike repairs and replaces roofs in Columbus, Ohio and ten towns nearby. Free inspection, written answer: repair, replace or leave it alone.";
export const PHONE = { text: "(614) 555-0142", href: "tel:+16145550142" };
export const MAKER = { name: "Nishant Dev", href: "https://www.nishantdev.online/" };

/** Set SITE_URL for a domain of your own. On Vercel, the project's production address is used without it. */
export const SITE_URL = (process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3006")).replace(/\/$/, "");

export const PAGES = [
  ["/roof-repair", "Repair"],
  ["/roof-replacement", "Replacement"],
  ["/storm-damage", "Storm damage"],
  ["/projects", "Example projects"],
  ["/service-area", "Service area"],
  ["/about", "About"],
] as const;
