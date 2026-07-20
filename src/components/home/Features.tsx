import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/motion/FadeIn";
import { Icon, type IconName } from "@/components/ui/Icon";

const pillars: { icon: IconName; title: string; description: string }[] = [
  {
    icon: "puzzle",
    title: "Composable by design",
    description:
      "Products share conventions and data contracts, so they slot together instead of fighting each other.",
  },
  {
    icon: "lock",
    title: "Safe by default",
    description:
      "Read-only where it matters, least-privilege everywhere, and no secrets in the repository.",
  },
  {
    icon: "workflow",
    title: "Built for CI/CD",
    description:
      "Every tool ships with clear exit codes, JSON output and Docker images ready for your pipelines.",
  },
  {
    icon: "book",
    title: "Documented & auditable",
    description:
      "Reports, schema docs and diagrams are generated automatically, ready for reviews and audits.",
  },
];

export function Features() {
  return (
    <Section className="border-t border-border">
      <Container>
        <SectionHeading
          eyebrow="Why the factory"
          title="Foundations you can build on"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {pillars.map((pillar, i) => (
            <FadeIn key={pillar.title} delay={i * 0.05}>
              <Card className="h-full">
                <span
                  aria-hidden
                  className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-surface-2 text-brand"
                >
                  <Icon name={pillar.icon} size={22} />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-fg">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-fg-muted">{pillar.description}</p>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Container>
    </Section>
  );
}
