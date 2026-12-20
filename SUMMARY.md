# Eishit Balyan Portfolio — Technical Architecture & Effects Summary

## Overview

This repository contains a state-of-the-art, terminal/OS-inspired portfolio web application built with **React 19**, **TypeScript**, **Vite**, **Zustand**, **Framer Motion**, and **TailwindCSS v4**.

The application immerses users in an authentic **Cool-Retro-Term / IBM 3270 / VT100 CRT monitor interface**, combining retro hardware aesthetics (sloped 3D bezels, curved glass barrel distortion, scanlines, static snow, phosphor bloom, boot sequence) with modern UI paradigms (glassmorphic panels, responsive tiling window management, Zustand state orchestration, and smooth Framer Motion animations).

---

## 1. System Architecture

```
[ App Root (App.tsx) ]
  ├── CRT Monitor Outer Bezel (.crt-monitor-bezel)
  ├── 3D Sloped Inset Depth (.crt-monitor-depth)
  ├── Dual-Axis Barrel Distortion (.crt-barrel-v, .crt-barrel-h)
  └── CRT Glass Screen Viewport (.crt-monitor-screen)
        ├── RetroOverlay (CRT Boot, Scanlines, Noise Grain, Phosphor Flicker, Burn-in)
        ├── TopBar (Brand Header, Indexed Window Nav, CRT Theme Picker, Contact CTA)
        ├── WindowManager (Declarative Row Tiling, Zustand Store Sync, Framer Motion)
        │     ├── HeroWindow (Typewriter Effect, Socials, CTA Buttons)
        │     ├── PortraitWindow (Code Card, Avatar Container)
        │     ├── SkillsWindow (TechShowcase: two counter-scrolling logo rows + details popup)
        │     ├── ProjectsWindow (Interactive Carousel, Tag Pills, Details)
        │     ├── CertificationsWindow (External Verification Links)
        │     ├── ExperienceWindow (Timeline Tree Node Layout)
        │     └── ContactWindow (CTA Message & Form Launcher)
        ├── MinimizedDock (Dock Chips with Hover Slideshow Previews)
        └── StatusBar (Live Clock, SYS_ONLINE Pulse Indicator, Sweep Status)
```

### Core Architecture Components

1. **State Management (`src/store/windowStore.ts`)**:
   - Built on **Zustand** for lightweight, reactive state management across all windows.
   - Each window maintains a discrete status: `'open' | 'minimized' | 'maximized' | 'closed'`.
   - Operations: `close(id)`, `minimize(id)`, `maximize(id)`, `restore(id)`, `reopen(id)`, and `resetAll()`.

2. **Declarative Window Tiling Engine (`src/data/layout.ts` & `src/components/WindowManager.tsx`)**:
   - Windows are structured into flexbox rows (`row` index) with assigned proportional weights (`weight`).
   - Sibling windows in the same row share horizontal space proportionally via `flex-grow: weight`.
   - **Automatic Space Redistribution**: When a window is closed or minimized, remaining row siblings dynamically expand to fill the void without needing hardcoded pixel coordinates or manual grid recalculations.

3. **Window Container Mechanics (`src/components/Window.tsx` & `src/components/WindowControls.tsx`)**:
   - Encapsulates every window section within a glassmorphic shell with terminal titlebar `C:\> title`, pulsing LED indicator, and window controls (`_`, `□`, `✕`).
   - **Maximize Overlay**: Maximizing a window transitions it to `position: fixed` spanning the screen viewport over a backdrop blur mask with enlarged typography.
   - **Staggered Boot Sequence**: On initial app load, windows animate into view with calculated stagger delays based on grid index.

4. **Decoupled Data Layer (`src/data/*`)**:
   - Content and layout rules are cleanly separated from component UI logic:
     - `layout.ts`: Row assignments, flex weights, and preview image links.
     - `projects.ts`: Project titles, descriptions, image paths, and tech stack tags.
     - `experience.ts`: Roles, organizations, periods, and descriptions.
     - `certifications.ts`: Certification titles, issuers, dates, and verification URLs.
     - `skills.ts`: Skill icons and names.

---

## 2. Visual Effects & CRT Aesthetic Engine ("Effts & Effects")

### A. Hardware & CRT Physical Casing
* **Outer Bezel Layer (`.crt-monitor-bezel`)**: Dark 160-degree gradient casing with subtle top highlight and bottom drop shadow simulating molded plastic/metal housing.
* **3D Inset Bevel Frame (`.crt-monitor-depth`)**: Thick diagonal borders (`35px` to `45px`) creating a realistic 3D sloped depth frame around the screen.
* **Dual-Axis Barrel Distortion (`.crt-barrel-v` & `.crt-barrel-h`)**: Radial border radii curving top, bottom, left, and right screen edges to replicate curved glass CRT monitors.

### B. CRT Screen Simulation Effects
* **Phosphor Theme Engine**: Supports 4 dynamic color themes switchable from the TopBar via root `data-theme` attribute:
  1. **IBM-3270 Green** (`#58e07f`) — Classic monochrome green phosphor.
  2. **Zenith Amber** (`#ffb000`) — Warm amber terminal glow.
  3. **C64 Cyan** (`#00f0ff`) — Vibrant retro cyan phosphor.
  4. **VT220 White** (`#f0f0f0`) — Clean vintage paper-white CRT glow.
