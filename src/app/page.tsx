import { Hero } from "@/components/home/Hero";
import { ProductGrid } from "@/components/home/ProductGrid";
import { Features } from "@/components/home/Features";
import { CTA } from "@/components/home/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductGrid />
      <Features />
      <CTA />
    </>
  );
}
