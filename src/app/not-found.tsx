import { Metadata } from "next";

import Header from "@/components/Header";
import { Section, InlineLink } from "@/components/ComponentsList";

export const metadata: Metadata = {
    title: "Page not found",
};

// Lives at the app root (not in the (site) group) so it also catches unknown URLs.
// It renders the header itself because the site layout doesn't wrap it.
export default function NotFound() {
    return (
        <>
            <Header />
            <main className="flex flex-1 flex-col">
                <div className="text-primary mx-auto flex max-w-2xl flex-1 flex-col gap-8 py-16 leading-[1.6] sm:py-32">
                    <Section className="gap-2">
                        <p className="text-tertiary text-sm">404</p>
                        <h1 className="text-5xl font-semibold text-pretty">Page not found</h1>
                        <p className="text-secondary text-2xl font-semibold text-pretty">
                            This page doesn&apos;t exist (anymore).
                        </p>
                    </Section>

                    <Section>
                        <p className="text-tertiary text-l">
                            <InlineLink href="/">← Back home</InlineLink>
                        </p>
                    </Section>
                </div>
            </main>
        </>
    );
}
