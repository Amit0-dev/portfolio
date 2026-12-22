import type { MDXComponents } from "mdx/types";
import { SmartLink } from "@/src/components/ui/SmartLink";

export const mdxComponents: MDXComponents = {
  h1: ({ className = "", ...props }) => (
    <h1
      className={`mt-8 mb-3 text-xl font-semibold tracking-tight text-headline first:mt-0 ${className}`.trim()}
      {...props}
    />
  ),

  h2: ({ className = "", ...props }) => (
    <h2
      className={`mt-8 mb-3 text-lg font-semibold tracking-tight text-headline first:mt-0 ${className}`.trim()}
      {...props}
    />
  ),

  h3: ({ className = "", ...props }) => (
    <h3
      className={`mt-6 mb-2 text-base font-semibold tracking-tight text-headline first:mt-0 ${className}`.trim()}
      {...props}
    />
  ),

  h4: ({ className = "", ...props }) => (
    <h4
      className={`mt-5 mb-2 text-sm font-semibold text-headline first:mt-0 ${className}`.trim()}
      {...props}
    />
  ),

  p: ({ className = "", ...props }) => (
    <p
      className={`my-3.5 text-sm leading-relaxed text-muted first:mt-0 last:mb-0 ${className}`.trim()}
      {...props}
    />
  ),

  strong: ({ className = "", ...props }) => (
    <strong
      className={`font-semibold text-headline ${className}`.trim()}
      {...props}
    />
  ),

  em: ({ className = "", ...props }) => (
    <em className={`italic text-headline/90 ${className}`.trim()} {...props} />
  ),

  a: ({ href = "", className = "", children, ...props }) => {
    const classes =
      `text-headline underline decoration-border underline-offset-4 transition-colors hover:decoration-headline ${className}`.trim();

    if (!href) {
      return (
        <a className={classes} {...props}>
          {children}
        </a>
      );
    }

    return (
      <SmartLink href={href} className={classes}>
        {children}
      </SmartLink>
    );
  },

  ul: ({ className = "", ...props }) => (
    <ul
      className={`my-3.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted ${className}`.trim()}
      {...props}
    />
  ),

  ol: ({ className = "", ...props }) => (
    <ol
      className={`my-3.5 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted ${className}`.trim()}
      {...props}
    />
  ),

  li: ({ className = "", ...props }) => (
    <li className={`leading-relaxed [&>p]:my-1 ${className}`.trim()} {...props} />
  ),

  blockquote: ({ className = "", ...props }) => (
    <blockquote
      className={`my-4 border-l-2 border-border pl-4 text-sm italic text-muted [&>p]:my-1 ${className}`.trim()}
      {...props}
    />
  ),

  hr: ({ className = "", ...props }) => (
    <hr className={`my-8 border-border ${className}`.trim()} {...props} />
  ),

  pre: ({ className = "", ...props }) => (
    <pre
      className={`my-5 overflow-x-auto rounded-lg border border-border bg-surface/60 p-4 font-mono text-xs leading-relaxed text-headline ${className}`.trim()}
      {...props}
    />
  ),

  code: ({ className = "", ...props }) => (
    <code
      className={`rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-headline [pre_&]:rounded-none [pre_&]:bg-transparent [pre_&]:p-0 ${className}`.trim()}
      {...props}
    />
  ),

  img: ({ alt = "", className = "", ...props }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={alt}
      className={`my-5 rounded-lg border border-border ${className}`.trim()}
      {...props}
    />
  ),
};
