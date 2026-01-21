"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Camera, Globe, Award, Users } from "lucide-react";
import { stats } from "@/lib/utils";
import Link from "next/link";

const iconMap: { [key: string]: React.ReactNode } = {
    "Years Experience": <Camera size={24} />,
    "Countries Visited": <Globe size={24} />,
    "Species Captured": <Users size={24} />,
    "Awards Won": <Award size={24} />,
};

export default function AboutSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(containerRef, { once: true, margin: "-100px" });

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const imageY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

    return (
        <section
            ref={containerRef}
            className="relative py-24 md:py-32 overflow-hidden"
        >
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-[var(--bg-secondary)] -skew-x-12 origin-top-right hidden lg:block" />

            <div className="max-w-7xl mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Image Side */}
                    <motion.div
                        style={{ y: imageY }}
                        className="relative order-2 lg:order-1"
                    >
                        {/* Main Image */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ duration: 0.8 }}
                            className="relative z-10 rounded-2xl overflow-hidden aspect-[4/5]"
                        >
                            <div
                                className="w-full h-full bg-cover bg-center"
                                style={{
                                    backgroundImage: "url(/images/about-photographer.jpg)",
                                    backgroundColor: "var(--bg-card)",
                                }}
                            />
                            {/* Gradient overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)]/60 to-transparent" />
                        </motion.div>

                        {/* Decorative Frame */}
                        <motion.div
                            initial={{ opacity: 0, x: -20, y: 20 }}
                            animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="absolute -bottom-6 -right-6 w-full h-full border-2 border-[var(--accent)] rounded-2xl -z-10"
                        />

                        {/* Floating Badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ duration: 0.5, delay: 0.6, type: "spring" }}
                            className="absolute -top-4 -left-4 glass rounded-xl p-4 z-20"
                        >
                            <div className="text-3xl font-light text-[var(--accent)]">15+</div>
                            <div className="text-xs text-[var(--text-secondary)] uppercase tracking-wider">
                                Years in Wild
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Content Side */}
                    <div className="relative z-10 order-1 lg:order-2">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6 }}
                        >
                            <p className="text-[var(--accent)] uppercase tracking-[0.2em] text-sm mb-4">
                                About the Photographer
                            </p>
                            <h2 className="text-4xl md:text-5xl font-light text-[var(--text-primary)] mb-6">
                                Chasing Light,{" "}
                                <span className="text-gradient">Capturing Moments</span>
                            </h2>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="space-y-4 mb-8"
                        >
                            <p className="text-[var(--text-secondary)] text-lg">
                                For over 15 years, I&apos;ve been venturing into the world&apos;s most
                                remote wilderness areas, driven by a deep passion for wildlife
                                and a commitment to conservation through visual storytelling.
                            </p>
                            <p className="text-[var(--text-secondary)]">
                                My journey has taken me from the dense jungles of India to the
                                vast savannas of Africa, from the frozen Arctic tundra to the
                                lush rainforests of South America. Each expedition is an
                                opportunity to document the incredible diversity of life on
                                our planet and share these stories with the world.
                            </p>
                            <p className="text-[var(--text-secondary)]">
                                I believe that photography is a powerful tool for conservation.
                                Every image I capture is an invitation to appreciate, protect,
                                and preserve the natural world for future generations.
                            </p>
                        </motion.div>

                        {/* CTA */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.3 }}
                        >
                            <Link
                                href="/about"
                                className="inline-flex items-center gap-2 text-[var(--accent)] hover:gap-4 transition-all duration-300"
                            >
                                <span className="uppercase tracking-wider text-sm">Read My Full Story</span>
                                <span>→</span>
                            </Link>
                        </motion.div>

                        {/* Stats */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-12 border-t border-[var(--border)]"
                        >
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                                    className="text-center lg:text-left"
                                >
                                    <div className="text-[var(--accent)] mb-2">
                                        {iconMap[stat.label]}
                                    </div>
                                    <div className="text-3xl font-light text-[var(--text-primary)]">
                                        {stat.value}
                                    </div>
                                    <div className="text-xs text-[var(--text-muted)] uppercase tracking-wider">
                                        {stat.label}
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
