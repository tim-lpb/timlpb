import { Metadata } from "next";

import { Section, PostListItem } from "@/components/ComponentsList";
import { formatDate, getPosts } from "@/lib/content";

export const metadata: Metadata = {
    title: "Blog",
    description: "Thoughts, notes and things I learned along the way.",
};

export default async function Blog() {
    const posts = await getPosts();

    return (
        <>
            <div className="flex flex-1 flex-col">
                <div className="flex-1 overflow-y-auto">
                    <div className="text-primary mx-auto flex max-w-2xl flex-1 flex-col gap-8 py-8 leading-[1.6] text-justify">
                        <Section className="gap-4">
                            <h1 className={"text-primary text-3xl font-semibold text-pretty"}>
                                Blog
                            </h1>

                            <p className="text-secondary text-l font-normal text-pretty wrap-break-word hyphens-auto">
                                A place to slow down and write about the things I am learning, building and thinking about.
                            </p>
                        </Section>

                        <Section className="gap-10">
                            {posts.length === 0 ? (
                                <p className="text-tertiary text-l">No posts yet. Check back soon!</p>
                            ) : (
                                posts.map((post) => (
                                    <PostListItem
                                        key={post.slug}
                                        href={`/blog/${post.slug}`}
                                        title={post.title}
                                        date={formatDate(post.publishedDate)}
                                        summary={post.summary}
                                        draft={post.draft}
                                    />
                                ))
                            )}
                        </Section>
                    </div>
                </div>
            </div>
        </>
    );
}
