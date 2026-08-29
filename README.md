# Muhammad Dil Arsh — Professional Personal Portfolio

[![GitHub Pages Deploy](https://img.shields.io/badge/Deploy-GitHub%20Pages-purple.svg)](#deployment-guide)
[![Production Ready](https://img.shields.io/badge/Production-Ready-emerald.svg)](#project-overview)

This repository contains the complete, production-ready source code for **Muhammad Dil Arsh's** professional personal portfolio website.

---

## 📌 Verified Profile Summary
- **Full Name**: Muhammad Dil Arsh
- **Location**: Rawalpindi, Pakistan
- **Education**: BS Computer Science Student
- **Primary Positioning**: Social Media Growth Specialist
- **Core Skills**: Graphic Designer (4+ Years), Social Media Growth (3+ Years), Front-End Developer (2+ Years), Content Strategist
- **Major Milestone**: 1 Billion+ Views Generated across Social Media Platforms
- **Creative Software Stack**: CapCut, InShot, PicsArt, Canva, Adobe Lightroom, Snapseed, Figma, KineMaster, LumaFusion, VN Video Editor
- **Contact Direct**: `muhammaddilarsh23@gmail.com` | `03091080461`

---

## 📁 Repository Directory Architecture

```
muhammad-dil-arsh-portfolio/
├── index.html                  # Main Landing Page
├── about.html                  # Detailed About & Fact Sheet Page
├── services.html               # Comprehensive Services Matrix Page
├── work.html                   # Filterable Portfolio Grid & Case Studies
├── contact.html                # Interactive Contact Page & Validation
├── 404.html                    # Custom 404 Error Page
├── robots.txt                  # Search Engine Crawling Directive
├── sitemap.xml                 # XML Site Map Index
├── site.webmanifest            # Web Application Manifest
├── README.md                   # Complete Deployment & Editing Documentation
├── assets/
│   ├── css/
│   │   ├── style.css           # Core Design Tokens & Glassmorphic CSS System
│   │   └── responsive.css      # Fluid Breakpoint Media Queries (320px - 2560px+)
│   ├── js/
│   │   ├── data.js             # Centralized Data Store (Projects, Profile, Services, Timeline)
│   │   ├── main.js             # Navigation, Drawer, Form Validation & Popup Modals
│   │   └── animations.js       # IntersectionObserver Scroll Reveals
│   └── images/
│       └── muhammad_dil_arsh.jpg # Real Profile Photo Asset
└── work/
    └── project-detail.html     # Reusable Case Study Page Template
```

---

## ⚡ How to Run Locally

Because this project is built using zero-dependency, high-performance HTML5, CSS3, and ES6 JavaScript:
1. Clone or download this repository.
2. Double click `index.html` to open it in any web browser (Chrome, Edge, Firefox, Safari).
3. Alternatively, launch a lightweight local server (e.g. `npx serve` or VS Code Live Server).

---

## ⚙️ How to Update Content (Data Store)

All website content is centralized inside `assets/js/data.js` for simple maintenance without touching HTML layout markup:

### 1. Replacing Profile Photo
- Replace the file `assets/images/muhammad_dil_arsh.jpg` with your new image.
- Or update `profileData.photoUrl` in `assets/js/data.js` to point to any image path.

### 2. Adding a New Project
In `assets/js/data.js`, append a new object to `projectsData`:
```javascript
{
  id: "proj-7",
  isPlaceholder: false,
  title: "New Real Client Campaign",
  category: "Social Media Growth",
  shortDescription: "Organic audience expansion campaign.",
  thumbnail: "assets/images/projects/client-thumb.jpg",
  tools: ["CapCut", "Analytics"],
  platform: "Instagram / TikTok",
  role: "Social Media Growth Specialist",
  year: "2026",
  tags: ["Viral Reach", "Client Growth"],
  challenge: "Target challenge statement...",
  strategy: "Actionable strategy executed...",
  caseStudyUrl: "work/project-detail.html?id=proj-7"
}
```

### 3. Updating Contact Information
Edit `profileData.email`, `profileData.phone`, or `profileData.location` inside `assets/js/data.js`.

---

## 🚀 Deployment Guide

### Option 1: Hosting on GitHub Pages
1. Push this folder to your GitHub repository (e.g., `github.com/username/muhammad-dil-arsh-portfolio`).
2. Navigate to Repository **Settings** ➔ **Pages**.
3. Under **Build and deployment**, select `Deploy from a branch`.
4. Choose `main` (or `master`) branch and folder `/ (root)`.
5. Click **Save**. Your site will be live within 60 seconds!

### Option 2: Deploying via Supervisor / Netlify / Vercel
1. Link your GitHub repository to your host provider (Supervisor, Netlify, Vercel).
2. Set build command to empty or `none` (as static HTML requires no compilation).
3. Set publish directory to `/` (root).
4. Click **Deploy**.

---

## 📄 License & Factual Integrity Policy
All credentials, metrics (1B+ views, 4+ yrs graphic design, 3+ yrs social media, 2+ yrs dev), and profile facts belong strictly to **Muhammad Dil Arsh**.
