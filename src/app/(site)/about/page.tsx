import {Metadata} from "next";

import {Section} from "@/components/ComponentsList";
import MarkdocContent from "@/components/MarkdocContent";
import {getAboutPage} from "@/lib/content";
import SocialLinks from "@/components/SocialLinks";

export async function generateMetadata(): Promise<Metadata> {
    const about = await getAboutPage();
    return {
        title: "About me",
        description: about?.description || undefined,
    };
}

export default async function About() {
    const about = await getAboutPage();

    return (
        <>
            <div className="flex flex-1 flex-col">
                <div className="flex-1 overflow-y-auto">
                    <div className="text-primary mx-auto flex max-w-2xl flex-1 flex-col gap-8 py-8 leading-[1.6] text-justify">
                        <Section className="gap-4">
                            <h1 className={"text-primary text-3xl font-semibold text-pretty"}>
                                {about?.title ?? "About me"}
                            </h1>

                            {/* Text is managed in the CMS (/keystatic) and stored in content/pages/about.mdoc */}
                            {about && <MarkdocContent node={about.content} />}
                        </Section>

                        <Section className="flex-row gap-2">
                            <SocialLinks />
                        </Section>
                    </div>
                </div>
            </div>
        </>
    );
}
