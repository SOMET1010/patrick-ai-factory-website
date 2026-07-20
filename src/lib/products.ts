// Product catalog — drives the home grid and each product page. Add a product
// here and both the listing and its detail page update automatically.

import type { IconName } from "@/components/ui/Icon";

export type ProductStatus = "available" | "beta" | "coming-soon";

export interface ProductFeature {
  title: string;
  description: string;
}

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  status: ProductStatus;
  accent: string; // CSS color used as the product accent
  icon: IconName; // monochrome icon key (see components/ui/Icon)
  highlights: string[];
  features: ProductFeature[];
  repo?: string;
}

export const products: Product[] = [
  {
    slug: "data-gate",
    name: "Data Gate",
    tagline: "Read-only PostgreSQL schema governance for CI/CD.",
    description:
      "Data Gate turns a live PostgreSQL schema into a versioned contract, then guards it. Generate a contract from a database, verify conformance in CI, diff two schemas for breaking changes, and produce reports and documentation — all strictly read-only.",
    status: "available",
    accent: "#7c5cff",
    icon: "shield",
    highlights: [
      "Strictly read-only — never writes to your database",
      "Contract-as-code, verified in every pipeline",
      "Exit codes 0 / 1 / 2 for clean CI gating",
    ],
    features: [
      {
        title: "generate",
        description:
          "Introspect a live schema and produce a YAML contract you commit to Git.",
      },
      {
        title: "verify",
        description:
          "Check one contract or a whole directory against the database, with a JSON report.",
      },
      {
        title: "diff",
        description:
          "Compare two schemas or contracts and classify changes SAFE / WARNING / BREAKING.",
      },
      {
        title: "report & docs",
        description:
          "Render HTML/Markdown conformance reports and schema documentation with an ER diagram.",
      },
    ],
    repo: "https://github.com/SOMET1010/patrick-ai-factory-data-gate",
  },
  {
    slug: "hermes-review",
    name: "Hermes Review",
    tagline: "Structured review and decision workflows.",
    description:
      "Hermes Review orchestrates review and decision workflows across the platform — capturing sessions, votes and state transitions with a clean API and an auditable trail.",
    status: "beta",
    accent: "#22d3ee",
    icon: "scale",
    highlights: [
      "Auditable decisions and state transitions",
      "API-first, backed by PostgreSQL",
      "Governed by Data Gate schema contracts",
    ],
    features: [
      {
        title: "Sessions",
        description: "Run review sessions with participants, votes and outcomes.",
      },
      {
        title: "Decisions",
        description: "Record approvals and rejections with a full history.",
      },
      {
        title: "State machine",
        description: "Enforce allowed transitions between review states.",
      },
      {
        title: "Integrations",
        description: "Plug into the wider Patrick AI Factory toolchain.",
      },
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export const statusLabel: Record<ProductStatus, string> = {
  available: "Available",
  beta: "Beta",
  "coming-soon": "Coming soon",
};
