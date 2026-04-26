---
name: Kinetic Glass
colors:
  surface: '#f9fbea'
  surface-dim: '#d9dccb'
  surface-bright: '#f9fbea'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f5e4'
  surface-container: '#edefde'
  surface-container-high: '#e7ead9'
  surface-container-highest: '#e1e4d3'
  on-surface: '#191d13'
  on-surface-variant: '#434937'
  inverse-surface: '#2e3226'
  inverse-on-surface: '#f0f2e1'
  outline: '#747a65'
  outline-variant: '#c3c9b1'
  surface-tint: '#496800'
  primary: '#496800'
  on-primary: '#ffffff'
  primary-container: '#9acd32'
  on-primary-container: '#3a5400'
  inverse-primary: '#a3d73c'
  secondary: '#446180'
  on-secondary: '#ffffff'
  secondary-container: '#bcdafe'
  on-secondary-container: '#43607e'
  tertiary: '#913998'
  on-tertiary: '#ffffff'
  tertiary-container: '#fc99ff'
  on-tertiary-container: '#7b2484'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#bef456'
  primary-fixed-dim: '#a3d73c'
  on-primary-fixed: '#131f00'
  on-primary-fixed-variant: '#364e00'
  secondary-fixed: '#d0e4ff'
  secondary-fixed-dim: '#acc9ed'
  on-secondary-fixed: '#001d35'
  on-secondary-fixed-variant: '#2b4967'
  tertiary-fixed: '#ffd6fb'
  tertiary-fixed-dim: '#fea9ff'
  on-tertiary-fixed: '#36003d'
  on-tertiary-fixed-variant: '#751e7e'
  background: '#f9fbea'
  on-background: '#191d13'
  surface-variant: '#e1e4d3'
typography:
  display:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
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
  label-bold:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  gutter: 24px
  margin: 32px
---

## Brand & Style

This design system is built for a high-performance transport environment where efficiency and reliability are paramount. The visual language balances the high-energy "Lime" of movement with the "Deep Blue" of corporate stability. 

The core style is a refined **Minimalism** blended with **Glassmorphism**. By using translucent layers and backdrop blurs, the UI feels lightweight and fast—mirroring the streamlined nature of modern logistics. This approach creates a sense of depth without clutter, using plenty of whitespace to ensure that critical transport data remains the focal point. The emotional response is one of calm precision and forward-thinking professionalism.

## Colors

The palette is anchored by a vibrant Lime Green, used strategically for primary actions, success states, and progress indicators to signify movement and "go." This is grounded by a Deep Dark Blue, which provides necessary gravitas and is used for primary text and structural elements like headers and navigation.

The background is a crisp, airy off-white, preventing the interface from feeling clinical while providing the necessary contrast for glass-based components. Functional neutrals are tinted with a hint of blue to maintain a cohesive, cool-toned atmosphere.

## Typography

This design system utilizes **Inter** for its exceptional legibility and modern, neutral characteristics. To project a bold and efficient brand voice, headlines utilize heavy weights (700-800) with slightly tightened letter-spacing. 

The typographic hierarchy is strictly maintained to guide users through complex transport data. Body text is kept clean and spacious to ensure readability in mobile contexts (e.g., drivers or commuters on the move), while uppercase labels are used for metadata to create a distinct visual texture compared to prose.

## Layout & Spacing

This design system employs a **fluid grid** model based on an 8px rhythmic scale. The layout is designed to breathe, utilizing aggressive margins (32px+) to separate distinct content areas. 

In dashboard views, a 12-column grid is used for desktop, collapsing to a single-column flow for mobile. Horizontal spacing (gutters) is kept generous at 24px to prevent information density from feeling overwhelming, ensuring that "Lite" theme characteristics are preserved even in data-heavy screens.

## Elevation & Depth

Depth is communicated through **Glassmorphism** and subtle, diffused shadows. Surfaces are not opaque; they utilize semi-transparent white fills (70-80% opacity) with a background blur (12px - 20px) to allow colors from the background or other elements to softly bleed through.

Shadows are "ambient"—meaning they are wide-reaching, low-opacity, and tinted with the secondary color (#1B3A57) rather than pure black. This creates a soft lift that feels natural and premium. Higher elevation levels (like modals or tooltips) use a more pronounced blur and a slightly darker shadow to indicate priority.

## Shapes

The shape language is consistently **Rounded**, using a 0.5rem (8px) base radius. This strikes a balance between the friendliness required for a consumer-facing app and the structural precision required for a logistics company. 

Secondary elements like tags or "status pills" may occasionally use a fully rounded (pill-shaped) style to differentiate them from interactive buttons or layout cards, creating a clear distinction between "objects" and "actions."

## Components

### Buttons
Primary buttons use a solid Lime Green background with the Deep Blue text for maximum contrast. Secondary buttons are "Glass" style: a subtle white stroke, backdrop blur, and no fill, creating a lightweight interactive feel.

### Cards & Containers
Cards are the primary structural unit. They must feature a subtle 1px white border (inner glow) and the standard backdrop blur. Shadows are only applied to the primary container cards to separate them from the base background.

### Input Fields
Inputs are minimal, featuring a light grey background that transitions to a Lime Green border on focus. Labels are positioned above the field in the `label-bold` style for immediate scanning.

### Transport-Specific Components
- **Route Tracker:** A vertical timeline component using the Lime Green for the "current" path and Deep Blue for "completed" stops.
- **Glass Chips:** Small, translucent status indicators (e.g., "In Transit", "Delayed") that sit atop cards without obscuring the background imagery or color.
- **Data Cards:** High-contrast modules specifically for metrics like "Estimated Time of Arrival," using the `display` typographic style for the primary figure.