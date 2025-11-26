# Design System

## Color System

### ShadCN Color Variables

The color system uses HSL values for better theme support:

#### Light Mode
```css
--background: 0 0% 100%;
--foreground: 222.2 84% 4.9%;
--card: 0 0% 100%;
--card-foreground: 222.2 84% 4.9%;
--primary: 222.2 47.4% 11.2%;
--primary-foreground: 210 40% 98%;
--secondary: 210 40% 96.1%;
--secondary-foreground: 222.2 47.4% 11.2%;
--muted: 210 40% 96.1%;
--muted-foreground: 215.4 16.3% 46.9%;
--accent: 210 40% 96.1%;
--accent-foreground: 222.2 47.4% 11.2%;
--border: 214.3 31.8% 91.4%;
--input: 214.3 31.8% 91.4%;
--ring: 222.2 84% 4.9%;
```

#### Dark Mode
```css
--background: 222.2 84% 4.9%;
--foreground: 210 40% 98%;
--card: 222.2 84% 4.9%;
--card-foreground: 210 40% 98%;
--primary: 210 40% 98%;
--primary-foreground: 222.2 47.4% 11.2%;
--secondary: 217.2 32.6% 17.5%;
--secondary-foreground: 210 40% 98%;
--muted: 217.2 32.6% 17.5%;
--muted-foreground: 215 20.2% 65.1%;
--accent: 217.2 32.6% 17.5%;
--accent-foreground: 210 40% 98%;
--border: 217.2 32.6% 17.5%;
--input: 217.2 32.6% 17.5%;
--ring: 212.7 26.8% 83.9%;
```

### Color Usage

- **Background**: Main page background
- **Foreground**: Primary text color
- **Card**: Card backgrounds
- **Primary**: Primary actions, links, accents
- **Secondary**: Secondary actions, backgrounds
- **Muted**: Subtle text, placeholders
- **Accent**: Accent colors for highlights
- **Border**: Border colors
- **Input**: Input field borders
- **Ring**: Focus ring colors

## Animation System

### Framer Motion Variants

Located in `lib/animations.ts`:

#### Fade In
```typescript
fadeIn: {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5 } }
}
```

#### Fade In Up
```typescript
fadeInUp: {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
}
```

#### Fade In Down
```typescript
fadeInDown: {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
}
```

#### Scale In
```typescript
scaleIn: {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: "easeOut" } }
}
```

#### Stagger Container
```typescript
staggerContainer: {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}
```

### Animation Principles

1. **Subtle**: Animations are subtle and don't distract
2. **Fast**: Most animations are 0.3-0.5s
3. **Smooth**: Use easeOut for natural feel
4. **Performance**: Use transform and opacity for GPU acceleration
5. **Accessibility**: Respect prefers-reduced-motion

### Animation Usage

- **Page Load**: Fade in animations
- **Scroll**: Trigger animations when in viewport
- **Hover**: Scale and shadow changes
- **Transitions**: Smooth color and position changes

## Typography System

See [03-typography-whitespace-guidelines.md](./03-typography-whitespace-guidelines.md) for detailed typography specifications.

### Font Stack

- **Primary**: Geist Sans (via next/font)
- **Monospace**: Geist Mono (for code)
- **Fallback**: system-ui, sans-serif

## Spacing System

See [03-typography-whitespace-guidelines.md](./03-typography-whitespace-guidelines.md) for detailed spacing specifications.

### Base Unit: 4px

All spacing uses multiples of 4px for consistency.

## Border Radius

- **Default**: 0.5rem (8px) - `--radius: 0.5rem`
- **Buttons**: Rounded-md (6px)
- **Cards**: Rounded-lg (8px)
- **Full**: Rounded-full for pills/badges

## Shadows

- **Card**: `shadow-sm` - Subtle shadow for cards
- **Hover**: `hover:shadow-lg` - Enhanced shadow on hover
- **Header**: Backdrop blur effect when scrolled

## Breakpoints

- **Mobile**: < 426px (custom smDevice)
- **Tablet**: 426px - 768px (sm: 640px, md: 768px)
- **Desktop**: 768px+ (lg: 1024px, xl: 1280px)

## Component Variants

### Button Variants
- `default`: Primary action
- `outline`: Secondary action
- `ghost`: Tertiary action
- `secondary`: Alternative primary
- `destructive`: Destructive action
- `link`: Link-style button

### Button Sizes
- `sm`: Small (h-9)
- `default`: Default (h-10)
- `lg`: Large (h-11)
- `icon`: Icon only (h-10 w-10)

## Theme System

### Theme Provider

Uses `next-themes` for theme management:
- System preference detection
- Manual toggle
- Persistent storage
- SSR-safe

### Theme Toggle

- Sun icon for light mode
- Moon icon for dark mode
- Smooth icon transitions
- Accessible with screen reader support

## Accessibility

- **Color Contrast**: WCAG AA compliant
- **Focus States**: Visible focus rings
- **Keyboard Navigation**: Full keyboard support
- **Screen Readers**: ARIA labels and semantic HTML
- **Reduced Motion**: Respects prefers-reduced-motion

## Responsive Design

- **Mobile First**: Base styles for mobile
- **Progressive Enhancement**: Add features for larger screens
- **Flexible Layouts**: Grid and Flexbox for responsive layouts
- **Touch Friendly**: Adequate touch targets (min 44x44px)

