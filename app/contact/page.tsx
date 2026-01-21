"use client";

import { motion } from "framer-motion";
import ContactForm from "@/components/contact-form";

export default function ContactPage() {
    return (
        <>
            {/* Page Header */}
            <section className="pt-32 pb-8 md:pt-40 md:pb-12">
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
                            Contact
                        </motion.p>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="text-4xl md:text-6xl font-light text-[var(--text-primary)] mb-6"
                        >
                            Let&apos;s <span className="text-gradient">Connect</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="text-[var(--text-secondary)] max-w-2xl mx-auto text-lg"
                        >
                            Have a project in mind or want to book a session?
                            I&apos;m always excited to discuss new opportunities and collaborations.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            {/* Contact Form Section */}
            <ContactForm />
        </>
    );
}
