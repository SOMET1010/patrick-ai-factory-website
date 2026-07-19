import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/motion/FadeIn";
import { ProductCard } from "@/components/products/ProductCard";
import { products } from "@/lib/products";

export function ProductGrid() {
  return (
    <Section id="products">
      <Container>
        <SectionHeading
          eyebrow="Products"
          title="One platform, many tools"
          description="Each product is useful on its own and composes with the rest of the factory."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <FadeIn key={product.slug} delay={i * 0.05}>
              <ProductCard product={product} />
            </FadeIn>
          ))}
        </div>
      </Container>
    </Section>
  );
}
