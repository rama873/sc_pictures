"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Send, Mail, Phone, MapPin, Calendar, CheckCircle } from "lucide-react";
import { services } from "@/lib/utils";

interface FormData {
    name: string;
    email: string;
    service: string;
    date: string;
    message: string;
}

export default function ContactForm() {
    const formRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(formRef, { once: true, margin: "-100px" });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [formData, setFormData] = useState<FormData>({
        name: "",
        email: "",
        service: "",
        date: "",
        message: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        await new Promise((resolve) => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setIsSubmitted(true);
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    return (
        <section className="py-24 md:py-32 bg-[var(--bg-secondary)]" ref={formRef}>
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16">
                    {/* Left Side - Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6 }}
                    >
                        <p className="text-[var(--accent)] uppercase tracking-[0.2em] text-sm mb-4">
                            Get In Touch
                        </p>
                        <h2 className="text-4xl md:text-5xl font-light text-[var(--text-primary)] mb-6">
                            Let&apos;s Create{" "}
                            <span className="text-gradient">Something Wild</span>
                        </h2>
                        <p className="text-[var(--text-secondary)] text-lg mb-12">
                            Whether you&apos;re interested in purchasing prints, booking a
                            photography session, or licensing images, I&apos;d love to hear from you.
                        </p>

                        {/* Contact Info */}
                        <div className="space-y-6 mb-12">
                            <motion.a
                                href="mailto:hello@scpictures.com"
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                className="flex items-center gap-4 group"
                            >
                                <div className="p-3 rounded-full glass group-hover:bg-[var(--accent)]/10 transition-colors">
                                    <Mail size={20} className="text-[var(--accent)]" />
                                </div>
                                <div>
                                    <div className="text-sm text-[var(--text-muted)] uppercase tracking-wider">
                                        Email
                                    </div>
                                    <div className="text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                                        hello@scpictures.com
                                    </div>
                                </div>
                            </motion.a>

                            <motion.a
                                href="tel:+1234567890"
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: 0.3 }}
                                className="flex items-center gap-4 group"
                            >
                                <div className="p-3 rounded-full glass group-hover:bg-[var(--accent)]/10 transition-colors">
                                    <Phone size={20} className="text-[var(--accent)]" />
                                </div>
                                <div>
                                    <div className="text-sm text-[var(--text-muted)] uppercase tracking-wider">
                                        Phone
                                    </div>
                                    <div className="text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                                        +1 (234) 567-890
                                    </div>
                                </div>
                            </motion.a>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: 0.4 }}
                                className="flex items-center gap-4"
                            >
                                <div className="p-3 rounded-full glass">
                                    <MapPin size={20} className="text-[var(--accent)]" />
                                </div>
                                <div>
                                    <div className="text-sm text-[var(--text-muted)] uppercase tracking-wider">
                                        Based In
                                    </div>
                                    <div className="text-[var(--text-primary)]">
                                        Mumbai, India (Available Worldwide)
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        {/* Services Quick List */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: 0.5 }}
                        >
                            <h3 className="text-lg font-medium text-[var(--text-primary)] mb-4">
                                Services Offered
                            </h3>
                            <div className="grid grid-cols-2 gap-3">
                                {services.map((service) => (
                                    <div
                                        key={service.id}
                                        className="flex items-center gap-2 text-[var(--text-secondary)]"
                                    >
                                        <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                                        <span className="text-sm">{service.title}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right Side - Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="glass rounded-2xl p-8 md:p-10">
                            {isSubmitted ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-12"
                                >
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: "spring", delay: 0.2 }}
                                        className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--forest)]/20 mb-6"
                                    >
                                        <CheckCircle size={32} className="text-[var(--forest-light)]" />
                                    </motion.div>
                                    <h3 className="text-2xl font-light text-[var(--text-primary)] mb-3">
                                        Message Sent!
                                    </h3>
                                    <p className="text-[var(--text-secondary)]">
                                        Thank you for reaching out. I&apos;ll get back to you within 24-48 hours.
                                    </p>
                                    <button
                                        onClick={() => {
                                            setIsSubmitted(false);
                                            setFormData({ name: "", email: "", service: "", date: "", message: "" });
                                        }}
                                        className="mt-6 text-[var(--accent)] hover:underline"
                                    >
                                        Send another message
                                    </button>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {/* Name */}
                                    <div className="relative">
                                        <input
                                            type="text"
                                            name="name"
                                            id="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            placeholder=" "
                                            className="peer w-full px-4 py-4 bg-[var(--bg-primary)] border border-[var(--border)] rounded-lg text-[var(--text-primary)] placeholder-transparent focus:outline-none focus:border-[var(--accent)] transition-colors"
                                        />
                                        <label
                                            htmlFor="name"
                                            className="absolute left-4 top-4 text-[var(--text-muted)] transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-[var(--accent)] peer-focus:bg-[var(--bg-card)] peer-focus:px-1 peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-[var(--bg-card)] peer-[:not(:placeholder-shown)]:px-1"
                                        >
                                            Your Name
                                        </label>
                                    </div>

                                    {/* Email */}
                                    <div className="relative">
                                        <input
                                            type="email"
                                            name="email"
                                            id="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            placeholder=" "
                                            className="peer w-full px-4 py-4 bg-[var(--bg-primary)] border border-[var(--border)] rounded-lg text-[var(--text-primary)] placeholder-transparent focus:outline-none focus:border-[var(--accent)] transition-colors"
                                        />
                                        <label
                                            htmlFor="email"
                                            className="absolute left-4 top-4 text-[var(--text-muted)] transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-[var(--accent)] peer-focus:bg-[var(--bg-card)] peer-focus:px-1 peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-[var(--bg-card)] peer-[:not(:placeholder-shown)]:px-1"
                                        >
                                            Email Address
                                        </label>
                                    </div>

                                    {/* Service Selection */}
                                    <div className="relative">
                                        <select
                                            name="service"
                                            id="service"
                                            value={formData.service}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-4 bg-[var(--bg-primary)] border border-[var(--border)] rounded-lg text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] transition-colors appearance-none cursor-pointer"
                                        >
                                            <option value="">Select a Service</option>
                                            {services.map((service) => (
                                                <option key={service.id} value={service.id}>
                                                    {service.title}
                                                </option>
                                            ))}
                                        </select>
                                        <Calendar
                                            size={18}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none"
                                        />
                                    </div>

                                    {/* Preferred Date */}
                                    <div className="relative">
                                        <input
                                            type="date"
                                            name="date"
                                            id="date"
                                            value={formData.date}
                                            onChange={handleChange}
                                            className="w-full px-4 py-4 bg-[var(--bg-primary)] border border-[var(--border)] rounded-lg text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                                        />
                                        <label className="absolute -top-2.5 left-4 text-xs text-[var(--text-muted)] bg-[var(--bg-card)] px-1">
                                            Preferred Date (Optional)
                                        </label>
                                    </div>

                                    {/* Message */}
                                    <div className="relative">
                                        <textarea
                                            name="message"
                                            id="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows={4}
                                            placeholder=" "
                                            className="peer w-full px-4 py-4 bg-[var(--bg-primary)] border border-[var(--border)] rounded-lg text-[var(--text-primary)] placeholder-transparent focus:outline-none focus:border-[var(--accent)] transition-colors resize-none"
                                        />
                                        <label
                                            htmlFor="message"
                                            className="absolute left-4 top-4 text-[var(--text-muted)] transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-[var(--accent)] peer-focus:bg-[var(--bg-card)] peer-focus:px-1 peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-[var(--bg-card)] peer-[:not(:placeholder-shown)]:px-1"
                                        >
                                            Your Message
                                        </label>
                                        <div className="absolute bottom-3 right-3 text-xs text-[var(--text-muted)]">
                                            {formData.message.length}/500
                                        </div>
                                    </div>

                                    {/* Submit Button */}
                                    <motion.button
                                        type="submit"
                                        disabled={isSubmitting}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="w-full py-4 bg-[var(--accent)] text-[var(--bg-primary)] font-medium uppercase tracking-wider rounded-lg hover:bg-[var(--accent-hover)] transition-all duration-300 hover:shadow-[var(--shadow-glow)] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <motion.div
                                                    animate={{ rotate: 360 }}
                                                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                                    className="w-5 h-5 border-2 border-[var(--bg-primary)] border-t-transparent rounded-full"
                                                />
                                                <span>Sending...</span>
                                            </>
                                        ) : (
                                            <>
                                                <Send size={18} />
                                                <span>Send Message</span>
                                            </>
                                        )}
                                    </motion.button>
                                </form>
                            )}
                        </div>

                        {/* Decorative Element */}
                        <div className="absolute -bottom-4 -right-4 w-full h-full border border-[var(--accent)]/30 rounded-2xl -z-10" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
