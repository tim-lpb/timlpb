import { notFound } from "next/navigation";
import KeystaticApp from "./keystatic";
import { isAdminEnabled } from "@/lib/content";

export const metadata = {
    title: "CMS",
    robots: { index: false, follow: false },
};

export default function Layout() {
    if (!isAdminEnabled()) notFound();
    return <KeystaticApp />;
}