* **Phosphor Bloom & Text Glow (`.crt-text-glow`, `.crt-box-glow`)**: Multi-layered text-shadows and box-shadows emitting ambient phosphor light.
* **Stationary Scanline Mesh (`.crt-scanlines`)**: Repeating transparent to `rgba(0, 0, 0, 0.25)` vertical scanline pattern overlaying the monitor screen.
* **Animated TV Static Noise Grain (`.crt-static-grain`)**: High-contrast fractal SVG turbulence background with `mix-blend-mode: screen` executing an infinite 4-step shift animation (`@keyframes crt-grain-shift`).
* **CRT Power-On Boot Sequence (`RetroOverlay.tsx`)**:
  - `off` (black screen) → `ignition` (white flash) → `expansion` (expanding glowing horizontal beam) → `ready` (screen un-blanking).
  - Includes a dedicated floating trigger button (`CRT REBOOT`) to re-play the boot animation on demand.
* **Ambient Phosphor Flicker (`.crt-flicker-overlay`)**: Randomised screen un-blanking flashes triggered every 3–8 seconds for authentic CRT cathode ray instability.
* **Terminal Solid Block Cursor (`.crt-cursor`)**: Blinking solid accent block cursor attached to typewriter text headers.
* **Phosphor Burn-In Watermark (`.crt-burnin-watermark`)**: Faint persistent diagnostic text (`VT100 CRT-TERMINAL // MEM: 640KB OK`) embedded into the CRT glass.

### C. Glassmorphism & UI Styling
* **Glass Panels (`.glass-panel`)**: `backdrop-filter: blur(18px) saturate(150%)`, semi-transparent dark green tint, accent border (`rgba(88, 224, 127, 0.22)`), and hover highlight illumination.
* **Glass TopBar & Navigation (`.glass-nav`)**: Sticky top navigation bar with `backdrop-filter: blur(20px)` and theme controls.

---

## 3. Interactive Features & Key Work Completed

| Feature / Work | Description | Key Components / Files |
| :--- | :--- | :--- |
| **Tiling Window Management** | Open, minimize, maximize, restore, and close windows dynamically with flexbox weight auto-balancing. | `useWindowStore.ts`, `WindowManager.tsx`, `Window.tsx` |
| **Typewriter Header** | Smooth typing, pause, and backspacing loop cycling through persona titles. | `HeroWindow.tsx` |
| **Minimized Dock & Hover Preview** | Floating dock chip bar displaying live slideshow image previews when hovering minimized windows. | `MinimizedDock.tsx` |
| **Project Carousel** | Interactive carousel with prev/next navigation, image previews, and tech tags. | `ProjectsWindow.tsx`, `projects.ts` |
| **Multi-Phosphor Theme Switcher** | Dynamic real-time theme switcher toggling between IBM Green, Amber, Cyan, and White CRT themes. | `TopBar.tsx`, `globals.css` |
| **CRT Boot Sequence Controller** | Re-playable monitor boot sequence with ignition line expansion effect and floating manual reboot action button. | `RetroOverlay.tsx` |
| **Live Status Bar** | Real-time updating clock, animated `SYS_ONLINE` ping indicator, and CRT sweep status monitor. | `StatusBar.tsx` |
| **Timeline & Certifications** | Custom timeline node visualization and external link certification cards. | `ExperienceWindow.tsx`, `CertificationsWindow.tsx` |

---

## 4. File Structure Breakdown

```
src/
├── App.tsx                      # Main app shell & CRT monitor container layers
├── main.tsx                     # Entry point rendering React DOM root
├── types.ts                     # TypeScript interfaces (WindowStatus, WindowMeta, Project, etc.)
├── components/
│   ├── TopBar.tsx               # Top header, navigation buttons, theme picker, contact button
│   ├── WindowManager.tsx        # Tiling layout grid manager & window renderer
│   ├── Window.tsx               # Reusable window shell with titlebar & maximized state
│   ├── TechShowcase.tsx         # Skills showcase container, status line, popup state
│   ├── TechMarqueeRow.tsx       # One looping row (two duplicated tracks)
│   ├── TechTile.tsx             # Logo + caption control
│   ├── TechPopup.tsx            # Floating terminal-style details popup
│   ├── useMarquee.ts            # Transform-based loop: easing, drag, wheel, focus reveal
│   ├── WindowControls.tsx       # Minimize / Maximize / Close action buttons
│   ├── MinimizedDock.tsx        # Bottom dock strip with image preview popups
│   ├── RetroOverlay.tsx         # CRT boot sequence, scanlines, static grain, phosphor flicker
│   └── StatusBar.tsx            # Bottom status bar with clock & online ping
├── store/
│   └── windowStore.ts           # Zustand store for window state management
├── data/
│   ├── layout.ts                # Window definitions, row indices, weights, preview images
│   ├── projects.ts              # Portfolio project items & tech tags
│   ├── experience.ts            # Work experience timeline data
│   ├── certifications.ts        # Certifications data & external links
│   ├── technologies.ts          # Showcase technologies, rows, descriptions, linked work
│   └── technologyIcons.ts       # Technology id -> local SVG path map
├── windows/
│   ├── HeroWindow.tsx           # Intro section with typewriter text & CTAs
│   ├── PortraitWindow.tsx       # Developer portrait & TypeScript code snippet card
│   ├── SkillsWindow.tsx         # Hosts the TechShowcase
│   ├── ProjectsWindow.tsx       # Featured project showcase carousel
│   ├── CertificationsWindow.tsx # Certifications list with external link targets
│   ├── ExperienceWindow.tsx     # Work experience timeline tree node component
│   └── ContactWindow.tsx        # Call-to-action contact invitation window
└── styles/
    └── globals.css              # Custom CRT monitor styles, theme variables, glassmorphic utilities
```

---

## 5. Verification & Build Commands

- **Development Server**: `npm run dev` (Runs Vite dev server on `http://localhost:5173`)
- **Production Build**: `npm run build` (Compiles TypeScript & bundles production assets to `/dist`)
- **Linter Check**: `npx oxlint` (Runs Oxlint linter for code health)
