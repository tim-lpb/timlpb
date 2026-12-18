import {Metadata} from "next";
import Link from "next/link";

import {Section} from "@/components/ComponentsList";
import MarkdocContent from "@/components/MarkdocContent";
import {getAboutPage} from "@/lib/content";
import {FaGithub, FaInstagram, FaLinkedin} from "react-icons/fa";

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
                            <Link
                                href="https://www.instagram.com/timlpb_/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group -ml-1 p-2 inline-flex items-center"
                            >
                                <FaInstagram
                                    size={28}
                                    className="text-quarternary group-hover:text-primary select-none"
                                />
                            </Link>

                            <Link
                                href="https://www.linkedin.com/in/timlpb/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group -ml-1 p-2 inline-flex items-center"
                            >
                                <FaLinkedin
                                    size={28}
                                    className="text-quarternary group-hover:text-primary select-none"
                                />
                            </Link>

                            <Link
                                href="https://github.com/tim-lpb"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group -ml-1 p-2 inline-flex items-center"
                            >
                                <FaGithub
                                    size={28}
                                    className="text-quarternary group-hover:text-primary select-none"
                                />
                            </Link>
                        </Section>
                    </div>
                </div>
            </div>
        </>
    );
}
