/* ==========================================================================
   MUHAMMAD DIL ARSH — CENTRAL DATA & CONFIGURATION STORE
   This file powers all content across the portfolio website.
   To add new projects, skills, services, or tools, update this file.
   ========================================================================== */

const profileData = {
  name: "Muhammad Dil Arsh",
  shortName: "Muhammad Dil Arsh",
  headline: "I Build. I Design. I Grow.",
  eyebrow: "SOCIAL MEDIA • DESIGN • DEVELOPMENT",
  primaryRole: "Social Media Growth Specialist",
  secondaryRoles: [
    "Content Strategist",
    "Graphic Designer",
    "Front-End Developer"
  ],
  bio: "I'm Muhammad Dil Arsh — a Social Media Growth Specialist, Content Strategist, Front-End Developer and Graphic Designer focused on creating digital growth, engaging content and polished digital experiences.",
  aboutBio: "I'm Muhammad Dil Arsh, a BS Computer Science student from Rawalpindi, Pakistan, with 4+ years of graphic design experience, 3+ years of social media experience, and 2+ years of front-end development experience. My work combines social media growth, content strategy, graphic design and front-end development. I've worked with major social platforms, developed content strategies, handled social media workflows, created digital designs and generated more than 1 billion views across social media platforms. Alongside my studies, I've also worked as a freelancer, gaining hands-on experience across different digital projects and client requirements.",
  location: "Rawalpindi, Pakistan",
  education: "BS Computer Science Student",
  email: "muhammaddilarsh23@gmail.com",
  phone: "03091080461",
  formattedPhone: "0309 1080461",
  intlPhone: "+923091080461",
  viewsCount: "1,000,000,000+",
  mainAchievement: "1 Billion+ Social Media Views Generated",
  experience: {
    graphicDesignYears: "4+",
    socialMediaYears: "3+",
    frontEndYears: "2+",
    freelancing: "Active Freelance Experience"
  },
  photoUrl: "assets/images/muhammad_dil_arsh.jpg",
  positioningTagline: "Growth. Content. Design. Technology.",
  socialLinks: {
    instagram: "#", // Editable configuration placeholders
    youtube: "#",
    tiktok: "#",
    linkedin: "#",
    github: "#",
    facebook: "#"
  }
};

const projectCategories = [
  "All",
  "Social Media Growth",
  "Graphic Design",
  "Front-End Development",
  "Content Strategy"
];

