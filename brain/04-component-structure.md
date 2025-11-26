# Component Structure & Architecture

## Directory Structure

```
components/
├── ui/                    # ShadCN UI base components
│   ├── button.tsx
│   ├── card.tsx
│   ├── input.tsx
│   ├── sheet.tsx          # Mobile menu drawer
│   ├── theme-toggle.tsx
│   └── theme-provider.tsx
├── layout/                # Layout components
│   ├── Header.tsx         # Navigation with mobile menu
│   └── Footer.tsx         # Footer with social links
└── sections/              # Page sections
    ├── Hero.tsx           # Hero section with CTA
    ├── About.tsx          # About section with image
    ├── Projects.tsx       # Projects grid with cards
    ├── Skills.tsx         # Skills categorized display
    └── Contact.tsx        # Contact form and info
```

## Component Details

### Layout Components

#### Header (`components/layout/Header.tsx`)
- **Purpose**: Main navigation with theme toggle
- **Features**:
  - Sticky header with scroll detection
  - Desktop navigation menu
  - Mobile menu using Sheet component
  - Theme toggle button
  - Smooth animations on mount
- **Props**: None (self-contained)
- **Dependencies**: Sheet, ThemeToggle, Framer Motion

#### Footer (`components/layout/Footer.tsx`)
- **Purpose**: Footer with copyright and social links
- **Features**:
  - Copyright notice
  - Social media links (GitHub, LinkedIn, Twitter)
  - Responsive layout
- **Props**: None
- **Dependencies**: None

### Section Components

#### Hero (`components/sections/Hero.tsx`)
- **Purpose**: Landing section with main CTA
- **Features**:
  - Large heading with subtitle
  - CTA buttons (View Projects, Get in Touch)
  - Scroll indicator animation
  - Framer Motion stagger animations
- **Spacing**: Full viewport height, centered content
- **Dependencies**: Button, Framer Motion, Lucide icons

#### About (`components/sections/About.tsx`)
- **Purpose**: About me section
- **Features**:
  - Image placeholder (ready for avatar)
  - Two-column layout (image + text)
  - Technology tags
  - Scroll-triggered animations
- **Spacing**: Section padding, 12px gap between columns
- **Dependencies**: Framer Motion

#### Projects (`components/sections/Projects.tsx`)
- **Purpose**: Showcase portfolio projects
- **Features**:
  - Grid layout (1 col mobile, 2 tablet, 3 desktop)
  - Project cards with hover animations
  - Tags for technologies
  - View and Code buttons
  - Stagger animations
- **Spacing**: 32px gap between cards, 16px internal padding
- **Dependencies**: Card, Button, Framer Motion, Lucide icons

#### Skills (`components/sections/Skills.tsx`)
- **Purpose**: Display technical skills
- **Features**:
  - Categorized skills (Frontend, Backend, Tools)
  - Skill badges
  - Three-column grid
  - Scroll animations
- **Spacing**: 32px gap between categories, 12px gap between skills
- **Dependencies**: Framer Motion

#### Contact (`components/sections/Contact.tsx`)
- **Purpose**: Contact form and information
- **Features**:
  - Two-column layout (info + form)
  - Contact form with validation
  - Social links
  - Email link
  - Scroll animations
- **Spacing**: 48px gap between columns, 16px form field spacing
- **Dependencies**: Card, Input, Button, Framer Motion, Lucide icons

### UI Components (ShadCN)

All UI components are from ShadCN UI and follow their design system:

- **Button**: Multiple variants (default, outline, ghost, etc.)
- **Card**: Container with header, content, footer
- **Input**: Form input with proper styling
- **Sheet**: Side drawer for mobile menu

### Utility Components

#### ThemeToggle (`components/ui/theme-toggle.tsx`)
- **Purpose**: Toggle between light/dark themes
- **Features**:
  - Sun/Moon icons
  - Smooth icon transitions
  - SSR-safe (handles hydration)
- **Dependencies**: next-themes, Button, Lucide icons

#### ThemeProvider (`components/ui/theme-provider.tsx`)
- **Purpose**: Wrapper for next-themes provider
- **Features**:
  - Type-safe wrapper
  - Passes all props to next-themes
- **Dependencies**: next-themes

## Component Patterns

### Animation Pattern

All sections use consistent animation pattern:

```tsx
<motion.div
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, margin: "-100px" }}
  variants={fadeInUp}
>
  {/* Content */}
</motion.div>
```

### Spacing Pattern

All sections follow consistent spacing:

```tsx
<section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
  <div className="container mx-auto max-w-6xl">
    {/* Content */}
  </div>
</section>
```

### Typography Pattern

Text content uses max-width constraints:

```tsx
<p className="text-content-wide mx-auto">
  {/* Text content */}
</p>
```

## File Organization

- **One component per file**: Each component has its own file
- **Named exports**: All components use named exports
- **TypeScript**: All components are fully typed
- **Client components**: Sections marked with `"use client"` for animations
- **Server components**: Layout components can be server components where possible

## Reusability

Components are designed to be:
- **Modular**: Each component is self-contained
- **Composable**: Components can be combined easily
- **Customizable**: Props allow for variations
- **Maintainable**: Clear structure and naming

## Future Enhancements

Potential additions:
- Blog section component
- Project detail modal
- Skill progress bars
- Testimonial carousel
- Custom cursor component
- 3D elements (if using Three.js)

