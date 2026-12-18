import {Metadata} from "next";

import {Section, ProjectCard} from "@/components/ComponentsList";
import {getProjects} from "@/lib/content";

export const metadata: Metadata = {
    title: "Projects",
    description: "Here I display some of the projects I worked on. I am always open to new opportunities and collaborations, so feel free to reach out if you want to connect or work on a project together!",
};

export default async function Projects() {
    const projects = await getProjects();

    return (
        <>
            <div className="flex flex-1 flex-col">
                <div className="flex-1 overflow-y-auto">
                    <div className="text-primary mx-auto flex max-w-2xl flex-1 flex-col gap-8 py-8 leading-[1.6] text-justify">
                        <Section className="gap-4">
                        <h1 className={"text-primary text-3xl font-semibold text-pretty"}>
                            My Projects
                        </h1>

                        <p className="text-secondary text-l font-normal text-pretty wrap-break-word hyphens-auto">
                            I am constantly working on new projects and updating existing ones.
                            Here is a selection of some of the projects I have worked on or am currently working on.
                            Feel free to reach out if you&apos;d like to learn more about any of them!
                        </p>
                        </Section>

                        <Section className="gap-8">
                            {/* Projects are managed in the CMS (/keystatic) and stored in content/projects */}
                            {projects.map((project) => (
                                <ProjectCard
                                    key={project.slug}
                                    href={`/projects/${project.slug}`}
                                    title={project.title}
                                    description={project.description}
                                    imageSrc={project.image}
                                    imageAlt={project.imageAlt}
                                />
                            ))}
                        </Section>
                    </div>
                </div>
            </div>
        </>
    );
}
