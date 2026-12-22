import { evaluate } from "@mdx-js/mdx";
import { cacheLife } from "next/cache";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { mdxComponents } from "@/src/components/mdx/mdx-components";

interface MdxContentProps {
  source: string;
}

/**
 * Compiles and renders MDX source with Shiki dual-theme syntax highlighting.
 */
export async function MdxContent({ source }: MdxContentProps) {
  "use cache";
  cacheLife("max");

  const { default: rehypeShiki } = await import("@shikijs/rehype");

  const { default: Content } = await evaluate(source, {
    Fragment,
    jsx,
    jsxs,
    baseUrl: import.meta.url,
    rehypePlugins: [
      [
        rehypeShiki,
        {
          themes: {
            light: "github-light",
            dark: "github-dark",
          },
          defaultColor: false,
          fallbackLanguage: "text",
        },
      ],
    ],
  });

  return Content({ components: mdxComponents });
}
