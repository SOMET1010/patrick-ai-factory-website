import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/FadeIn";
import { site } from "@/lib/site";

export function CTA() {
  return (
    <Section>
      <Container>
        <FadeIn>
          <div className="pf-radial overflow-hidden rounded-3xl border border-border p-10 text-center sm:p-16">
            <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Start with a product, grow into the platform.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-fg-muted">
              Data Gate is available today. More tools are on the way.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/products/data-gate">Get started</ButtonLink>
              <ButtonLink href={site.github} variant="secondary">
                View on GitHub
              </ButtonLink>
            </div>
          </div>
        </FadeIn>
      </Container>
    </Section>
  );
}
