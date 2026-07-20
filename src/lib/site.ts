// Global site configuration. Single source of truth for metadata and nav.
export const site = {
  name: "Patrick AI Factory",
  shortName: "Patrick AI Factory",
  description:
    "The platform behind Patrick AI Factory — a growing suite of tools to build, ship and govern AI-powered software.",
  url: "https://patrickfactoryai.com",
  nav: [
    { label: "Products", href: "/#products" },
    { label: "Data Gate", href: "/products/data-gate" },
    { label: "Hermes Review", href: "/products/hermes-review" },
  ],
  github: "https://github.com/SOMET1010",
} as const;

export type NavItem = (typeof site.nav)[number];