const projectsData = [
  {
    id: "proj-1",
    isPlaceholder: true,
    title: "Multi-Platform Viral Growth Blueprint",
    category: "Social Media Growth",
    shortDescription: "Organic video strategy & channel layout optimization across Short-Form video platforms.",
    fullDescription: "A structured content distribution and audience retention strategy designed to boost organic watch time, click-through rates, and algorithmic recommendation across short-form platforms.",
    thumbnail: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=800&auto=format&fit=crop"
    ],
    tools: ["CapCut", "InShot", "Analytics Dashboard"],
    platform: "YouTube Shorts / TikTok / Instagram Reels",
    role: "Social Media Growth Specialist & Content Strategist",
    year: "2024",
    tags: ["Viral Content", "Growth Strategy", "Hook Architecture", "Analytics"],
    challenge: "Low initial audience retention and unoptimized posting schedules leading to stagnant organic distribution.",
    goal: "Achieve higher early retention in the first 3 seconds and scale organic reach.",
    strategy: "Analyzed audience drop-off markers, restructured video hook pacing in CapCut/InShot, and implemented targeted platform posting schedules.",
    process: [
      "Audience demographic and retention graph analysis",
      "High-impact hook script and visual pacing rework",
      "Batch publishing and metadata optimization",
      "Iterative performance tracking"
    ],
    execution: "Produced optimized video edits, scheduled content releases, and refined visual hooks.",
    results: "Demonstration Project: Illustrates structured growth methodology and hook optimization workflow.",
    projectUrl: "#",
    caseStudyUrl: "work/project-detail.html?id=proj-1"
  },
  {
    id: "proj-2",
    isPlaceholder: true,
    title: "Brand Identity & Social Media Graphic Suite",
    category: "Graphic Design",
    shortDescription: "High-contrast digital posters, promotional banners, and visual social media creatives.",
    fullDescription: "A comprehensive digital graphic suite featuring custom social media posts, promotional banners, and brand identity graphics crafted for maximum visual engagement.",
    thumbnail: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=1200&auto=format&fit=crop"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop"
    ],
    tools: ["PicsArt", "Canva", "Adobe Lightroom", "Snapseed", "Figma"],
    platform: "Instagram / Facebook / Banners",
    role: "Graphic Designer",
    year: "2024",
    tags: ["Logo Design", "Post Design", "Banners", "Thumbnails"],
    challenge: "Creating eye-catching digital graphics that stand out in saturated social feeds while maintaining visual consistency.",
    goal: "Develop modern visual templates with vibrant purple/blue accents.",
    strategy: "Utilized custom vector elements, high contrast typography, and color balancing in PicsArt and Figma.",
    process: [
      "Concept sketching and color palette setup",
      "Layout composition & typography balancing",
      "Multi-format scaling (Story, Feed, Banner)",
      "Final high-res render export"
    ],
    execution: "Exported multi-size creative assets optimized for social platforms.",
    results: "Demonstration Project: Shows visual design layout capabilities across social formats.",
    projectUrl: "#",
    caseStudyUrl: "work/project-detail.html?id=proj-2"
  },
  {
    id: "proj-3",
    isPlaceholder: true,
    title: "Modern Responsive Web Platform",
    category: "Front-End Development",
    shortDescription: "Clean, responsive, high-performance web interface built with HTML5, CSS3, and JavaScript.",
    fullDescription: "A modern web interface engineered with responsive layouts, smooth micro-interactions, dark mode elegance, and clean semantic architecture.",
    thumbnail: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&auto=format&fit=crop"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop"
    ],
    tools: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    platform: "Desktop & Mobile Browsers",
    role: "Front-End Developer",
    year: "2024",
    tags: ["Front-End", "HTML/CSS/JS", "Responsive UI", "Animations"],
    challenge: "Ensuring seamless responsivity, fast loading speed, and consistent typography across desktop and mobile screens.",
    goal: "Deliver a fluid 100% responsive user interface with clean code.",
    strategy: "Utilized CSS Grid, Flexbox, custom CSS variables, and lightweight ES6 DOM logic.",
    process: [
      "Wireframe layout translation into HTML5 semantics",
      "CSS Variable design token configuration",
      "Mobile-first breakpoint testing",
      "DOM interaction logic scripting"
    ],
    execution: "Coded semantic markup and responsive CSS stylesheets.",
    results: "Demonstration Project: Demonstrates clean front-end code structure and responsive UI craftsmanship.",
    projectUrl: "#",
    caseStudyUrl: "work/project-detail.html?id=proj-3"
  },
  {
    id: "proj-4",
    isPlaceholder: true,
    title: "High-CTR YouTube & Social Media Thumbnails",
    category: "Graphic Design",
    shortDescription: "Attention-grabbing thumbnail designs optimized for high click-through rates.",
    fullDescription: "Strategic visual thumbnail designs combining focused subject isolation, high-contrast typography, and vibrant color balance to maximize click-through rate.",
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
    images: ["https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop"],
    gallery: ["https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop"],
    tools: ["PicsArt", "Canva", "CapCut Frame Export"],
    platform: "YouTube / Content Platforms",
    role: "Graphic Designer",
    year: "2024",
    tags: ["Thumbnail Design", "CTR Optimization", "Visual Hooks"],
    challenge: "Standing out in crowded feed recommendations.",
    goal: "Maximize visual contrast and title readability at small dimensions.",
    strategy: "Employed bold subject framing, glowing border highlights, and 3-word visual text hierarchy.",
    process: ["Subject isolation", "Background contrast boost", "Bold headline placement", "Export"],
    execution: "Rendered high-impact visual thumbnails.",
    results: "Demonstration Project: Showcases thumbnail creation workflow.",
    projectUrl: "#",
    caseStudyUrl: "work/project-detail.html?id=proj-4"
  },
  {
    id: "proj-5",
    isPlaceholder: true,
    title: "Digital ID & Card-Style Graphics",
    category: "Graphic Design",
    shortDescription: "Custom digital ID cards, credential badges, and sleek membership layout designs.",
    fullDescription: "Precision-crafted digital card and ID designs featuring clean typography, QR code placement, official seal styling, and modern badge aesthetics.",
    thumbnail: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=800&auto=format&fit=crop",
    images: ["https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1200&auto=format&fit=crop"],
    gallery: ["https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=800&auto=format&fit=crop"],
    tools: ["PicsArt", "Canva", "Figma"],
    platform: "Digital Print / Card Formats",
    role: "Graphic Designer",
    year: "2024",
    tags: ["ID Card Design", "Card-Style Graphics", "Visual Identity"],
    challenge: "Fitting essential details onto compact card dimensions cleanly.",
    goal: "Design a clean grid layout for credential badges.",
    strategy: "Balanced photo framing, security overlays, and credential data zones.",
    process: ["Grid zoning", "Credential layout", "High-res export"],
    execution: "Exported digital ID layouts.",
    results: "Demonstration Project: Highlights precision card layout and badge creation.",
    projectUrl: "#",
    caseStudyUrl: "work/project-detail.html?id=proj-5"
  },
  {
    id: "proj-6",
    isPlaceholder: true,
    title: "Platform Content Calendar & Hook Strategy",
    category: "Content Strategy",
    shortDescription: "Data-backed content architecture, hook scripting, and publishing workflows.",
    fullDescription: "An end-to-end strategy framework covering content ideation, script hooks, structural pacing, and platform-tailored publishing routines.",
    thumbnail: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop",
    images: ["https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=1200&auto=format&fit=crop"],
    gallery: ["https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop"],
    tools: ["Content Frameworks", "CapCut", "VN Video Editor", "Analytics"],
    platform: "Instagram / TikTok / YouTube",
    role: "Content Strategist",
    year: "2024",
    tags: ["Content Strategy", "Hook Scripts", "Audience Retention"],
    challenge: "Inconsistent posting rhythm and weak early video hooks.",
    goal: "Develop a structured weekly content matrix and hook scripts.",
    strategy: "Engineered 3-second hook formulas paired with topical content pillars.",
    process: ["Audience research", "Hook scripting", "Calendar scheduling", "Auditing"],
    execution: "Created actionable content planning documentation.",
    results: "Demonstration Project: Outlines systematic content planning and audience hook methodology.",
    projectUrl: "#",
    caseStudyUrl: "work/project-detail.html?id=proj-6"
  }
];

