/**
 * Single source of truth for every word, link, and metric on the site.
 * Edit here — the components only render what lives in this file.
 */

export const site = {
  name: "Harshith Kanna",
  role: "Engineer. Researcher. Systems Builder.",
  location: "Sonepat / India",
  institute: "IIIT Sonepat",
  email: "harshith.1250@gmail.com",
  github: "https://github.com/cypher-stack14",
  linkedin: "https://www.linkedin.com/in/harshith-kanna-65439528a/",
  resume: "/resume.pdf",
  metaTitle: "Harshith Kanna — Engineer, Researcher, Systems Builder",
  metaDescription:
    "Full-stack SaaS platforms, 3D LiDAR spatial pipelines, and applied AI systems. B.Tech IT student at IIIT Sonepat.",
};

export const nav = [
  { label: "Work", href: "#work", external: false },
  { label: "Experience", href: "#think", external: false },
  { label: "Research", href: "#milestones", external: false },
] as const;

export const marquee = {
  primary:
    "FIRST-PRINCIPLES ENGINEERING · 3D SPATIAL AI · FULL-STACK SYSTEMS · ",
  secondary:
    "BUILT. MODELED. PUT INTO THE WORLD. · PRECISION OVER POLISH · SHIPPED, NOT STAGED · ",
};

export const hero = {
  eyebrow: "01 / PRESENCE",
  microTag: "ENGINEER. RESEARCHER. SYSTEMS BUILDER. · BASED IN INDIA · IIIT SONEPAT",
  headlineLines: ["Technology is", "the starting point.", "Systems are the proof."],
  name: "Harshith Kanna",
  intro:
    "I engineer full-stack SaaS platforms, 3D LiDAR spatial pipelines, and applied AI systems.",
  ctas: {
    primary: { label: "Explore my work", href: "#work" },
    secondary: { label: "Start a conversation", href: "#contact" },
    tertiary: { label: "Resume / CV", href: "/resume.pdf" },
  },
  stats: [
    {
      value: "43,415 m²",
      caption:
        "Rooftop & facade solar surface area modeled across IIT Roorkee via 3D LiDAR ray tracing",
    },
    {
      value: "4+ Modules",
      caption:
        "Production B2B SaaS workflows engineered at 4SphereSolutions (ElevateStaffing.ai)",
    },
    {
      value: "Top 3 / Finalist",
      caption:
        "3rd Place at Bit-by-Bit Hackathon & Smart India Hackathon (SIH) 2025 Grand Finalist",
    },
  ],
};

export const person = {
  eyebrow: "01 / THE PERSON BEHIND THE WORK",
  statementLines: ["Code is the starting point.", "Precision is the point."],
  bio: "B.Tech Information Technology student at IIIT Sonepat (expected May 2027). I bridge full-stack product engineering with mathematical rigor — moving from multi-tenant SaaS architectures and API security debugging to 3D point cloud geometry and embedded hardware prototypes.",
};

export type Pillar = {
  index: string;
  tab: string;
  title: string;
  description: string;
  tags: string[];
};

export const pillars: Pillar[] = [
  {
    index: "01",
    tab: "Build",
    title: "Full-Stack & SaaS Architecture",
    description:
      "End-to-end web platforms, RBAC workflows, REST/gRPC APIs, and real-time operational tools. I care about clean contracts between services and interfaces that survive real users.",
    tags: ["React", "Next.js", "TypeScript", "FastAPI", "Flask"],
  },
  {
    index: "02",
    tab: "Model",
    title: "3D Geospatial & Computer Vision",
    description:
      "Voxel-free LiDAR ray tracing, UTM coordinate reprojection, solar irradiance modeling, and Vision Transformers. Geometry first, heuristics last.",
    tags: ["Open3D", "laspy", "rasterio", "pvlib", "PyTorch"],
  },
  {
    index: "03",
    tab: "Optimize",
    title: "Systems Rigor & Debugging",
    description:
      "Memory-bounded GPU raster pipelines, API network payload inspection, JWT auth validation, and error-bound verification. If it can fail silently, I instrument it.",
    tags: ["Chrome DevTools", "Python", "C++", "Linux/macOS"],
  },
];

