import type { MDXComponents } from "mdx/types";

// Central place to map MDX elements to the design system. Extend as content grows.
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: (props) => (
      <h1 className="text-3xl font-semibold tracking-tight text-fg" {...props} />
    ),
    h2: (props) => (
      <h2 className="mt-10 text-2xl font-semibold tracking-tight text-fg" {...props} />
    ),
    p: (props) => <p className="mt-4 leading-relaxed text-fg-muted" {...props} />,
    a: (props) => <a className="text-brand hover:underline" {...props} />,
    ul: (props) => <ul className="mt-4 list-disc space-y-2 pl-6 text-fg-muted" {...props} />,
    code: (props) => (
      <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-sm" {...props} />
    ),
    ...components,
  };
}
