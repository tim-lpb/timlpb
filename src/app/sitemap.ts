import type { MetadataRoute } from "next";
import { getPosts, getProjects } from "@/lib/content";

const baseUrl = "https://timlpb.com";

/** Served at /sitemap.xml. Blog posts and projects are added automatically from the CMS. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const [posts, projects] = await Promise.all([getPosts(), getProjects()]);

    const pages: MetadataRoute.Sitemap = ["", "/about", "/projects", "/blog"].map((path) => ({
        url: `${baseUrl}${path}`,
    }));

    const postPages: MetadataRoute.Sitemap = posts.map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: post.publishedDate ?? undefined,
    }));

    const projectPages: MetadataRoute.Sitemap = projects.map((project) => ({
        url: `${baseUrl}/projects/${project.slug}`,
    }));

    return [...pages, ...postPages, ...projectPages];
}
