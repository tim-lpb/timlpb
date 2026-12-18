import {Metadata} from "next";
import {notFound} from "next/navigation";

import {Section} from "@/components/ComponentsList";
import MarkdocContent from "@/components/MarkdocContent";
import {getProject, getProjects} from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
    const projects = await getProjects();
    return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const project = await getProject(slug);
    if (!project) return {};

    return {
        title: project.title,
        description: project.description || undefined,
    };
}

export default async function Project({ params }: Props) {
    const { slug } = await params;
    const project = await getProject(slug);
    if (!project) notFound();

    return (
        <>
            <div className="flex flex-1 flex-col">
                <div className="flex-1 overflow-y-auto">
                    <div className="text-primary mx-auto flex max-w-2xl flex-1 flex-col gap-8 py-8 leading-[1.6] text-justify">
                        <Section className="gap-4">
                            <h1 className={"text-primary text-3xl font-semibold text-pretty"}>
                                {project.title}
                            </h1>

                            <MarkdocContent node={project.content} />
                        </Section>
                    </div>
                </div>
            </div>
        </>
    );
}
