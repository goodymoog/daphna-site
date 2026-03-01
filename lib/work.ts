export type WorkItem = {
  slug: string;
  title: string;
  year?: string;
  medium?: string;
  description?: string;
  cover?: string; // /images/...
  videoUrl?: string; // youtube/vimeo link
  images?: string[]; // /images/...
};

export const VIDEO: WorkItem[] = [
  {
    slug: "sample-video",
    title: "Sample Video",
    year: "2025",
    medium: "Video",
    description: "Short description of the piece.",
    cover: "/images/placeholder.jpg",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
];

export const PHOTOGRAPHY: WorkItem[] = [
  {
    slug: "sample-photo-series",
    title: "Sample Photo Series",
    year: "2024",
    medium: "Photography",
    description: "Short description of the series.",
    cover: "/images/placeholder.jpg",
    images: ["/images/placeholder.jpg"],
  },
];

export const INSTALLATION: WorkItem[] = [
  {
    slug: "sample-installation",
    title: "Sample Installation",
    year: "2023",
    medium: "Installation",
    description: "Short description of the work.",
    cover: "/images/placeholder.jpg",
    images: ["/images/placeholder.jpg"],
  },
];