const servicesData = [
  {
    id: "serv-sm-growth",
    category: "Social Media Growth",
    title: "Social Media Growth",
    shortDesc: "Growth-focused strategies for social platforms designed to expand reach and engagement organically.",
    icon: "trending-up",
    features: [
      "Organic reach expansion",
      "Audience targeting & retention",
      "Platform algorithm adaptation",
      "Performance metrics analysis"
    ]
  },
  {
    id: "serv-sm-management",
    category: "Social Media Growth",
    title: "Social Media Management",
    shortDesc: "Handling social accounts, content organization, publishing schedules and channel optimization.",
    icon: "share-2",
    features: [
      "Account maintenance & organization",
      "Scheduled publishing workflows",
      "Profile metadata optimization",
      "Cross-platform content distribution"
    ]
  },
  {
    id: "serv-content-strat",
    category: "Content Strategy",
    title: "Content Strategy",
    shortDesc: "Developing platform-specific content strategies, structural hooks, and high-impact publishing plans.",
    icon: "target",
    features: [
      "Platform-tailored strategy plans",
      "3-Second Hook architecture",
      "Audience-focused topic research",
      "Content calendar structuring"
    ]
  },
  {
    id: "serv-platform-growth",
    category: "Social Media Growth",
    title: "Platform Growth & Consulting",
    shortDesc: "Hands-on growth guidance across Instagram, TikTok, YouTube, Facebook, LinkedIn and Snapchat.",
    icon: "compass",
    features: [
      "Channel audits & feedback",
      "Practical growth roadmaps",
      "Platform-specific best practices",
      "Content optimization consulting"
    ]
  },
  {
    id: "serv-graphic-design",
    category: "Graphic Design",
    title: "Graphic Design",
    shortDesc: "Creating visual content and digital designs from concept to final export for graphics that get noticed.",
    icon: "palette",
    features: [
      "Logo & visual identity concepts",
      "Social media post & creative design",
      "Promotional & campaign banners",
      "High-CTR thumbnail creation",
      "ID & card-style digital layouts",
      "Custom graphic requirements"
    ]
  },
  {
    id: "serv-frontend-dev",
    category: "Front-End Development",
    title: "Front-End Website Development",
    shortDesc: "Building responsive front-end websites using HTML, CSS and JavaScript with emphasis on clean user interfaces.",
    icon: "code",
    features: [
      "Semantic HTML5 & modern CSS3",
      "Clean JavaScript interactions",
      "Mobile-first responsive design",
      "Polished web animations & UI"
    ]
  }
];