export type Project = {
  index: string;
  kicker: string;
  title: string;
  narrative: string;
  stack: string[];
  cta?: { label: string; href: string };
};

export const work = {
  eyebrow: "02 / SELECTED WORK",
  headlineLines: ["Built. Modeled.", "Put into the world."],
  projects: [
    {
      index: "01",
      kicker: "PROPOSED TECHNIQUE · GEOSPATIAL AI & 3D POINT CLOUDS",
      title: "3D LiDAR & GIS Building Facade Solar Potential Pipeline",
      narrative:
        "Engineered an automated geospatial and computer-vision pipeline for the IIT Roorkee campus (29.86°N, 77.89°E). Reprojected .las/.laz point clouds to UTM Zone 44N (EPSG:32644), used YOLO semantic segmentation to isolate usable wall surfaces and compute Window-to-Wall Ratios, and integrated extracted 3D facade geometry with pvlib solar irradiance models and ray-tracing shading simulations — quantifying 34,741.48 m² of rooftop and 8,674.09 m² of facade solar potential with Building-Integrated Photovoltaic (BIPV) yield estimates.",
      stack: ["Python", "Open3D", "laspy", "rasterio", "pvlib", "YOLO", "QGIS", "CloudCompare"],
      cta: {
        label: "View outputs & visualizations",
        href: "https://drive.google.com/drive/folders/1la1RbFXJWWZFArIYZcDtLJHJaki4pUn1?usp=drive_link",
      },
    },
    {
      index: "02",
      kicker: "PRODUCTION PLATFORM · B2B SAAS ENGINEERING INTERNSHIP",
      title: "ElevateStaffing.ai — 4SphereSolutions (SDE Intern)",
      narrative:
        "Engineered and validated full-stack workflows across Company Management (role-based recruiter permissions), Bench Sales (Talent Pool lifecycle, Rate Confirmation, Job Discovery Suite, Engagement Hub), and HR & Compliance. Conducted deep Chrome DevTools network overrides, JWT Bearer inspection, and HTTP 400/500 fault simulations.",
      stack: ["TypeScript", "React", "REST APIs", "JWT Auth", "Chrome DevTools"],
    },
    {
      index: "03",
      kicker: "RESEARCH & ARCHITECTURE · DEEP LEARNING & COMPUTER VISION",
      title: "Hybrid Face Anti-Spoofing Vision Transformer (FASViT)",
      narrative:
        "Designed a three-branch spatial feature extractor fused with a Transformer encoder using CLS token aggregation, focal/multi-task loss, and dual Binary + Spoof-Type classification heads to detect presentation attacks across print and replay modalities.",
      stack: ["Python", "PyTorch", "Vision Transformers", "OpenCV"],
    },
  ] satisfies Project[],
  moreHeading: "MORE WAYS I BUILD",
  more: [
    {
      index: "04",
      label: "FULL-STACK OPERATIONS",
      title: "Veer Gokul Event Platform & FastAPI QR Check-In System",
      description:
        "Live countdown portal + high-throughput QR generation & entry/exit attendance scanner for the July 2026 Bharat Mandapam event.",
    },
    {
      index: "05",
      label: "DATA & GEOSPATIAL ANALYTICS",
      title: "Crop Yield Prediction & Visualization App",
      description:
        "Interactive ML-backed yield forecasting and exploration dashboard, deployed on Streamlit.",
      href: "https://cropyeildpredictionvisualization.streamlit.app/",
    },
  ],
  drawer: {
    trigger: "Inside the LiDAR & SaaS engineering",
    notes: [
      {
        heading: "UTM coordinate scaling overflows in LAZ files",
        body: "Raw .laz tiles stored coordinates as scaled int32 offsets; naive reprojection to EPSG:32644 overflowed the scale factor and silently shifted facades by metres. The fix: re-base the header offset to the tile centroid before reprojection, then validate round-trip error bounds (< 1 cm) on a sampled subset before processing the full cloud.",
      },
      {
        heading: "T4 GPU memory chunking in Google Colab",
        body: "Full-campus ray tracing exceeded the 16 GB T4 budget. The pipeline streams the point cloud in spatially coherent KD-tree blocks, keeps per-chunk normal estimation and irradiance accumulation on-device, and merges results on CPU — keeping peak VRAM under 11 GB with zero voxelization loss.",
      },
    ],
  },
};

