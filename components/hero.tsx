"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Link from "next/link";

interface HeroProps {
    title?: string;
    subtitle?: string;
    backgroundImage?: string;
    showScrollIndicator?: boolean;
}

export default function Hero({
    title = "Capturing the Wild",
    subtitle = "Nature & Wildlife Photography",
    backgroundImage = "/images/hero-bg.jpg",
    showScrollIndicator = true,
}: HeroProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

    const textVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: 0.3 + i * 0.2,
                duration: 0.8,
                ease: [0.25, 0.46, 0.45, 0.94],
            },
        }),
    };

    return (
        <section
            ref={containerRef}
            className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden"
        >
            {/* Background Image with Parallax */}
            <motion.div
                style={{ y, scale }}
                className="absolute inset-0 z-0"
            >
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: `url(${backgroundImage})`,
                    }}
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-primary)]/60 via-[var(--bg-primary)]/40 to-[var(--bg-primary)]" />
                {/* Vignette Effect */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_var(--bg-primary)_100%)] opacity-50" />
            </motion.div>

            {/* Content */}
            <motion.div
                style={{ opacity }}
                className="relative z-10 text-center px-6 max-w-4xl mx-auto"
            >
                {/* Subtitle */}
                <motion.p
                    custom={0}
                    variants={textVariants}
                    initial="hidden"
                    animate="visible"
                    className="text-[var(--accent)] uppercase tracking-[0.3em] text-sm md:text-base mb-6"
                >
                    {subtitle}
                </motion.p>

                {/* Title */}
                <motion.h1
                    custom={1}
                    variants={textVariants}
                    initial="hidden"
                    animate="visible"
                    className="text-5xl md:text-7xl lg:text-8xl font-light text-[var(--text-primary)] mb-8"
                >
                    {title.split(" ").map((word, index) => (
                        <span key={index}>
                            {index === 1 ? (
                                <span className="text-gradient font-normal">{word}</span>
                            ) : (
                                word
                            )}{" "}
                        </span>
                    ))}
                </motion.h1>

                {/* Tagline */}
                <motion.p
                    custom={2}
                    variants={textVariants}
                    initial="hidden"
                    animate="visible"
                    className="text-lg md:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto mb-12"
                >
                    Through my lens, I seek the untold stories of the wild — moments of
                    raw beauty, power, and grace that remind us of nature&apos;s magnificence.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    custom={3}
                    variants={textVariants}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                    <Link
                        href="/gallery"
                        className="px-8 py-3.5 bg-[var(--accent)] text-[var(--bg-primary)] font-medium uppercase tracking-wider rounded-full hover:bg-[var(--accent-hover)] transition-all duration-300 hover:shadow-[var(--shadow-glow)]"
                    >
                        View Gallery
                    </Link>
                    <Link
                        href="/about"
                        className="px-8 py-3.5 border border-[var(--border-hover)] text-[var(--text-primary)] font-medium uppercase tracking-wider rounded-full hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-300"
                    >
                        My Story
                    </Link>
                </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            {showScrollIndicator && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5, duration: 0.8 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
                >
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="flex flex-col items-center gap-2 text-[var(--text-muted)]"
                    >
                        <span className="text-xs uppercase tracking-widest">Scroll</span>
                        <ChevronDown size={20} />
                    </motion.div>
                </motion.div>
            )}

            {/* Decorative Elements */}
            <div className="absolute top-1/2 left-8 -translate-y-1/2 hidden lg:block">
                <motion.div
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="w-[1px] h-32 bg-gradient-to-b from-transparent via-[var(--accent)] to-transparent"
                />
            </div>
            <div className="absolute top-1/2 right-8 -translate-y-1/2 hidden lg:block">
                <motion.div
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: 1.2, duration: 1 }}
                    className="w-[1px] h-32 bg-gradient-to-b from-transparent via-[var(--accent)] to-transparent"
                />
            </div>
        </section>
    );
}
