import Link from "next/link";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

const socialLinks = [
    { href: "https://www.instagram.com/timlpb_/", label: "Instagram", Icon: FaInstagram },
    { href: "https://www.linkedin.com/in/timlpb/", label: "LinkedIn", Icon: FaLinkedin },
    { href: "https://github.com/tim-lpb", label: "GitHub", Icon: FaGithub },
];

/** Instagram, LinkedIn and GitHub icons. Edit the list above to change them everywhere. */
export default function SocialLinks() {
    return (
        <>
            {socialLinks.map(({ href, label, Icon }) => (
                <Link
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="group -ml-1 p-2 inline-flex items-center"
                >
                    <Icon
                        size={28}
                        className="text-quarternary group-hover:text-primary select-none"
                    />
                </Link>
            ))}
        </>
    );
}
