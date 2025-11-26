# Typography & Whitespace Guidelines

## Typography System

### Font Scale

All typography uses a consistent scale based on 1rem = 16px:

- **h1**: 3rem (48px)
  - Line height: 1.2
  - Letter spacing: -0.02em
  - Font weight: 700
  - Mobile: 2.25rem (36px)

- **h2**: 2.25rem (36px)
  - Line height: 1.25
  - Letter spacing: -0.01em
  - Font weight: 600
  - Mobile: 1.875rem (30px)

- **h3**: 1.875rem (30px)
  - Line height: 1.3
  - Letter spacing: -0.01em
  - Font weight: 600
  - Mobile: 1.5rem (24px)

- **h4**: 1.5rem (24px)
  - Line height: 1.35
  - Letter spacing: 0
  - Font weight: 600

- **h5**: 1.25rem (20px)
  - Line height: 1.4
  - Letter spacing: 0
  - Font weight: 500

- **h6**: 1.125rem (18px)
  - Line height: 1.45
  - Letter spacing: 0
  - Font weight: 500

- **Body (p)**: 1rem (16px)
  - Line height: 1.75 (comfortable reading)
  - Letter spacing: 0
  - Font weight: 400

- **Small**: 0.875rem (14px)
  - Line height: 1.6
  - Letter spacing: 0
  - Font weight: 400

### Text Width for Readability

- **Standard content**: `max-width: 65ch` (`.text-content`)
- **Wide content**: `max-width: 75ch` (`.text-content-wide`)

This ensures optimal reading experience with 65-75 characters per line.

## Whitespace System

### Base Unit: 4px

All spacing uses multiples of 4px for consistency:

- **xs**: 4px (0.25rem)
- **sm**: 8px (0.5rem)
- **md**: 12px (0.75rem)
- **base**: 16px (1rem)
- **lg**: 24px (1.5rem)
- **xl**: 32px (2rem)
- **2xl**: 48px (3rem)
- **3xl**: 64px (4rem)
- **4xl**: 96px (6rem)

### Section Spacing

- **Desktop**: 64-96px (4-6rem) between major sections
- **Tablet**: 48-64px (3-4rem) between major sections
- **Mobile**: 48-64px (3-4rem) between major sections

Implementation:
- `py-16` (64px) on mobile
- `sm:py-20` (80px) on tablet
- `lg:py-24` (96px) on desktop

### Component Spacing

- **Between cards**: 24-32px (1.5-2rem) - `gap-8` (32px)
- **Between form fields**: 16-20px (1-1.25rem) - `space-y-4` (16px)
- **Between related elements**: 12-16px (0.75-1rem) - `gap-3` (12px) or `gap-4` (16px)
- **Internal card padding**: 16-24px (1-1.5rem) - `p-6` (24px)

### Container Padding

- **Mobile**: 16px (1rem) horizontal - `px-4`
- **Tablet**: 24px (1.5rem) horizontal - `sm:px-6`
- **Desktop**: 32-48px (2-3rem) horizontal - `lg:px-8` (32px)

### Visual Rhythm

- Maintain consistent spacing relationships
- Use even numbers for spacing (easier on the eyes)
- Create visual breathing room without excessive gaps
- Ensure balanced whitespace throughout

## Implementation in Code

### CSS Classes

```css
/* Typography */
.text-content {
  max-width: 65ch;
}

.text-content-wide {
  max-width: 75ch;
}

/* Spacing utilities use Tailwind defaults which follow 4px base */
```

### Tailwind Usage

- Section padding: `px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24`
- Card gaps: `gap-8` (32px)
- Form spacing: `space-y-4` (16px)
- Element gaps: `gap-3` (12px) or `gap-4` (16px)

## Critical Rules

1. **Never use arbitrary spacing values** - always use the defined scale
2. **Maintain consistent line heights** - headings tighter (1.2-1.3), body comfortable (1.75)
3. **Limit text width** - always use max-width constraints for readability
4. **Use even spacing** - all spacing should be multiples of 4px
5. **Create visual hierarchy** - use spacing to guide the eye
6. **Maintain vertical rhythm** - consistent spacing between related elements

