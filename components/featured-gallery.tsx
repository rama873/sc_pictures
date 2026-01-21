"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import GalleryGrid from "./gallery-grid";

export default function FeaturedGallery() {
    const containerRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(containerRef, { once: true, margin: "-100px" });

    return (
        <section ref={containerRef} className="py-24 md:py-32">
            <div className="max-w-7xl mx-auto px-6">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <p className="text-[var(--accent)] uppercase tracking-[0.2em] text-sm mb-4">
                        Portfolio
                    </p>
                    <h2 className="text-4xl md:text-5xl font-light text-[var(--text-primary)] mb-6">
                        Featured <span className="text-gradient">Work</span>
                    </h2>
                    <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
                        A curated selection of my finest wildlife and nature photography from
                        expeditions around the world.
                    </p>
                </motion.div>

                {/* Gallery Grid - Limited to 8 items */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <GalleryGrid showFilters={false} limit={8} />
                </motion.div>

                {/* View All Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="text-center mt-12"
                >
                    <Link
                        href="/gallery"
                        className="inline-flex items-center gap-3 px-8 py-3.5 border border-[var(--border-hover)] text-[var(--text-primary)] font-medium uppercase tracking-wider rounded-full hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-300 group"
                    >
                        <span>View All Work</span>
                        <ArrowRight
                            size={18}
                            className="group-hover:translate-x-1 transition-transform"
                        />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
