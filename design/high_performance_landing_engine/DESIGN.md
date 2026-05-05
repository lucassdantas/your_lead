---
name: High-Performance Landing Engine
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#434655'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#565e74'
  on-secondary: '#ffffff'
  secondary-container: '#dae2fd'
  on-secondary-container: '#5c647a'
  tertiary: '#6a1edb'
  on-tertiary: '#ffffff'
  tertiary-container: '#8343f4'
  on-tertiary-container: '#f7edff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#dae2fd'
  secondary-fixed-dim: '#bec6e0'
  on-secondary-fixed: '#131b2e'
  on-secondary-fixed-variant: '#3f465c'
  tertiary-fixed: '#eaddff'
  tertiary-fixed-dim: '#d2bbff'
  on-tertiary-fixed: '#25005a'
  on-tertiary-fixed-variant: '#5a00c6'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  h1:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  h2:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  h3:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
  mono-label:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  container-max: 1440px
  sidebar-width: 280px
  gutter: 24px
  margin-page: 40px
---

## Brand & Style

The brand personality is authoritative yet empowering, designed for marketers and developers who demand both speed and granular control. The aesthetic is "Corporate Modern" with a heavy emphasis on precision and functional clarity. 

The design system utilizes high-density information layouts balanced by expansive white space to prevent cognitive overload. It avoids unnecessary ornamentation, favoring a "tech-forward" minimalism where the UI recedes to let the user's content take center stage. The emotional response should be one of confidence and reliability—mimicking the stability of a high-end IDE while maintaining the accessibility of a visual builder.

## Colors

This design system uses a logic-driven color palette. The **Primary Indigo (#2563EB)** is the "Action Color," reserved for primary CTAs, active states, and progress indicators. The **Secondary Slate (#0F172A)** provides grounding for sidebars and headers, ensuring a strong structural hierarchy.

While the default system state is **Light**, the editor environment supports a **Dual-Mode** philosophy. The canvas (the user's work) can be toggled, while the UI chrome utilizes a deep, neutral dark mode in the editor view to minimize glare and maximize focus. Use subtle semantic success/error colors (Emerald/Rose) sparingly for status feedback.

## Typography

The typography system is built entirely on **Inter**, optimized for screen readability and a neutral technical feel. To add a slight "tech" edge for developers, **Space Grotesk** is introduced exclusively for small labels, coordinates, and technical metadata.

Tighten letter-spacing on larger headings to maintain a modern, compact look. Increase line-height on body text to ensure readability within documentation and property panels. Hierarchy should be established primarily through weight shifts and scale rather than color.

## Layout & Spacing

This design system employs a **Fixed Grid** model for the main dashboard and a **Fluid Layout** for the editor canvas. The dashboard uses a 12-column grid with a 1440px max-width to maintain focus. 

The editor interface uses a "Holy Grail" layout: a fixed left sidebar for components, a fixed right sidebar for properties, and a fluid central canvas. All spacing is derived from a 4px base unit to ensure perfectly aligned property panels and consistent padding within complex data tables and input forms.

## Elevation & Depth

To maintain a "clean tech" aesthetic, depth is created through **Tonal Layers** and **Low-Contrast Outlines** rather than heavy shadows. 

1.  **Level 0 (Base):** Solid background.
2.  **Level 1 (Panels):** Defined by a 1px border (#E2E8F0 in light, #1E293B in dark).
3.  **Level 2 (Popovers/Modals):** Subtle ambient shadow (15% opacity, 20px blur) with a solid border to maintain crispness.
4.  **Active State:** Use a 2px primary-colored "focus ring" or border to indicate selection within the editor canvas.

Glassmorphism is used exclusively for top navigation bars (backdrop-blur: 12px) to provide a sense of orientation without distracting from the content.

## Shapes

The shape language is **Soft (0.25rem)**. This provides a professional, "tooled" look that feels more precise than fully rounded components. 

Buttons and input fields should strictly adhere to the 4px (0.25rem) radius. Large containers, such as dashboard cards or the editor canvas preview, can scale up to `rounded-lg` (8px) to soften the overall composition of the page. Avoid pill-shapes for anything other than status tags (Chips).

## Components

-   **Buttons:** Primary buttons use a solid indigo fill with white text. Secondary buttons use a ghost style with a subtle border.
-   **Inputs:** Use high-contrast labels. In the editor, inputs should be compact (32px height) with internal labels to maximize space.
-   **Chips/Tags:** Used for status (Published, Draft) and category filtering. Use a semi-transparent background of the primary or semantic color.
-   **Property Panels:** Collapsible accordion sections with subtle dividers. Use 12px "Mono-label" for property titles.
-   **Editor Nodes:** Elements on the canvas should have a "hover-state" blue outline. Selected states should include "handle" icons at the corners for resizing.
-   **Lists:** High-density lists with hover-active states for navigating page layers (Layer Tree).