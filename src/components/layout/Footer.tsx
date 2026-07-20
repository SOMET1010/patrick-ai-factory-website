import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";
import { products } from "@/lib/products";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border">
      <Container className="grid gap-8 py-12 sm:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5 font-semibold text-fg">
            <span
              aria-hidden
              className="grid h-7 w-7 place-items-center rounded-md bg-brand text-white"
            >
              P
            </span>
            {site.name}
          </div>
          <p className="mt-3 max-w-xs text-sm text-fg-muted">{site.description}</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-fg">Products</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {products.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/products/${p.slug}`}
                  className="text-fg-muted transition-colors hover:text-fg"
                >
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-fg">Resources</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link
                href={site.github}
                className="text-fg-muted transition-colors hover:text-fg"
              >
                GitHub
              </Link>
            </li>
          </ul>
        </div>
      </Container>
      <Container className="border-t border-border py-6 text-sm text-fg-muted">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </Container>
    </footer>
  );
}
