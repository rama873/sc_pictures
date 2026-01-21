"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { Camera, Globe, Award, Users, ArrowRight } from "lucide-react";
import { stats, services } from "@/lib/utils";

const iconMap: { [key: string]: React.ReactNode } = {
    "Years Experience": <Camera size={28} />,
    "Countries Visited": <Globe size={28} />,
    "Species Captured": <Users size={28} />,
    "Awards Won": <Award size={28} />,
};

const timeline = [
    {
        year: "2010",
        title: "The Beginning",
        description:
            "Started my journey into wildlife photography in the forests of India, armed with my first DSLR camera.",
    },
    {
        year: "2014",
        title: "First International Expedition",
        description:
            "Traveled to Kenya's Masai Mara for my first African safari, capturing the great wildebeest migration.",
    },
    {
        year: "2017",
        title: "Conservation Focus",
        description:
            "Partnered with WWF to document endangered species, using photography as a tool for conservation awareness.",
    },
    {
        year: "2020",
        title: "Award Recognition",
        description:
            "Won Wildlife Photographer of the Year commendation and multiple international photography awards.",
    },
    {
        year: "2024",
        title: "Global Expeditions",
        description:
            "Expanded expeditions to all seven continents, documenting wildlife from Arctic to Antarctic.",
    },
];

export default function AboutPage() {
    const heroRef = useRef<HTMLDivElement>(null);
    const timelineRef = useRef<HTMLDivElement>(null);
    const isTimelineInView = useInView(timelineRef, { once: true, margin: "-100px" });

    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"],
    });

    const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <>
            {/* Hero Section */}
            <section ref={heroRef} className="relative h-[70vh] min-h-[500px] overflow-hidden">
                <motion.div style={{ y: heroY }} className="absolute inset-0">
                    <div
                        className="w-full h-full bg-cover bg-center"
                        style={{
                            backgroundImage: "url(/images/about-hero.jpg)",
                            backgroundColor: "var(--bg-card)",
                        }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-primary)]/60 via-[var(--bg-primary)]/40 to-[var(--bg-primary)]" />
                </motion.div>

                <motion.div
                    style={{ opacity: heroOpacity }}
                    className="relative z-10 h-full flex items-center justify-center"
                >
                    <div className="text-center px-6">
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="text-[var(--accent)] uppercase tracking-[0.2em] text-sm mb-4"
                        >
                            The Story Behind the Lens
                        </motion.p>
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="text-5xl md:text-7xl font-light text-[var(--text-primary)]"
                        >
                            About <span className="text-gradient">Me</span>
                        </motion.h1>
                    </div>
                </motion.div>
            </section>

            {/* Intro Section */}
            <section className="py-20 md:py-28">
                <div className="max-w-4xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center"
                    >
                        <h2 className="text-3xl md:text-4xl font-light text-[var(--text-primary)] mb-8 leading-relaxed">
                            &ldquo;I believe that every creature on this planet has a story worth
                            telling, and through my lens, I strive to be the narrator of these
                            untold tales.&rdquo;
                        </h2>
                        <div className="w-16 h-[1px] bg-[var(--accent)] mx-auto mb-8" />
                        <p className="text-[var(--text-secondary)] text-lg leading-relaxed">
                            My name is the photographer behind SC Pictures, and for over 15 years, I&apos;ve been documenting
                            the extraordinary lives of wildlife across the globe. From the
                            dense jungles of India to the vast African savannas, from the
                            frozen Arctic to the tropical rainforests — each expedition has
                            deepened my respect for nature and strengthened my commitment to
                            conservation through visual storytelling.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-[var(--bg-secondary)]">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="text-center"
                            >
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full glass mb-4 text-[var(--accent)]">
                                    {iconMap[stat.label]}
                                </div>
                                <div className="text-4xl font-light text-[var(--text-primary)] mb-2">
                                    {stat.value}
                                </div>
                                <div className="text-sm text-[var(--text-muted)] uppercase tracking-wider">
                                    {stat.label}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline Section */}
            <section ref={timelineRef} className="py-24 md:py-32">
                <div className="max-w-4xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={isTimelineInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >
                        <p className="text-[var(--accent)] uppercase tracking-[0.2em] text-sm mb-4">
                            My Journey
                        </p>
                        <h2 className="text-4xl md:text-5xl font-light text-[var(--text-primary)]">
                            The <span className="text-gradient">Timeline</span>
                        </h2>
                    </motion.div>

                    <div className="relative">
                        {/* Timeline Line */}
                        <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-[var(--border)] transform md:-translate-x-1/2" />

                        {timeline.map((item, index) => (
                            <motion.div
                                key={item.year}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                                animate={isTimelineInView ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
                                className={`relative flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 mb-12 ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                                    }`}
                            >
                                {/* Year Dot */}
                                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-[var(--accent)] rounded-full transform -translate-x-1.5 md:-translate-x-1/2 ring-4 ring-[var(--bg-primary)]" />

                                {/* Content */}
                                <div
                                    className={`pl-8 md:pl-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                                        }`}
                                >
                                    <span className="text-[var(--accent)] text-lg font-medium">
                                        {item.year}
                                    </span>
                                    <h3 className="text-xl text-[var(--text-primary)] mt-1 mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-[var(--text-secondary)]">
                                        {item.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-24 md:py-32 bg-[var(--bg-secondary)]">
                <div className="max-w-6xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >
                        <p className="text-[var(--accent)] uppercase tracking-[0.2em] text-sm mb-4">
                            What I Offer
                        </p>
                        <h2 className="text-4xl md:text-5xl font-light text-[var(--text-primary)]">
                            My <span className="text-gradient">Services</span>
                        </h2>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {services.map((service, index) => (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="glass rounded-xl p-8 hover:bg-[var(--accent)]/5 transition-colors group"
                            >
                                <h3 className="text-xl text-[var(--text-primary)] mb-3 group-hover:text-[var(--accent)] transition-colors">
                                    {service.title}
                                </h3>
                                <p className="text-[var(--text-secondary)] mb-4">
                                    {service.description}
                                </p>
                                <Link
                                    href={`/contact?service=${service.id}`}
                                    className="inline-flex items-center gap-2 text-[var(--accent)] text-sm uppercase tracking-wider group-hover:gap-3 transition-all"
                                >
                                    <span>Learn More</span>
                                    <ArrowRight size={16} />
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 md:py-32">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl md:text-4xl font-light text-[var(--text-primary)] mb-6">
                            Ready to capture your own wild moments?
                        </h2>
                        <p className="text-[var(--text-secondary)] mb-8 max-w-2xl mx-auto">
                            Whether you&apos;re interested in prints, joining an expedition, or
                            collaborating on a project, I&apos;d love to hear from you.
                        </p>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-3 px-8 py-4 bg-[var(--accent)] text-[var(--bg-primary)] font-medium uppercase tracking-wider rounded-full hover:bg-[var(--accent-hover)] transition-all duration-300 hover:shadow-[var(--shadow-glow)]"
                        >
                            <span>Get In Touch</span>
                            <ArrowRight size={18} />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </>
    );
}
