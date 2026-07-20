import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-bg/70 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 font-semibold text-fg">
          <span
            aria-hidden
            className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-white"
          >
            P
          </span>
          <span className="hidden sm:inline">{site.name}</span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm text-fg-muted transition-colors hover:text-fg"
            >
              {item.label}
            </Link>
          ))}
          <ButtonLink
            href={site.github}
            variant="secondary"
            className="ml-1 hidden sm:inline-flex"
          >
            GitHub
          </ButtonLink>
        </nav>
      </Container>
    </header>
  );
}
