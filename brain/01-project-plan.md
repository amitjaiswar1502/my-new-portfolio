# Portfolio Redesign - Project Plan

## Overview

Complete portfolio redesign with Next.js 15+, Tailwind CSS, ShadCN UI, and Framer Motion. Builds on existing setup to add component structure, sections, and animations.

## Current State Analysis ✓

**Already Completed:**
- Next.js 16.0.4 installed (newer than 15.x requirement - no upgrade needed)
- React 19.2.0 (compatible)
- Tailwind CSS v4 configured with PostCSS plugin
- TypeScript configured with path aliases (`@/*` maps to root)
- App Router structure in place (`app/` directory)
- Basic dark mode CSS variables set up (`--background`, `--foreground`)
- Geist fonts configured (Geist Sans & Geist Mono)
- Default template page exists (needs replacement)

**What's Missing:**
- ShadCN UI not installed
- Framer Motion not installed
- No component structure (components/, lib/, hooks/ directories)
- No portfolio sections
- No theme provider/theme toggle
- No navigation/header/footer

## Phase 0: Preparation & Setup

### 1. Next.js Status ✓
- Next.js 16.0.4 is already installed and compatible
- React 19.2.0 is compatible
- No upgrade needed - proceed with current version

### 2. Install Core Dependencies
- **ShadCN UI**: Initialize shadcn/ui
  - Run `npx shadcn@latest init` to create `components.json`
  - Configure paths, style, and theme settings
  - Install base components: Button, Card, Input
- **Framer Motion**: Install for microinteractions
  - Install `framer-motion` package
- **Required utilities** (ShadCN dependencies):
  - `class-variance-authority` - Component variants
  - `clsx` - className utility
  - `tailwind-merge` - Merge Tailwind classes
  - `lucide-react` - Icons
  - Radix UI primitives (installed automatically by ShadCN)

### 3. Configure Design System
- **Typography**: 
  - Keep existing Geist fonts (already in `app/layout.tsx`)
  - Implement typography scale in `globals.css` with CSS variables
  - Define heading and body text styles following the typography system
  - Set up utility classes for consistent typography
- **Whitespace**: 
  - Extend Tailwind spacing scale if needed (4px base unit)
  - Create spacing utility classes in `globals.css`
  - Define section spacing variables
  - Set up container max-widths with proper padding
- **Colors**: 
  - Extend existing CSS variables in `globals.css`
  - Add ShadCN color system variables (primary, secondary, accent, etc.)
  - Enhance dark mode colors (extend existing `@media (prefers-color-scheme: dark)`)
  - Ensure sufficient contrast ratios for text readability
- **Animation Guidelines**:
  - Create `lib/animations.ts` with Framer Motion variants
  - Define transition presets (fade, slide, scale)
  - Create reusable animation utilities
  - Keep animations subtle to maintain visual comfort

### 4. Project Structure Setup
- Create directories:
  - `components/ui/` - ShadCN UI components (created by shadcn init)
  - `components/sections/` - Page sections (Hero, About, Projects, etc.)
  - `components/layout/` - Layout components (Header, Footer)
  - `lib/` - Utilities and helpers
  - `hooks/` - Custom React hooks
  - `types/` - TypeScript type definitions
- Path aliases already configured in `tsconfig.json` (`@/*`)

### 5. Configuration Files
- **Tailwind CSS v4**: 
  - Currently using PostCSS plugin (no config file needed)
  - May create `tailwind.config.ts` if custom theme extensions needed
- **Next.js Config** (`next.config.ts`):
  - Add image optimization settings
  - Add performance optimizations
- **ShadCN UI**: 
  - `components.json` created by `npx shadcn@latest init`

## Phase 1: Structure & Basic Layout

### 1. Global Layout Setup (`app/layout.tsx`)
- **Current state**: Basic layout with fonts and metadata exists
- **Updates needed**:
  - Add theme provider component (light/dark mode toggle)
  - Update metadata with portfolio-specific SEO info
  - Add smooth scroll behavior
  - Keep existing font configuration (Geist)
  - Ensure proper HTML structure
  - Apply base typography styles globally

### 2. Main Sections Skeleton
Create basic structure for each section with consistent typography and spacing (subtle Framer Motion animations):

- **Hero Section** (`components/sections/Hero.tsx`)
  - Hero title (h1) with proper typography scale
  - Subtitle with comfortable line height
  - CTA buttons with Framer Motion hover effects
  - Consistent padding and spacing (64-96px section spacing)
  - Max-width for text readability (65-75ch)
- **About Section** (`components/sections/About.tsx`)
  - About content with comfortable line height (1.75)
  - Image/avatar placeholder with proper spacing
  - Balanced layout with consistent gaps (24-32px)
  - Text content with max-width constraint
- **Projects Section** (`components/sections/Projects.tsx`)
  - Project grid/list structure with even spacing (24-32px gaps)
  - Project card component with hover animations
  - Consistent card padding (16-24px)
  - Proper spacing between cards
