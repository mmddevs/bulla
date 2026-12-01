# Bulla - Diet Soda 3D Landing Experience

A **crisp, immersive product experience** built with Next.js, Tailwind CSS, and TypeScript, featuring a flavour-driven colour world, choreographed motion design, and a real-time 3D can architecture.

---

## Features

- Full-screen hero with a 3D soda can that tilts toward the cursor in real time, framed by oversized script headlines and a glass navigation bar
- Two flavours, Zéro Cerise and Zéro Citron vert, switched from the carousel cards, arrows, or taste section
- Choreographed flavour transition with a background colour morph, a 720° can spin with motion blur, a texture swap at the peak, and fruits that implode then burst back out as blueberries or cherries
- Floating 3D fruits and leaves with mouse parallax and pointer repulsion, over an endless stream of rising bubbles
- Loading screen tied to the 3D model progress, followed by a staggered entrance of the header, headlines, and flavour cards
- Scrolling story with an ingredients grid, flavour profiles, an eco section with animated counters, customer reviews, and three packs priced in euros
- Front-end only add-to-cart feedback and newsletter form with email validation (no checkout or data collection)
- Responsive French interface with smooth scrolling, reduced-motion support, keyboard-accessible controls, and a custom brand icon

---

## Technologies Used

- **Next.js 16 (App Router)** - React framework with Turbopack and static generation
- **React 19** - Component-based UI architecture and modern React hooks
- **TypeScript** - Strongly typed JavaScript for robust scalability and maintainable development
- **Tailwind CSS v4** - Utility-first styling with design tokens and flavour themes in `globals.css`
- **GSAP + Motion** - Hero entrance, flavour choreography, scroll reveals and animated counters
- **Google model-viewer** - Real-time GLB rendering with camera control and runtime texture swapping
- **Lenis** - Smooth scrolling and eased anchor navigation
- **Custom Google Fonts** - Galada, Inter, Manrope and Outfit, self-hosted through `next/font`

---

## Preview

![Bulla Preview](public/preview.png)
