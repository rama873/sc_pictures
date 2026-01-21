"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Camera, Instagram, Twitter, Youtube, Mail } from "lucide-react";

const socialLinks = [
    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
    { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
    { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
    { icon: Mail, href: "mailto:hello@scpictures.com", label: "Email" },
];

const footerLinks = {
    explore: [
        { label: "Gallery", href: "/gallery" },
        { label: "About", href: "/about" },
        { label: "Contact", href: "/contact" },
    ],
    services: [
        { label: "Fine Art Prints", href: "/contact?service=prints" },
        { label: "Safari Sessions", href: "/contact?service=sessions" },
        { label: "Image Licensing", href: "/contact?service=licensing" },
        { label: "Workshops", href: "/contact?service=workshops" },
    ],
};

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-[var(--bg-primary)] border-t border-[var(--border)]">
            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <Link href="/" className="inline-flex items-center gap-3 mb-6">
                            <Camera
                                className="w-8 h-8 text-[var(--accent)]"
                                strokeWidth={1.5}
                            />
                            <span className="text-xl font-light tracking-wide">
                                <span className="text-[var(--text-primary)]">SC</span>
                                <span className="text-[var(--accent)]">Pictures</span>
                            </span>
                        </Link>
                        <p className="text-[var(--text-secondary)] max-w-md mb-8">
                            Capturing the raw beauty of wildlife and nature through the lens.
                            Every photograph tells a story of survival, grace, and the
                            magnificent diversity of our planet.
                        </p>

                        {/* Social Links */}
                        <div className="flex items-center gap-3">
                            {socialLinks.map((social) => (
                                <motion.a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="p-3 rounded-full glass hover:bg-[var(--accent)]/10 transition-colors"
                                    aria-label={social.label}
                                >
                                    <social.icon size={18} className="text-[var(--text-secondary)] hover:text-[var(--accent)]" />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Explore Links */}
                    <div>
                        <h3 className="text-[var(--text-primary)] font-medium mb-6 uppercase tracking-wider text-sm">
                            Explore
                        </h3>
                        <ul className="space-y-3">
                            {footerLinks.explore.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services Links */}
                    <div>
                        <h3 className="text-[var(--text-primary)] font-medium mb-6 uppercase tracking-wider text-sm">
                            Services
                        </h3>
                        <ul className="space-y-3">
                            {footerLinks.services.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-[var(--border)]">
                <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-[var(--text-muted)] text-sm">
                        © {currentYear} SC Pictures. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6 text-sm text-[var(--text-muted)]">
                        <Link href="/privacy" className="hover:text-[var(--accent)] transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className="hover:text-[var(--accent)] transition-colors">
                            Terms of Use
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
