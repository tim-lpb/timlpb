import { ogImageSize, renderOgImage } from "@/lib/og-image";

export const alt = "timlpb";
export const size = ogImageSize;
export const contentType = "image/png";

export default function Image() {
    return renderOgImage({
        title: "Hi, I'm Tim!",
        subtitle: "I'm trying to learn and build cool things.",
    });
}
