import { Metadata } from "next";
import { notFound } from "next/navigation";

import { Section, InlineLink } from "@/components/ComponentsList";
import MarkdocContent from "@/components/MarkdocContent";
import { formatDate, getPost, getPosts } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
    const posts = await getPosts();
    return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = await getPost(slug);
    if (!post) return {};

    return {
        title: post.title,
        description: post.summary || undefined,
        openGraph: {
            type: "article",
            publishedTime: post.publishedDate ?? undefined,
        },
    };
}

export default async function BlogPost({ params }: Props) {
    const { slug } = await params;
    const post = await getPost(slug);
    if (!post) notFound();

    return (
        <>
            <div className="flex flex-1 flex-col">
                <div className="flex-1 overflow-y-auto">
                    <article className="text-primary mx-auto flex max-w-2xl flex-1 flex-col gap-8 py-8 leading-[1.6] text-justify">
                        <Section className="gap-2">
                            <p className="text-tertiary text-sm">
                                {formatDate(post.publishedDate)}
                                {post.draft && <span className="ml-2 rounded-full bg-zinc-100 px-2 py-0.5 text-xs">Draft</span>}
                            </p>
                            <h1 className={"text-primary text-3xl font-semibold text-pretty"}>
                                {post.title}
                            </h1>
                        </Section>

                        <Section>
                            <MarkdocContent node={post.content} />
                        </Section>

                        <Section>
                            <p className="text-tertiary text-l">
                                <InlineLink href="/blog">← All posts</InlineLink>
                            </p>
                        </Section>
                    </article>
                </div>
            </div>
        </>
    );
}
