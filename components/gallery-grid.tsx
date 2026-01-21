"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Maximize2 } from "lucide-react";
import { cn, samplePhotos, categories } from "@/lib/utils";
import Lightbox from "./lightbox";

interface Photo {
    id: number;
    src: string;
    title: string;
    category: string;
    location: string;
    description: string;
}

interface GalleryGridProps {
    photos?: Photo[];
    showFilters?: boolean;
    limit?: number;
}

export default function GalleryGrid({
    photos = samplePhotos,
    showFilters = true,
    limit,
}: GalleryGridProps) {
    const [activeCategory, setActiveCategory] = useState("all");
    const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
    const [hoveredId, setHoveredId] = useState<number | null>(null);

    const filteredPhotos = photos.filter(
        (photo) => activeCategory === "all" || photo.category === activeCategory
    );

    const displayPhotos = limit ? filteredPhotos.slice(0, limit) : filteredPhotos;

    // Masonry-like column assignment
    const getColumnClass = (index: number) => {
        const pattern = [
            "col-span-1 row-span-1",
            "col-span-1 row-span-2",
            "col-span-1 row-span-1",
            "col-span-2 row-span-1",
            "col-span-1 row-span-1",
            "col-span-1 row-span-2",
        ];
        return pattern[index % pattern.length];
    };

    return (
        <>
            {/* Category Filters */}
            {showFilters && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-wrap justify-center gap-2 mb-12"
                >
                    {categories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => setActiveCategory(category.id)}
                            className={cn(
                                "px-6 py-2.5 text-sm uppercase tracking-wider rounded-full transition-all duration-300",
                                activeCategory === category.id
                                    ? "bg-[var(--accent)] text-[var(--bg-primary)]"
                                    : "border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                            )}
                        >
                            {category.label}
                        </button>
                    ))}
                </motion.div>
            )}

            {/* Photo Grid */}
            <motion.div
                layout
                className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[250px]"
            >
                <AnimatePresence mode="popLayout">
                    {displayPhotos.map((photo, index) => (
                        <motion.div
                            key={photo.id}
                            layout
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.05,
                            }}
                            className={cn(
                                "relative group cursor-pointer overflow-hidden rounded-lg",
                                getColumnClass(index)
                            )}
                            onMouseEnter={() => setHoveredId(photo.id)}
                            onMouseLeave={() => setHoveredId(null)}
                            onClick={() => setSelectedPhoto(photo)}
                        >
                            {/* Image */}
                            <motion.div
                                className="absolute inset-0 bg-[var(--bg-card)]"
                                animate={{
                                    scale: hoveredId === photo.id ? 1.1 : 1,
                                }}
                                transition={{ duration: 0.6, ease: "easeOut" }}
                            >
                                <div
                                    className="w-full h-full bg-cover bg-center"
                                    style={{
                                        backgroundImage: `url(${photo.src})`,
                                        backgroundColor: "var(--bg-card)",
                                    }}
                                />
                            </motion.div>

                            {/* Gradient Overlay */}
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-transparent to-transparent"
                                initial={{ opacity: 0.4 }}
                                animate={{
                                    opacity: hoveredId === photo.id ? 0.9 : 0.4,
                                }}
                                transition={{ duration: 0.3 }}
                            />

                            {/* Content Overlay */}
                            <div className="absolute inset-0 p-4 flex flex-col justify-end">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{
                                        opacity: hoveredId === photo.id ? 1 : 0,
                                        y: hoveredId === photo.id ? 0 : 20,
                                    }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <h3 className="text-lg font-medium text-[var(--text-primary)] mb-1">
                                        {photo.title}
                                    </h3>
                                    <div className="flex items-center gap-1 text-sm text-[var(--text-secondary)]">
                                        <MapPin size={14} />
                                        <span>{photo.location}</span>
                                    </div>
                                </motion.div>

                                {/* Expand Icon */}
                                <motion.div
                                    className="absolute top-4 right-4"
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    animate={{
                                        opacity: hoveredId === photo.id ? 1 : 0,
                                        scale: hoveredId === photo.id ? 1 : 0.5,
                                    }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <div className="p-2 rounded-full bg-[var(--bg-primary)]/80 backdrop-blur-sm">
                                        <Maximize2 size={16} className="text-[var(--accent)]" />
                                    </div>
                                </motion.div>
                            </div>

                            {/* Decorative Border on Hover */}
                            <motion.div
                                className="absolute inset-0 border-2 border-[var(--accent)] rounded-lg pointer-events-none"
                                initial={{ opacity: 0 }}
                                animate={{
                                    opacity: hoveredId === photo.id ? 1 : 0,
                                }}
                                transition={{ duration: 0.3 }}
                            />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            {/* Lightbox */}
            <Lightbox
                photos={displayPhotos}
                selectedPhoto={selectedPhoto}
                onClose={() => setSelectedPhoto(null)}
                onNavigate={setSelectedPhoto}
            />
        </>
    );
}
