import Image from "next/image";

import {Section} from "@/components/ComponentsList";
import SocialLinks from "@/components/SocialLinks";

export default function Home() {
    return (
        <>
            <div className="flex flex-1 flex-col">
                <div className="flex-1 overflow-y-auto">
                    <div className="text-primary mx-auto flex max-w-2xl flex-1 flex-col gap-16 py-16 leading-[1.6] sm:py-32">
                        <Section className="gap-2">
                            <div className="flex gap-6 items-center">
                                <div className="shrink-0">
                                    <Image
                                        src="/img/avatar.jpeg"
                                        alt="Avatar of Tim"
                                        width={100}
                                        height={100}
                                        draggable={false}
                                        className="mb-8 rounded-full select-none"
                                    />
                                </div>

                                <h1 className="text-5xl font-semibold text-pretty mb-8">
                                    Hi, I&apos;m Tim!
                                </h1>
                            </div>

                            <p className="text-secondary text-2xl font-semibold text-pretty">
                                I&apos;m trying to learn and build cool things. Currently working on this portfolio.
                            </p>
                        </Section>

                        <Section className="flex-row">
                            <SocialLinks />
                        </Section>
                    </div>
                </div>
            </div>
        </>
    );
}