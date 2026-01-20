import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import Link from "next/link";

const socialLinks = [
    { name: "Email", href: "mailto:hello@example.com", icon: Mail },
    { name: "GitHub", href: "https://github.com/adithyask", icon: Github },
    { name: "LinkedIn", href: "https://linkedin.com/in/adithyask", icon: Linkedin },
    { name: "Twitter", href: "https://twitter.com/adithyask", icon: Twitter },
];

export default function Footer() {
    return (
        <footer className="w-full py-6 mt-12 flex justify-center items-center pb-24 sm:pb-6">
            <div className="flex gap-6 items-center">
                {socialLinks.map((link) => {
                    const Icon = link.icon;
                    return (
                        <Link
                            key={link.name}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-neutral-500 hover:text-white transition-transform hover:scale-110"
                        >
                            <Icon className="w-5 h-5" />
                            <span className="sr-only">{link.name}</span>
                        </Link>
                    );
                })}
            </div>
        </footer>
    );
}
