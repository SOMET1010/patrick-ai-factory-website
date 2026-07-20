import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { FadeIn } from "@/components/motion/FadeIn";

export function Hero() {
  return (
    <div className="pf-radial relative overflow-hidden border-b border-border">
      <div aria-hidden className="pf-grid pointer-events-none absolute inset-0 -z-10" />
      <Container className="py-24 sm:py-32">
        <FadeIn>
          <Badge>
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            The Patrick AI Factory platform
          </Badge>
        </FadeIn>

        <FadeIn delay={0.05}>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
            <span className="pf-gradient-text">Build, ship and govern</span>
            <br />
            AI-powered software.
          </h1>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted">
            Patrick AI Factory is a growing suite of production-grade tools — from
            database governance to review workflows — designed to work together.
          </p>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/#products">Explore products</ButtonLink>
            <ButtonLink href="/products/data-gate" variant="secondary">
              Discover Data Gate
            </ButtonLink>
          </div>
        </FadeIn>
      </Container>
    </div>
  );
}
