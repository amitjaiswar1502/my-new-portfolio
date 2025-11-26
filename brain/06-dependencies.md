# Dependencies

## Production Dependencies

### Core Framework
- **next@16.0.4** - React framework with App Router
- **react@19.2.0** - React library
- **react-dom@19.2.0** - React DOM renderer

### UI & Styling
- **tailwindcss@^4** - Utility-first CSS framework
- **@tailwindcss/postcss@^4** - PostCSS plugin for Tailwind v4
- **@radix-ui/react-slot@1.2.4** - Slot component for composition
- **@radix-ui/react-dialog@1.1.15** - Dialog/Sheet component primitives

### Component Libraries
- **class-variance-authority@0.7.1** - Component variant management
- **clsx@2.1.1** - Conditional className utility
- **tailwind-merge@3.4.0** - Merge Tailwind classes intelligently

### Animation
- **framer-motion@12.23.24** - Animation library for React

### Icons
- **lucide-react@0.554.0** - Icon library

### Theme Management
- **next-themes@0.4.6** - Theme provider for Next.js

## Development Dependencies

### TypeScript
- **typescript@^5** - TypeScript compiler
- **@types/node@^20** - Node.js type definitions
- **@types/react@^19** - React type definitions
- **@types/react-dom@^19** - React DOM type definitions

### Linting & Formatting
- **eslint@^9** - JavaScript linter
- **eslint-config-next@16.0.4** - Next.js ESLint configuration

## Package Manager

- **pnpm** - Preferred package manager (as per project rules)

## Dependency Purposes

### ShadCN UI Components
ShadCN UI components are installed via CLI and include their own dependencies:
- Radix UI primitives for accessible components
- Tailwind CSS for styling
- Class variance authority for variants

### Animation Stack
- **Framer Motion**: Primary animation library
  - Handles scroll animations
  - Provides hover effects
  - Manages transitions
  - GPU-accelerated animations

### Theme System
- **next-themes**: Handles theme switching
  - System preference detection
  - Local storage persistence
  - SSR-safe implementation

### Utility Libraries
- **clsx**: Conditional class names
- **tailwind-merge**: Prevents class conflicts
- **class-variance-authority**: Component variants

## Installation Commands

### Initial Setup
```bash
pnpm add framer-motion class-variance-authority clsx tailwind-merge lucide-react next-themes
```

### ShadCN UI
```bash
npx shadcn@latest init
npx shadcn@latest add button card input sheet
```

## Version Notes

- **Next.js 16.0.4**: Newer than required 15.x, fully compatible
- **React 19.2.0**: Latest stable with Next.js 16
- **Tailwind CSS v4**: Latest version with PostCSS plugin
- **Framer Motion 12.x**: Latest stable version

## Future Dependencies (Potential)

- **@react-three/fiber**: If 3D elements are added
- **three**: If 3D elements are added
- **gsap**: Alternative animation library (if needed)
- **react-hook-form**: For form management
- **zod**: For form validation
- **@vercel/analytics**: For analytics
- **@next/mdx**: If blog is added

## Dependency Management

- All dependencies are locked in `pnpm-lock.yaml`
- Use `pnpm` for all package operations
- Keep dependencies up to date for security
- Review breaking changes before major updates

