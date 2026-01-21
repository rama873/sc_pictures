"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, MapPin } from "lucide-react";

interface Photo {
    id: number;
    src: string;
    title: string;
    category: string;
    location: string;
    description: string;
}

interface LightboxProps {
    photos: Photo[];
    selectedPhoto: Photo | null;
    onClose: () => void;
    onNavigate: (photo: Photo) => void;
}

export default function Lightbox({
    photos,
    selectedPhoto,
    onClose,
    onNavigate,
}: LightboxProps) {
    const currentIndex = selectedPhoto
        ? photos.findIndex((p) => p.id === selectedPhoto.id)
        : -1;

    const goToPrevious = useCallback(() => {
        if (currentIndex > 0) {
            onNavigate(photos[currentIndex - 1]);
        }
    }, [currentIndex, photos, onNavigate]);

    const goToNext = useCallback(() => {
        if (currentIndex < photos.length - 1) {
            onNavigate(photos[currentIndex + 1]);
        }
    }, [currentIndex, photos, onNavigate]);

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (!selectedPhoto) return;

            switch (e.key) {
                case "Escape":
                    onClose();
                    break;
                case "ArrowLeft":
                    goToPrevious();
                    break;
                case "ArrowRight":
                    goToNext();
                    break;
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [selectedPhoto, onClose, goToPrevious, goToNext]);

    // Prevent body scroll when open
    useEffect(() => {
        if (selectedPhoto) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [selectedPhoto]);

    return (
        <AnimatePresence>
            {selectedPhoto && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center"
                >
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-[var(--bg-primary)]/95 backdrop-blur-xl"
                        onClick={onClose}
                    />

                    {/* Close Button */}
                    <motion.button
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        transition={{ delay: 0.2 }}
                        onClick={onClose}
                        className="absolute top-6 right-6 z-10 p-3 rounded-full glass hover:bg-[var(--accent)]/10 transition-colors"
                        aria-label="Close lightbox"
                    >
                        <X size={24} className="text-[var(--text-primary)]" />
                    </motion.button>

                    {/* Navigation Buttons */}
                    {currentIndex > 0 && (
                        <motion.button
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ delay: 0.2 }}
                            onClick={goToPrevious}
                            className="absolute left-4 md:left-8 z-10 p-3 rounded-full glass hover:bg-[var(--accent)]/10 transition-colors"
                            aria-label="Previous image"
                        >
                            <ChevronLeft size={24} className="text-[var(--text-primary)]" />
                        </motion.button>
                    )}

                    {currentIndex < photos.length - 1 && (
                        <motion.button
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ delay: 0.2 }}
                            onClick={goToNext}
                            className="absolute right-4 md:right-8 z-10 p-3 rounded-full glass hover:bg-[var(--accent)]/10 transition-colors"
                            aria-label="Next image"
                        >
                            <ChevronRight size={24} className="text-[var(--text-primary)]" />
                        </motion.button>
                    )}

                    {/* Image Container */}
                    <motion.div
                        key={selectedPhoto.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="relative z-10 max-w-[90vw] max-h-[85vh] flex flex-col"
                    >
                        {/* Image */}
                        <div className="relative flex-1 flex items-center justify-center">
                            <motion.img
                                key={selectedPhoto.src}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.3 }}
                                src={selectedPhoto.src}
                                alt={selectedPhoto.title}
                                className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-2xl"
                                style={{ backgroundColor: "var(--bg-card)" }}
                            />
                        </div>

                        {/* Image Info */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="mt-6 text-center"
                        >
                            <h2 className="text-2xl font-light text-[var(--text-primary)] mb-2">
                                {selectedPhoto.title}
                            </h2>
                            <div className="flex items-center justify-center gap-2 text-[var(--text-secondary)] mb-2">
                                <MapPin size={16} className="text-[var(--accent)]" />
                                <span>{selectedPhoto.location}</span>
                            </div>
                            <p className="text-[var(--text-muted)] max-w-md mx-auto">
                                {selectedPhoto.description}
                            </p>

                            {/* Image Counter */}
                            <div className="mt-4 text-sm text-[var(--text-muted)]">
                                {currentIndex + 1} / {photos.length}
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Thumbnail Strip (optional on larger screens) */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden xl:flex gap-2"
                    >
                        {photos.slice(0, 8).map((photo, index) => (
                            <button
                                key={photo.id}
                                onClick={() => onNavigate(photo)}
                                className={`w-12 h-12 rounded-md overflow-hidden transition-all duration-300 ${selectedPhoto.id === photo.id
                                        ? "ring-2 ring-[var(--accent)] opacity-100"
                                        : "opacity-50 hover:opacity-80"
                                    }`}
                            >
                                <div
                                    className="w-full h-full bg-cover bg-center"
                                    style={{
                                        backgroundImage: `url(${photo.src})`,
                                        backgroundColor: "var(--bg-card)",
                                    }}
                                />
                            </button>
                        ))}
                        {photos.length > 8 && (
                            <div className="w-12 h-12 rounded-md glass flex items-center justify-center text-xs text-[var(--text-muted)]">
                                +{photos.length - 8}
                            </div>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
