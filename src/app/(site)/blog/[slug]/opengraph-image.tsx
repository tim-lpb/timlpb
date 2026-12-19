import { getPost, getPosts } from "@/lib/content";
import { ogImageSize, renderOgImage } from "@/lib/og-image";

export const size = ogImageSize;
export const contentType = "image/png";

export async function generateStaticParams() {
    const entries = await getPosts();
    return entries.map((entry) => ({ slug: entry.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const entry = await getPost(slug);

    return renderOgImage({
        title: entry?.title ?? "timlpb",
        subtitle: entry?.summary || undefined,
    });
}
