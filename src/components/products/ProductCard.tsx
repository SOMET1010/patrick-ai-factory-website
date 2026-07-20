import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { statusLabel, type Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <Card className="h-full hover:border-brand/60">
        <div className="flex items-center justify-between">
          <span
            aria-hidden
            className="grid h-11 w-11 place-items-center rounded-xl"
            style={{ backgroundColor: `${product.accent}1a`, color: product.accent }}
          >
            <Icon name={product.icon} size={22} />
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

        <h3 className="mt-5 text-xl font-semibold text-fg">{product.name}</h3>
        <p className="mt-2 text-fg-muted">{product.tagline}</p>

        <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-brand">
          Learn more
          <span className="transition-transform group-hover:translate-x-0.5">→</span>
        </span>
      </Card>
    </Link>
  );
}
