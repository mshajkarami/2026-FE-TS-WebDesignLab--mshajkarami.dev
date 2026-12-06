# 🚀 **WebDesignLab**

> **Interactive Coursework Hub | React 19, TypeScript & Vite**  
> _by [mshajkarami.dev](https://mshajkarami.dev)_

---

## 🧠 Overview

**WebDesignLab** is a **frontend interactive laboratory portal** built using **React 19, TypeScript, and Vite**.  
Its primary goal is to unify, organize, and showcase university **Web Design coursework and hands-on lab exercises** (HTML5, CSS3, Modern JavaScript ES6+, and Async API workflows) inside a clean developer workbench while keeping every session's raw source files strictly isolated inside dedicated directories.

> 🧩 Designed with Clean Architecture boundaries, strict TypeScript typing, hash-based deep linking, and zero-conflict static asset isolation.

---

## ⚙️ Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Language** | TypeScript 5.7, HTML5, CSS3, Modern JavaScript (ES6+) |
| **Framework / Build** | React 19, Vite 6 |
| **Architecture** | Clean Layered Frontend (`domain` / `data` / `hooks` / `components`) |
| **External APIs** | JSONPlaceholder REST API (`fetch` + `async/await` in Session 08) |
| **Version Control** | Git + GitHub |
| **Deployment** | GitHub Pages (`gh-pages` & GitHub Actions CI/CD) |

---

## 💡 Key Features

- ✅ **Isolated Homework Directories:** Every class and homework assignment lives untouched inside its own self-contained folder under `public/homeworks/session-XX-*/`.
- ⚡ **Embedded Live Workbench + Raw HTML Launcher:** Preview any exercise inside an interactive browser stage (Desktop / Tablet `768px` / Mobile `390px`) or open the standalone `.html` file directly in a new tab.
- 🎨 **Multi-Page Session Support & Instant Filtering:** Switch effortlessly across multi-page assignments (e.g., Session 01's 5 semantic HTML pages) and filter sessions by topic or keyword.
- 🔒 **Resilient Hash Deep-Linking:** Shareable `#session-XX/page` routes that work reliably on static hosts like GitHub Pages without 404 refresh errors.
- 🧩 **Plug-and-Play Extensibility:** Adding future sessions requires only dropping a new folder into `public/homeworks/` and registering metadata in `homeworksRegistry.ts`.

---

## 📂 Project Structure

```text
2026-FE-TS-WebDesignLab--mshajkarami.dev/
│
├── .github/workflows/
│   └── deploy.yml                       # Automated GitHub Pages CI/CD pipeline
├── public/
│   ├── .nojekyll
│   └── homeworks/                       # Strictly isolated coursework folders
│       ├── session-01-html-basics/      # Session 01: 5 Semantic HTML5 & CSS pages
│       ├── session-02-style-guide/      # Session 02: Personal Style Guide & 10 CSS Selectors
│       └── session-08-es6-features/     # Session 08: ES6+ Destructuring & Async/Await API Table
├── src/
│   ├── domain/
│   │   └── homework.ts                  # Pure domain contracts & URL resolver
│   ├── data/
│   │   └── homeworksRegistry.ts         # Single-source-of-truth coursework catalog
│   ├── hooks/
│   │   └── useLabNavigation.ts          # Hash-synced navigation & filter state hook
│   ├── components/
│   │   ├── TopBar.tsx                   # Sticky developer workbench header
│   │   ├── OverviewGrid.tsx             # Searchable session cards & sub-page launcher
│   │   ├── WorkspaceViewer.tsx          # Interactive iframe viewport stage & toolbar
│   │   ├── Footer.tsx                   # Branded developer footer
│   │   └── Icons.tsx                    # Accessible inline SVG icon system
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── vite.config.ts
├── tsconfig.json
├── package.json
├── LICENSE
└── README.md
```

> 🧠 Organized for clarity, scalability, and maintainability.

---

## 🌐 Live Demo & Source

🔗 **[View Live Project Demo](https://mshajkarami.github.io/2026-FE-TS-WebDesignLab--mshajkarami.dev/)**  
💾 **[View Source Code on GitHub](https://github.com/mshajkarami/2026-FE-TS-WebDesignLab--mshajkarami.dev)**

---

## 🧩 Implementation Highlights

| Area | Description |
| :--- | :--- |
| **UI/UX Design** | RTL Persian developer workbench (`Vazirmatn` + `JetBrains Mono`) with high-contrast dark chrome |
| **Responsiveness** | Adaptive CSS Grid cards + built-in Desktop / Tablet / Mobile viewport simulator |
| **Code Quality** | Strict TypeScript (`noUnusedLocals`, `strict: true`), modular single-responsibility components |
| **Accessibility (a11y)** | Semantic landmarks, ARIA tabs/live regions, visible focus rings, `prefers-reduced-motion` support |

---

## 🧱 Future Improvements

- [ ] Add source-code inspector drawer to view raw `.html`, `.css`, and `.js` files side-by-side with the live preview
- [ ] Integrate remaining semester sessions (Sessions 03–07 & 09+) as they are completed
- [ ] Add light/dark theme toggle for the outer workbench shell
- [ ] Add automated Playwright visual regression snapshots per homework session

---

## 👨‍💻 About the Developer

**Mohammad Saleh Hajkarami** — _Mobile & Multiplatform Engineer_  
📍 Isfahan, Iran  
💻 Specializing in Kotlin & Compose Multiplatform (CMP) • Ktor • On-Device AI  
🚀 Founder of **[mshajkarami.dev](https://mshajkarami.dev)**  
🐙 [GitHub Profile](https://github.com/mshajkarami) • 💼 [LinkedIn](https://linkedin.com/in/mshajkarami)

> Passionate about building robust, scalable architectures and production-grade cross-platform systems.

---

## 🪄 License

This project is part of the **mshajkarami.dev** ecosystem.  
Released under the **mshajkarami.dev License v1.0** (see [`LICENSE`](./LICENSE) file for details).

---

> _“Code is temporary, but structure is forever.”_  
> — **mshajkarami.dev**
