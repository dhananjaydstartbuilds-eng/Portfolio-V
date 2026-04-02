export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** If true, uses remote URL (must be allowed in next.config) */
  remote?: boolean;
};

export type Project = {
  id: string;
  chapterNumber: string;
  chapterTitle: string;
  title: string;
  subtitle: string;
  description: string;
  hero: ProjectImage;
  details: ProjectImage[];
  accent: "purple" | "multicolor";
};

export type PortfolioContent = {
  designerName: string;
  tagline: string;
  coverTitle: string[];
  coverSideText: { left: string; right: string };
  heroImage: ProjectImage;
  welcome: {
    headline: string;
    portraits: { src: string; alt: string }[];
    bio: string;
    skills: string[];
  };
  toc: { id: string; label: string; hint: string }[];
  projects: Project[];
};

export const portfolio: PortfolioContent = {
  designerName: "Vicky Dhiman",
  tagline: "Graphic Design · Brand · Editorial",
  coverTitle: ["GRAPHIC", "DESIGN", "PORTFOLIO"],
  coverSideText: {
    left: "CREATIVE DIRECTION",
    right: "VISUAL SYSTEMS",
  },
  heroImage: {
    src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80",
    alt: "Abstract purple 3D fluid shape",
    width: 800,
    height: 1200,
    remote: true,
  },
  welcome: {
    headline: "WELCOME TO MY PORTFOLIO",
    portraits: [
      {
        src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
        alt: "Portrait",
      },
      {
        src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
        alt: "Portrait",
      },
    ],
    bio: "I craft visual identities and editorial systems for brands that value clarity and bold expression. My work balances restraint with tactile detail—typography, texture, and motion working as one language.",
    skills: [
      "Brand identity",
      "Editorial design",
      "Art direction",
      "Motion & UX",
      "Print & digital",
    ],
  },
  toc: [
    { id: "project-aurora", label: "Aurora Rebrand", hint: "04" },
    { id: "project-nebula", label: "Nebula Festival", hint: "08" },
    { id: "project-ink", label: "Ink & Silk", hint: "12" },
  ],
  projects: [
    {
      id: "project-aurora",
      chapterNumber: "01",
      chapterTitle: "AURORA",
      title: "Aurora Rebrand",
      subtitle: "Identity system · 2025",
      description:
        "A full visual refresh built around luminous gradients and confident typography. The system scales from motion-led social to restrained print.",
      hero: {
        src: "https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=1400&q=80",
        alt: "Aurora project hero",
        width: 1400,
        height: 900,
        remote: true,
      },
      details: [
        {
          src: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=800&q=80",
          alt: "Detail texture",
          width: 800,
          height: 600,
          remote: true,
        },
        {
          src: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=800&q=80",
          alt: "Detail gradient",
          width: 800,
          height: 600,
          remote: true,
        },
      ],
      accent: "purple",
    },
    {
      id: "project-nebula",
      chapterNumber: "02",
      chapterTitle: "NEBULA",
      title: "Nebula Festival",
      subtitle: "Campaign art · 2024",
      description:
        "High-energy posters and stage visuals. Color explodes across touchpoints while a single grid keeps the chaos legible.",
      hero: {
        src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1400&q=80",
        alt: "Nebula hero",
        width: 1400,
        height: 900,
        remote: true,
      },
      details: [
        {
          src: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&q=80",
          alt: "Cosmic detail",
          width: 800,
          height: 600,
          remote: true,
        },
        {
          src: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
          alt: "Earth from space",
          width: 800,
          height: 600,
          remote: true,
        },
      ],
      accent: "multicolor",
    },
    {
      id: "project-ink",
      chapterNumber: "03",
      chapterTitle: "INK & SILK",
      title: "Ink & Silk",
      subtitle: "Editorial series · 2024",
      description:
        "A tactile editorial language: silk folds meet ink pools. Each spread is composed as a single gesture.",
      hero: {
        src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&q=80",
        alt: "Ink and silk hero",
        width: 1400,
        height: 900,
        remote: true,
      },
      details: [
        {
          src: "https://images.unsplash.com/photo-1618172193622-ae2d025f4032?w=800&q=80",
          alt: "Fabric detail",
          width: 800,
          height: 600,
          remote: true,
        },
        {
          src: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=800&q=80",
          alt: "Abstract ink",
          width: 800,
          height: 600,
          remote: true,
        },
      ],
      accent: "purple",
    },
  ],
};
