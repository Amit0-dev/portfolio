
import type { MDXComponents } from "mdx/types";

export const mdxComponents: MDXComponents = {
    h1: (props) => (
        <h1
            className="text-4xl font-bold my-6"
            {...props}
        />
    ),

    h2: (props) => (
        <h2
            className="text-2xl font-semibold mt-10 mb-4"
            {...props}
        />
    ),

    p: (props) => (
        <p
            className="leading-7 my-4"
            {...props}
        />
    ),

    a: (props) => (
        <a
            className="text-blue-500 underline"
            {...props}
        />
    ),
};