const skillsData = {
  socialMedia: [
    "Social Media Growth",
    "Social Media Management",
    "Content Strategy",
    "Platform Strategy",
    "Social Media Consulting",
    "Content Optimization",
    "Hook Scripting",
    "Audience Retention"
  ],
  platforms: [
    "Instagram",
    "TikTok",
    "YouTube",
    "Facebook",
    "LinkedIn",
    "Snapchat",
    "Other Platforms"
  ],
  graphicDesign: [
    "Logo Design",
    "Social Media Post Design",
    "Banner Design",
    "Thumbnail Design",
    "Promotional Graphics",
    "Social Media Creatives",
    "Custom Designs",
    "ID / Card-Style Designs"
  ],
  development: [
    "HTML5",
    "CSS3",
    "JavaScript",
    "Responsive Web Design",
    "Front-End Development",
    "Web Animations",
    "UI Implementation",
    "Clean Code Structure"
  ],
  creativeTools: {
    design: ["Canva", "Adobe Lightroom", "Snapseed", "Figma", "PicsArt"],
    video: ["CapCut", "InShot", "KineMaster", "LumaFusion", "VN Video Editor"]
  }
};

const experienceTimeline = [
  {
    id: "exp-graphic-design",
    role: "Graphic Designer",
    duration: "4+ Years Experience",
    type: "Design",
    highlights: [
      "Logo & Visual Identity Concepts",
      "Social Media Post & Banner Graphics",
      "High-CTR Thumbnail Design",
      "ID & Card-Style Digital Layouts",
      "Promotional & Campaign Creatives"
    ],
    description: "4+ years of hands-on experience designing digital graphics for social media, promotional campaigns, logos, and custom client requests."
  },
  {
    id: "exp-social-media",
    role: "Social Media Growth Specialist & Content Strategist",
    duration: "3+ Years Experience",
    type: "Growth & Strategy",
    highlights: [
      "Organic Platform Growth Strategy",
      "Social Media Account Management",
      "Platform Content Planning & Script Hooks",
      "Content Structure & Publishing Optimization",
      "Growth Consulting & Audits"
    ],
    description: "3+ years of experience working with major social platforms to manage accounts, develop content strategies, and optimize organic audience growth."
  },
  {
    id: "exp-frontend",
    role: "Front-End Web Developer",
    duration: "2+ Years Experience",
    type: "Web Development",
    highlights: [
      "Semantic HTML5 Markup",
      "Modern CSS3 Layouts & Animations",
      "Vanilla JavaScript Interactions",
      "Mobile-First Responsive Web Design",
      "Clean UI Implementation"
    ],
    description: "2+ years of building clean, responsive front-end websites with HTML, CSS, and JavaScript with focus on UI craftsmanship."
  },
  {
    id: "exp-freelancing",
    role: "Freelance Digital Specialist",
    duration: "Active Freelance Work",
    type: "Freelance",
    highlights: [
      "Client Project Execution",
      "Custom Graphic & Web Solutions",
      "Social Media Growth Services",
      "Multi-Domain Digital Workflow"
    ],
    description: "Hands-on freelancing experience handling client requirements across social media growth, graphic design, and web development."
  },
  {
    id: "exp-education",
    role: "BS Computer Science Student",
    duration: "Ongoing Studies",
    type: "Education",
    highlights: [
      "Computer Science Fundamentals",
      "Problem Solving & Algorithm Design",
      "Based in Rawalpindi, Pakistan"
    ],
    description: "Pursuing BS in Computer Science while actively building digital products, managing social media channels, and designing graphics."
  }
];

const testimonialsConfig = {
  hasRealTestimonials: false,
  placeholderNotice: "Client testimonials and verified feedback will be added here as client projects complete.",
  testimonials: []
};
