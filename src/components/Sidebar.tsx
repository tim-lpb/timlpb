"use client";

import Link from "next/link";
import {Section} from "@/components/ComponentsList";
import SocialLinks from "@/components/SocialLinks";

interface SidebarProps {
    open: boolean;
    setOpen: (value: boolean) => void;
}

export default function Sidebar({ open, setOpen }: SidebarProps) {
    return (
        <>
            <nav
                id="sidebar"
                aria-label="Main menu"
                inert={!open}
                className={`fixed top-0 left-0 h-full w-80 bg-white shadow-md z-40 transform transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
            >
                <div className="p-6 pt-20 flex h-full flex-col gap-6">

                    <Section>
                        <Link
                            href="/"
                            onClick={() => setOpen(false)}
                            className="text-2xl font-semibold text-pretty text-quarternary hover:text-primary transition">
                            Home
                        </Link>
                        <Link
                            href="/about"
                            onClick={() => setOpen(false)}
                            className="text-2xl font-semibold text-pretty text-quarternary hover:text-primary transition">
                            About
                        </Link>
                        <Link
                            href="/projects"
                            onClick={() => setOpen(false)}
                            className="text-2xl font-semibold text-pretty text-quarternary hover:text-primary transition">
                            Projects
                        </Link>
                        <Link
                            href="/blog"
                            onClick={() => setOpen(false)}
                            className="text-2xl font-semibold text-pretty text-quarternary hover:text-primary transition">
                            Blog
                        </Link>
                    </Section>

                    {/* mt-auto pushes the icons to the bottom of the sidebar */}
                    <Section className="mt-auto flex-row">
                        <SocialLinks />
                    </Section>
                </div>
            </nav>

            {open && (
                <div
                    className="fixed inset-0 backdrop-blur-sm z-30 bg-white/10"
                    onClick={() => setOpen(false)}
                />
            )}
        </>
    );
}