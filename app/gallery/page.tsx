"use client";

import { motion } from "framer-motion";
import GalleryGrid from "@/components/gallery-grid";

export default function GalleryPage() {
    return (
        <>
            {/* Page Header */}
            <section className="pt-32 pb-16 md:pt-40 md:pb-20">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center"
                    >
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="text-[var(--accent)] uppercase tracking-[0.2em] text-sm mb-4"
                        >
                            Portfolio
                        </motion.p>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="text-4xl md:text-6xl font-light text-[var(--text-primary)] mb-6"
                        >
                            My <span className="text-gradient">Gallery</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="text-[var(--text-secondary)] max-w-2xl mx-auto text-lg"
                        >
                            Explore my collection of wildlife and nature photography from
                            expeditions across the globe. Each image captures a moment in the
                            wild that tells its own unique story.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            {/* Gallery */}
            <section className="pb-24 md:pb-32">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <GalleryGrid showFilters={true} />
                    </motion.div>
                </div>
            </section>
        </>
    );
}
