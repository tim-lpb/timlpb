import { config, collection, singleton, fields } from "@keystatic/core";

/**
 * Keystatic CMS configuration.
 *
 * Locally (npm run dev) posts are written straight into `content/posts`.
 * In production, set NEXT_PUBLIC_KEYSTATIC_STORAGE=github (plus the GitHub app
 * env vars Keystatic generates) so edits are committed to the repository.
 */
const useGitHub = process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE === "github";

export default config({
    storage: useGitHub
        ? { kind: "github", repo: { owner: "tim-lpb", name: "timlpb" } }
        : { kind: "local" },
    ui: {
        brand: { name: "timlpb" },
        navigation: {
            Pages: ["about"],
            Content: ["posts", "projects"],
        },
    },
    singletons: {
        about: singleton({
            label: "About page",
            path: "content/pages/about",
            format: { contentField: "content" },
            entryLayout: "content",
            schema: {
                title: fields.text({ label: "Heading", defaultValue: "About me" }),
                description: fields.text({
                    label: "Meta description",
                    description: "Shown in search results and link previews.",
                    multiline: true,
                }),
                content: fields.markdoc({ label: "Text" }),
            },
        }),
    },
    collections: {
        posts: collection({
            label: "Blog posts",
            slugField: "title",
            path: "content/posts/*",
            format: { contentField: "content" },
            entryLayout: "content",
            columns: ["title", "publishedDate"],
            schema: {
                title: fields.slug({ name: { label: "Title" } }),
                publishedDate: fields.date({
                    label: "Published date",
                    defaultValue: { kind: "today" },
                    validation: { isRequired: true },
                }),
                summary: fields.text({
                    label: "Summary",
                    description: "Short text shown in the blog overview and in search results.",
                    multiline: true,
                }),
                draft: fields.checkbox({
                    label: "Draft",
                    description: "Drafts are only visible while running the site locally.",
                    defaultValue: true,
                }),
                content: fields.markdoc({
                    label: "Content",
                    options: {
                        image: {
                            directory: "public/img/blog",
                            publicPath: "/img/blog/",
                        },
                    },
                }),
            },
        }),
        projects: collection({
            label: "Projects",
            slugField: "title",
            path: "content/projects/*",
            format: { contentField: "content" },
            entryLayout: "content",
            columns: ["title", "order"],
            schema: {
                title: fields.slug({ name: { label: "Title" } }),
                description: fields.text({
                    label: "Short description",
                    description: "Shown on the project card.",
                    multiline: true,
                }),
                image: fields.image({
                    label: "Preview image",
                    directory: "public/img/projects",
                    publicPath: "/img/projects/",
                    validation: { isRequired: true },
                }),
                imageAlt: fields.text({ label: "Image description (alt text)" }),
                order: fields.integer({
                    label: "Order",
                    description: "Lower numbers are shown first.",
                    defaultValue: 0,
                }),
                content: fields.markdoc({
                    label: "Project page",
                    options: {
                        image: {
                            directory: "public/img/projects",
                            publicPath: "/img/projects/",
                        },
                    },
                }),
            },
        }),
    },
});
