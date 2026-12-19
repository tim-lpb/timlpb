import type { MetadataRoute } from "next";

/** Served at /robots.txt. */
export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            disallow: ["/keystatic", "/api/"],
        },
        sitemap: "https://timlpb.com/sitemap.xml",
    };
}
