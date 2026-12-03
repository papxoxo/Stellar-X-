# Stellar-X Design System & Theme Specifications

This document outlines the core design theme, visual aesthetic, complete color palettes, typography, and UI interaction standards used across the **Stellar-X** platform.

---

## 1. Design Aesthetic & Core Philosophy

* **Theme Concept:** **Cinematic Sci-Fi / Aerospace HUD meets Pixar-style Educational Gamification**.
* **Visual Pillars:**
  * **Deep Cosmic Immersion:** Near-black space backgrounds enriched with multi-stop dark navy/purple gradients and procedural starfields.
  * **Glassmorphism:** Multi-layered translucent panels (`backdrop-filter: blur(20px - 30px)`), frosted borders (`rgba(255, 255, 255, 0.1)`), and dark glass modals.
  * **Holographic & Neon Glows:** Glowing edges (`box-shadow: 0 0 20px ...`), animated scanlines, holographic multi-color gradient borders, and reactive hover pulses.
  * **Smooth Micro-interactions:** Fluid, physics-based transitions (minimum 500ms ease-out/ease-in-out, scale-up hover states `scale(1.05)`, and floating idle animations).

---

## 2. Typography & Fonts

### Google Fonts Import
Loaded in [index.html](file:///Users/apple/Desktop/Stellar%20X%20demo%20/index.html#L11):
```html
https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&family=Exo+2:wght@300;400;500;600;700&family=Fredoka:wght@600;700&family=Sniglet:wght@800&display=swap
```

### Font Roles & Tailwind Utility Mappings

| Font Family | Weights Loaded | Tailwind / CSS Class | Primary Usage & Roles |
| :--- | :--- | :--- | :--- |
| **Orbitron** | `400`, `500`, `600`, `700`, `800`, `900` | `font-orbitron`<br>`.btn-primary`<br>`.btn-secondary`<br>`.truth-btn`<br>`.bluff-btn` | **Sci-Fi & Aerospace HUD Display**<br>• Slide headers, mission titles, telemetry status indicators<br>• Primary interactive action buttons (Launch, Next, Truth/Bluff)<br>• Counter badges and level numbers |
| **Inter** | `300`, `400`, `500`, `600`, `700` | `font-inter`<br>`body` (global default) | **Primary Body & Narration**<br>• Global base text throughout the entire app<br>• AIRA dialogue & narrative script panels<br>• Quiz questions and explanation cards |
| **Exo 2** | `300`, `400`, `500`, `600`, `700` | `font-exo` | **Secondary Tech & Telemetry**<br>• Secondary technical metrics, spec sheets, charts, and telemetry |
| **Fredoka** | `600`, `700` | `.font-playful` | **Playful / Child-Friendly Accent**<br>• Gamified praise alerts, XP gains, fun facts, and achievement banners |
| **Sniglet** | `800` | `.font-playful` (fallback) | **Companion Mascot Accents**<br>• Friendly companion speech bubbles and celebratory popups |

---

## 3. Color Palette Reference

Configured in [tailwind.config.js](file:///Users/apple/Desktop/Stellar%20X%20demo%20/tailwind.config.js#L9-L25) and [src/index.css](file:///Users/apple/Desktop/Stellar%20X%20demo%20/src/index.css):

### A. Deep Space Canvas (Base Backgrounds)
| Token | Hex Code | Purpose |
| :--- | :--- | :--- |
| `space-deep` | `#050510` | Global body & canvas background |
| `space-dark` | `#0a0a1a` | Secondary dark containers, scrollbar track |
| `space-navy` | `#0d0d2b` | Deep-space card and panel surface base |
| `space-purple` | `#1a0a3d` | Nebula gradient depth tone |

### B. Neon & Sci-Fi Accents (UI Highlights & Glows)
| Token | Hex Code | Purpose |
| :--- | :--- | :--- |
| `neon-blue` | `#00d4ff` | Primary interactive brand color, laser accents, HUD borders |
| `neon-purple` | `#8b5cf6` | Secondary accent, cosmic gradients, mission cards |
| `neon-pink` | `#f472b6` | Holographic highlight accent |
| `neon-cyan` | `#06b6d4` | Secondary cyan for status badges & telemetry |

### C. AI Companion & Rewards (AIRA / Nova / Gamification)
| Token | Hex Code | Purpose |
| :--- | :--- | :--- |
| `nova-gold` | `#fbbf24` | AIRA / Nova companion dialogue, XP rewards, stars |
| `nova-amber` | `#f59e0b` | Warm secondary companion glow & gradient stop |

### D. Status & Feedback States
| Token | Hex Code | Purpose |
| :--- | :--- | :--- |
| `success-green` | `#22c55e` | Correct answers, "Truth" button, positive telemetry |
| `danger-red` | `#ef4444` | Incorrect answers, "Bluff" button, warning/error states |

### E. Planetary & Celestial Accents
| Token | Hex Code | Purpose |
| :--- | :--- | :--- |
| `sun-orange` | `#ff6b35` | Sun visualizations & solar thermal elements |
| `mars-red` | `#c0392b` | Mars terrain & planetary features |
| `moon-gray` | `#b0b0c0` | Lunar surface & satellite hardware metal |

### F. Stellar Spectral Classification (Three.js Starfield)
Used in [src/shared/graphics/environment/RichStarfield.tsx](file:///Users/apple/Desktop/Stellar%20X%20demo%20/src/shared/graphics/environment/RichStarfield.tsx#L18-L25):
* **Class O / B (Blue giant):** `#9bb0ff`
* **Class A (White-Blue):** `#aabfff`
* **Class F (White):** `#cad8ff`
* **Class G (Yellow / Sun-like):** `#fff4ea`
* **Class K (Orange):** `#ffd2a1`
* **Class M (Red dwarf):** `#ffcc6f`

---

## 4. Signature Gradients & Glassmorphism

### Gradients
* **Deep Space Gradient:** `linear-gradient(135deg, #050510 0%, #0d0d2b 50%, #1a0a3d 100%)`
* **Primary Neon Glow:** `linear-gradient(135deg, #00d4ff, #8b5cf6)`
* **Hologram Shimmer:** `linear-gradient(135deg, #00d4ff, #8b5cf6, #f472b6)`
* **Nova Gold / Solar:** `linear-gradient(135deg, #fbbf24, #f59e0b, #ef6c00)`
* **Frosted Glass:** `linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 100%)`

### Glassmorphism Styles ([src/index.css](file:///Users/apple/Desktop/Stellar%20X%20demo%20/src/index.css#L45-L64))
* **`.glass`**: Background `linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))`, `backdrop-filter: blur(20px)`, border `rgba(255,255,255,0.1)`.
* **`.glass-strong`**: Background `linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0.06))`, `backdrop-filter: blur(30px)`, border `rgba(255,255,255,0.15)`.
* **`.glass-dark`**: Background `linear-gradient(135deg, rgba(0,0,0,0.4), rgba(0,0,0,0.2))`, `backdrop-filter: blur(20px)`, border `rgba(255,255,255,0.08)`.

---

## 5. Interaction & Motion Rules

Referenced from [docs/UI_guide.md](file:///Users/apple/Desktop/Stellar%20X%20demo%20/docs/UI_guide.md) and [docs/product_rules.md](file:///Users/apple/Desktop/Stellar%20X%20demo%20/docs/product_rules.md):

1. **Transitions:**
   * Minimum duration: `500ms`
   * Easing: `ease-in-out` or `cubic-bezier(0.34, 1.56, 0.64, 1)`
   * Strict rule: **No abrupt cuts**
2. **Interactive Elements Lifecycle:**
   * **Rest:** Subtle ambient glow or pulse
   * **Hover:** Elevated glow + `scale(1.05)` transform
   * **Trigger:** Tiny particle burst / ripple
   * **Active / Click:** Tactile feedback with state confirmation
