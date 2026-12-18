import "server-only";

import { cache } from "react";
import { createReader } from "@keystatic/core/reader";
import config from "../../keystatic.config";

const reader = createReader(process.cwd(), config);

const isDev = process.env.NODE_ENV !== "production";

/** The admin UI works locally, or in production once GitHub storage is configured. */
export function isAdminEnabled() {
    return isDev || process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE === "github";
}

/* ---------- Blog ---------- */

export type PostMeta = {
    slug: string;
    title: string;
    publishedDate: string | null;
    summary: string;
    draft: boolean;
};

/** All posts, newest first. Drafts are only included during local development. */
export const getPosts = cache(async (): Promise<PostMeta[]> => {
    const entries = await reader.collections.posts.all();

    return entries
        .map(({ slug, entry }) => ({
            slug,
            title: entry.title,
            publishedDate: entry.publishedDate,
            summary: entry.summary,
            draft: entry.draft,
        }))
        .filter((post) => isDev || !post.draft)
        .sort((a, b) => (b.publishedDate ?? "").localeCompare(a.publishedDate ?? ""));
});

/** A single post with its Markdoc content, or null if missing (or a draft in production). */
export const getPost = cache(async (slug: string) => {
    const entry = await reader.collections.posts.read(slug);
    if (!entry || (!isDev && entry.draft)) return null;

    const { node } = await entry.content();
    return { ...entry, slug, content: node };
});

/* ---------- Projects ---------- */

/** All projects, sorted by their order field. */
export const getProjects = cache(async () => {
    const entries = await reader.collections.projects.all();

    return entries
        .map(({ slug, entry }) => ({
            slug,
            title: entry.title,
            description: entry.description,
            image: entry.image,
            imageAlt: entry.imageAlt || entry.title,
            order: entry.order ?? 0,
        }))
        .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
});

export const getProject = cache(async (slug: string) => {
    const entry = await reader.collections.projects.read(slug);
    if (!entry) return null;

    const { node } = await entry.content();
    return { ...entry, slug, content: node };
});

/* ---------- Pages ---------- */

export const getAboutPage = cache(async () => {
    const entry = await reader.singletons.about.read();
    if (!entry) return null;

    const { node } = await entry.content();
    return { ...entry, content: node };
});

export function formatDate(date: string | null) {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    });
}