- **Skills Section** (`components/sections/Skills.tsx`)
  - Skills display area with balanced spacing
  - Even distribution of skill items (16-24px gaps)
  - Consistent typography for skill labels
- **Contact Section** (`components/sections/Contact.tsx`)
  - Contact form structure with proper input spacing (16-20px)
  - Social links with consistent gaps (12-16px)
  - Comfortable form field spacing
  - Text content with readable max-width
- **Footer** (`components/layout/Footer.tsx`)
  - Footer content and links
  - Consistent padding (32-48px)
  - Proper spacing between footer elements

### 3. Layout Components
- **Header/Navigation** (`components/layout/Header.tsx`)
  - Navigation menu with consistent spacing
  - Theme toggle button
  - Mobile menu (responsive) using Sheet component
  - Proper padding (16px mobile, 24px tablet, 32px desktop)
- **Theme Toggle** (`components/ui/theme-toggle.tsx`)
  - Light/dark mode switcher using ShadCN components
  - Consistent sizing and spacing

### 4. Responsive Design
- Ensure all sections work on:
  - Mobile (< 426px) - 16px padding, adjusted spacing
  - Tablet (426px - 768px) - 24px padding, medium spacing
  - Desktop (768px+) - 32-48px padding, full spacing
- Use Tailwind responsive utilities
- Maintain typography scale across breakpoints
- Adjust spacing proportionally for smaller screens
- Test breakpoints thoroughly

### 5. ShadCN UI Integration
- Install base components via ShadCN CLI:
  - Button
  - Card
  - Input (for contact form)
  - Sheet (for mobile menu)
- Customize components to match design system
- Ensure proper dark mode support
- Apply consistent spacing and typography to all components

### 6. Framer Motion Setup
- Create `lib/animations.ts` with animation variants
- Add microinteractions:
  - Button hover/click effects
  - Card hover animations
  - Section fade-in on scroll
  - Smooth transitions
- Keep animations subtle and performant
- Ensure animations don't disrupt reading flow or visual rhythm

### 7. Performance Optimization
- Use `next/image` for all images
- Implement code splitting
- Lazy load sections below fold
- Optimize font loading (already using `next/font`)
- Set up proper loading states

### 8. Main Page Structure (`app/page.tsx`)
- Replace default template with portfolio structure
- Implement single-page scroll structure
- Add smooth scroll behavior
- Set up section navigation/anchors
- Integrate all section components
- Apply consistent spacing between sections (64-96px desktop, 48-64px mobile)
- Ensure proper vertical rhythm
- Implement lazy loading for below-fold sections

## Files to Create

### New Files:
- `components.json` - ShadCN UI configuration (created by init)
- `components/ui/button.tsx` - ShadCN Button component
- `components/ui/card.tsx` - ShadCN Card component
- `components/ui/input.tsx` - ShadCN Input component
- `components/ui/sheet.tsx` - ShadCN Sheet component (for mobile menu)
- `components/ui/theme-toggle.tsx` - Theme switcher
- `components/ui/theme-provider.tsx` - Theme provider wrapper
- `components/layout/Header.tsx` - Navigation header
- `components/layout/Footer.tsx` - Footer component
- `components/sections/Hero.tsx` - Hero section
- `components/sections/About.tsx` - About section
- `components/sections/Projects.tsx` - Projects section
- `components/sections/Skills.tsx` - Skills section
- `components/sections/Contact.tsx` - Contact section
- `lib/utils.ts` - Utility functions (cn helper for className merging)
- `lib/animations.ts` - Framer Motion variants and utilities

### Files to Modify:
- `package.json` - Add dependencies (framer-motion, shadcn deps)
- `app/layout.tsx` - Add theme provider, update metadata
- `app/page.tsx` - Replace with portfolio section structure
- `app/globals.css` - Extend with typography scale, spacing system, ShadCN color variables
- `next.config.ts` - Add image optimization and performance settings

## Dependencies to Install

**Core dependencies:**
- `framer-motion` - Animation library
- `class-variance-authority` - Component variants
- `clsx` - className utility
- `tailwind-merge` - Merge Tailwind classes
- `lucide-react` - Icons
- `next-themes` - Theme management

**ShadCN UI dependencies** (installed automatically via `npx shadcn@latest init`):
- `@radix-ui/react-slot` - Slot component
- `@radix-ui/react-dialog` - Dialog component (used by Sheet)
- Other Radix UI primitives as needed

**Note**: Next.js 16.0.4, React 19.2.0, Tailwind CSS v4, and TypeScript are already installed.

## Implementation Notes

- Build on existing setup (no need to recreate base configuration)
- Use App Router (already in place)
- Maintain TypeScript strict mode
- Follow Next.js 16 best practices
- Ensure accessibility (a11y) from the start
- Set up proper error boundaries
- Add loading states where appropriate
- Keep code modular and reusable
- Use Framer Motion for all microinteractions (as requested)
- Integrate ShadCN UI components for consistent design system
- **CRITICAL**: Follow typography and whitespace guidelines strictly for visual comfort and consistency