export const think = {
  eyebrow: "03 / HOW I THINK & WORK",
  headlineLines: ["Depth meets", "perspective."],
  process: [
    {
      index: "01",
      title: "Deconstruct from First Principles",
      description:
        "Question assumptions, verify coordinate math and API contracts before writing abstractions.",
    },
    {
      index: "02",
      title: "Architect for Constraints",
      description:
        "Design memory-safe pipelines and clean modular interfaces bounded by real hardware and latency limits.",
    },
    {
      index: "03",
      title: "Ship & Stress-Test",
      description:
        "Validate edge cases with network fault injection, error-bound logging, and reproducible deployments.",
    },
  ],
  capabilities: [
    {
      index: "01",
      label: "LANGUAGES",
      items: ["Python", "TypeScript", "JavaScript", "C++", "SQL", "LaTeX"],
    },
    {
      index: "02",
      label: "WEB & BACKEND",
      items: ["React", "Next.js", "FastAPI", "Flask", "Flutter", "REST", "gRPC"],
    },
    {
      index: "03",
      label: "AI & GEOSPATIAL",
      items: [
        "PyTorch",
        "TensorFlow",
        "Open3D",
        "laspy",
        "rasterio",
        "pvlib",
        "QGIS",
        "CloudCompare",
      ],
    },
    {
      index: "04",
      label: "TOOLS & WORKFLOW",
      items: ["Git", "Linux / macOS", "Chrome DevTools", "Google Colab (T4)", "Figma"],
    },
  ],
};

export const milestones = {
  eyebrow: "04 / MILESTONES & RECOGNITION",
  headlineLines: ["A timeline of", "shipped decisions."],
  entries: [
    {
      marker: "2025",
      title: "National Hardware-Software Sprint",
      description:
        "Grand Finalist at Smart India Hackathon (SIH) 2025, building a VHF Handheld Radio Set with Satellite/GSM Personal Tracking for a Ministry of Home Affairs problem statement.",
    },
    {
      marker: "MAY 2026",
      title: "Hackathon Podium & Research",
      description:
        "Won 3rd Place at Bit-by-Bit Hackathon (IIIT Bhagalpur) and authored a conference paper on Game-Theoretic Secure & Energy-Efficient Routing in Software-Defined Networks.",
    },
    {
      marker: "SUMMER 2026",
      title: "Production SaaS & Live Event Systems",
      description:
        "Shipped full-stack modules at 4SphereSolutions and deployed the Bharat Mandapam QR attendance infrastructure.",
    },
    {
      marker: "TODAY / NEXT",
      title: "Open for SDE, AI/ML & Data Roles",
      description:
        "Completing B.Tech IT at IIIT Sonepat (May 2027) and seeking high-ownership engineering teams building scalable software or spatial/AI systems.",
    },
  ],
};

export const footer = {
  eyebrow: "05 / THE NEXT CHAPTER — LET'S MAKE IT MATTER",
  availability: "OPEN FOR SDE, AI/ML & DATA ROLES",
  headlineLines: ["Something great", "starts with a hello."],
  emailLabel: "DROP A LINE · CLICK TO COPY",
  note: "Usually replies within 24 hours. For roles, research, or a build worth arguing about.",
  links: [
    { index: "01", label: "GitHub", handle: "@cypher-stack14", hrefKey: "github" },
    { index: "02", label: "LinkedIn", handle: "harshith-kanna", hrefKey: "linkedin" },
    { index: "03", label: "Resume", handle: "PDF · 2026", hrefKey: "resume" },
  ] as const,
  metaBar: "© 2026 HARSHITH KANNA · BUILT WITH INTENT",
  metaLocation: "SONEPAT / INDIA ↗ THE WORLD",
  backToTop: "BACK TO TOP",
};
