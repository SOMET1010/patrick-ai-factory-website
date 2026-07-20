import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/FadeIn";
import { Icon } from "@/components/ui/Icon";
import { statusLabel, type Product } from "@/lib/products";

export function ProductDetail({ product }: { product: Product }) {
  return (
    <>
      <div className="pf-radial border-b border-border">
        <Container className="py-20 sm:py-28">
          <FadeIn>
            <div className="flex items-center gap-4">
              <span
                aria-hidden
                className="grid h-14 w-14 place-items-center rounded-2xl"
                style={{ backgroundColor: `${product.accent}1a`, color: product.accent }}
              >
                <Icon name={product.icon} size={28} />
              </span>
              <Badge>
                <span
                  aria-hidden
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: product.accent }}
                />
                {statusLabel[product.status]}
              </Badge>
            </div>
          </FadeIn>

          <FadeIn delay={0.05}>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-3 text-xl text-fg-muted">{product.tagline}</p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="mt-6 max-w-2xl leading-relaxed text-fg-muted">
              {product.description}
            </p>
          </FadeIn>

          {product.repo && (
            <FadeIn delay={0.15}>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={product.repo}>View repository</ButtonLink>
                <ButtonLink href="/#products" variant="secondary">
                  All products
                </ButtonLink>
              </div>
            </FadeIn>
          )}
        </Container>
      </div>

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Highlights</h2>
              <ul className="mt-5 space-y-3">
                {product.highlights.map((item) => (
                  <li key={item} className="flex gap-3 text-fg-muted">
                    <span aria-hidden className="mt-1 text-brand">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Capabilities</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {product.features.map((feature, i) => (
                  <FadeIn key={feature.title} delay={i * 0.05}>
                    <Card className="h-full">
                      <h3 className="font-mono text-sm font-semibold text-brand">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-sm text-fg-muted">
                        {feature.description}
                      </p>
                    </Card>
                  </FadeIn>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
