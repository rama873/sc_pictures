import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
    return clsx(inputs);
}

// Sample photos data - placeholder until user provides real photos
export const samplePhotos = [
    {
        id: 1,
        src: "/images/wildlife-1.jpg",
        title: "Majestic Tiger",
        category: "wildlife",
        location: "Ranthambore, India",
        description: "A Bengal tiger emerging from the morning mist"
    },
    {
        id: 2,
        src: "/images/wildlife-2.jpg",
        title: "Elephant Family",
        category: "wildlife",
        location: "Masai Mara, Kenya",
        description: "Elephants crossing the savanna at golden hour"
    },
    {
        id: 3,
        src: "/images/bird-1.jpg",
        title: "Kingfisher Dive",
        category: "birds",
        location: "Bharatpur, India",
        description: "A kingfisher in mid-dive catching its prey"
    },
    {
        id: 4,
        src: "/images/landscape-1.jpg",
        title: "Misty Mountains",
        category: "landscapes",
        location: "Western Ghats, India",
        description: "Dawn breaking over the misty mountain ranges"
    },
    {
        id: 5,
        src: "/images/wildlife-3.jpg",
        title: "Leopard at Rest",
        category: "wildlife",
        location: "Kabini, India",
        description: "A leopard resting on a tree branch"
    },
    {
        id: 6,
        src: "/images/bird-2.jpg",
        title: "Owl in Moonlight",
        category: "birds",
        location: "Jim Corbett, India",
        description: "A spotted owl hunting at dusk"
    },
    {
        id: 7,
        src: "/images/landscape-2.jpg",
        title: "Forest Stream",
        category: "landscapes",
        location: "Coorg, India",
        description: "Crystal clear stream flowing through dense forest"
    },
    {
        id: 8,
        src: "/images/macro-1.jpg",
        title: "Morning Dew",
        category: "macro",
        location: "Studio",
        description: "Dewdrops on a spider web at sunrise"
    },
    {
        id: 9,
        src: "/images/wildlife-4.jpg",
        title: "Lion Pride",
        category: "wildlife",
        location: "Serengeti, Tanzania",
        description: "A pride of lions during the great migration"
    },
    {
        id: 10,
        src: "/images/bird-3.jpg",
        title: "Peacock Display",
        category: "birds",
        location: "Keoladeo, India",
        description: "A peacock displaying its magnificent plumage"
    },
    {
        id: 11,
        src: "/images/landscape-3.jpg",
        title: "Sunset Safari",
        category: "landscapes",
        location: "Kruger, South Africa",
        description: "African sunset silhouetting acacia trees"
    },
    {
        id: 12,
        src: "/images/macro-2.jpg",
        title: "Butterfly Wings",
        category: "macro",
        location: "Silent Valley, India",
        description: "Intricate patterns on butterfly wings"
    }
];

export const categories = [
    { id: "all", label: "All Work" },
    { id: "wildlife", label: "Wildlife" },
    { id: "birds", label: "Birds" },
    { id: "landscapes", label: "Landscapes" },
    { id: "macro", label: "Macro" }
];

export const stats = [
    { value: "15+", label: "Years Experience" },
    { value: "50+", label: "Countries Visited" },
    { value: "200+", label: "Species Captured" },
    { value: "25", label: "Awards Won" }
];

export const services = [
    {
        id: "prints",
        title: "Fine Art Prints",
        description: "Museum-quality prints on archival paper or canvas, signed and numbered"
    },
    {
        id: "sessions",
        title: "Safari Sessions",
        description: "Join me on wildlife photography expeditions across the globe"
    },
    {
        id: "licensing",
        title: "Image Licensing",
        description: "License images for editorial, commercial, or personal use"
    },
    {
        id: "workshops",
        title: "Photography Workshops",
        description: "Learn wildlife photography techniques in hands-on workshops"
    }
];
