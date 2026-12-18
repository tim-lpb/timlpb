import React from "react";
import Markdoc, { type Node } from "@markdoc/markdoc";

import { cn, InlineLink } from "@/components/ComponentsList";

function ContentImage({ src, alt, title }: { src: string; alt?: string; title?: string }) {
    return (
        // Dimensions of CMS images are unknown, so a plain <img> is used here.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt ?? ""} title={title} loading="lazy" className="w-full rounded-2xl" />
    );
}

const markdocConfig = {
    nodes: {
        link: { ...Markdoc.nodes.link, render: "InlineLink" },
        image: { ...Markdoc.nodes.image, render: "ContentImage" },
    },
};

/** Renders text written in the CMS using the site's existing typography. */
export default function MarkdocContent({ node, className }: { node: Node; className?: string }) {
    const renderable = Markdoc.transform(node, markdocConfig);

    return (
        <div className={cn("markdoc", className)}>
            {Markdoc.renderers.react(renderable, React, {
                components: { InlineLink, ContentImage },
            })}
        </div>
    );
}
