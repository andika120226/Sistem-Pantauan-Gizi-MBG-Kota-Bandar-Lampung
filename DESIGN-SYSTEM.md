<!-- ===============================================
     SIP-MBG Bandar Lampung - Design System Guide
     =============================================== -->

# 🎨 SIP-MBG Calm Vibes Design System

## Color Palette Reference

### Primary Colors

```
Soft Teal
#2E8B57
RGB(46, 139, 87)
HSL(147, 50%, 37%)
└─ Trust • Growth • Health • Nature
```

```
Navy Blue
#1A365D
RGB(26, 54, 93)
HSL(218, 56%, 23%)
└─ Trust • Authority • Professionalism • Security
```

### Supporting Colors

```
Slate Gray (Text)
#475569
RGB(71, 85, 105)
HSL(217, 19%, 35%)
└─ Readability • Hierarchy • Accessibility

Light Teal (Accent)
#D0E8E0
RGB(208, 232, 224)
HSL(147, 50%, 86%)
└─ Subtle • Friendly • Approachable

Light Navy
#E7EEF8
RGB(231, 238, 248)
HSL(217, 57%, 94%)
└─ Soft • Clean • Professional

Light Slate
#F1F5F9
RGB(241, 245, 249)
HSL(216, 33%, 97%)
└─ Neutral • Minimal • Clear

White
#FFFFFF
RGB(255, 255, 255)
└─ Clarity • Simplicity • Focus
```

### Status Colors

```
Success: #10B981 (Green)
Warning: #F59E0B (Amber)
Danger:  #EF4444 (Red)
Info:    #3B82F6 (Blue)
```

## Typography System

### Font Stack

```css
font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen",
  "Ubuntu", "Cantarell", sans-serif;
```

_System fonts for optimal performance and native feel_

### Heading Sizes

| Tag | Size            | Weight | Use Case       |
| --- | --------------- | ------ | -------------- |
| h1  | 3rem (48px)     | 800    | Page titles    |
| h2  | 2.25rem (36px)  | 700    | Section titles |
| h3  | 1.875rem (30px) | 700    | Subsections    |
| h4  | 1.5rem (24px)   | 700    | Card titles    |
| h5  | 1.25rem (20px)  | 700    | Small headers  |
| h6  | 1rem (16px)     | 600    | Labels         |

### Body Text

```
Default:  1rem (16px) / Line-height: 1.75
Small:    0.875rem (14px)
Tiny:     0.75rem (12px)
```

### Letter Spacing

- Normal: 0
- Headings: -0.02em (h1), -0.01em (h2)
- Labels: +0.8px (all caps)

## Spacing System

```css
--spacing-xs:  0.25rem  (4px)
--spacing-sm:  0.5rem   (8px)
--spacing-md:  1rem     (16px)
--spacing-lg:  1.5rem   (24px)
--spacing-xl:  2rem     (32px)
--spacing-2xl: 3rem     (48px)
```

## Shadow System

### Drop Shadows

```css
--shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.08)
--shadow: 0 4px 12px rgba(0, 0, 0, 0.1)
--shadow-hover: 0 12px 24px rgba(46, 139, 87, 0.15)
```

### Implementation

```css
/* Small elements */
box-shadow: var(--shadow-sm);

/* Cards (normal) */
box-shadow: var(--shadow);

/* Cards (hover) */
box-shadow: var(--shadow-hover);
```

## Border Radius Scale

```css
border-radius: 4px; /* Small elements (inputs) */
border-radius: 8px; /* Cards, modals */
border-radius: 12px; /* Large components */
border-radius: 50%; /* Circles, avatars */
```

## Animation & Transitions

### Easing Functions

```css
/* Smooth, natural movements */
cubic-bezier(0.4, 0, 0.2, 1)

/* Standard easing */
cubic-bezier(0.25, 0.46, 0.45, 0.94)

/* Ease-in-out */
cubic-bezier(0.4, 0, 0.4, 1)
```

### Duration Standards

```css
Fast:    0.15s (micro-interactions)
Normal:  0.3s  (standard transitions)
Slow:    0.6s  (page transitions)
```

### Common Animations

```css
/* Fade in up */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
animation: fadeInUp 0.6s ease-out;

/* Hover lift */
transform: translateY(-8px);
box-shadow: var(--shadow-hover);
```

## Button Styles

### Primary Button

```css
Background: Linear gradient (Teal → Navy)
Color: White
Padding: 0.875rem 2rem
Border-radius: 8px
Font-weight: 600
Box-shadow: var(--shadow-sm)

Hover:
  Background: Darker gradient
  Transform: translateY(-2px)
  Box-shadow: var(--shadow-hover)
```

### Secondary Button

```css
Background: Navy Blue
Color: White
(Similar styling to primary)
```

### Outline Button

```css
Background: Transparent
Border: 2px solid White
Color: White
```

## Form Elements

### Input Fields

```css
Padding: 0.875rem
Border: 1.5px solid #CBD5E1
Border-radius: 8px
Font-size: 1rem
Transition: all 0.3s ease

Focus:
  Border-color: #2E8B57
  Box-shadow: 0 0 0 4px rgba(46, 139, 87, 0.1)
  Background: rgba(46, 139, 87, 0.01)
```

### Labels

```css
Font-weight: 600
Color: #1A365D
Margin-bottom: 0.5rem
Font-size: 1rem
```

## Card Component

### Card Container

```css
Background: White
Border-radius: 12px
Box-shadow: var(--shadow)
Border: 1px solid #CBD5E1
Overflow: hidden

Hover:
  Box-shadow: var(--shadow-hover)
  Transform: translateY(-6px)
```

### Card Header

```css
Background: Linear gradient (#F1F5F9 to #D0E8E0)
Padding: 1.5rem
Border-bottom: 2px solid #2E8B57
```

### Card Body

```css
padding: 1.5rem;
```

### Card Footer

```css
Background: #F1F5F9
Padding: 1rem 1.5rem
Border-top: 1px solid #CBD5E1
```

## Navigation Component

### Navigation Links

```css
Color: White
Font-weight: 500
Position: relative
Padding-bottom: 4px
Opacity: 0.9

Hover:
  Opacity: 1
  Color: #D0E8E0

Active:
  Opacity: 1
  Color: #D0E8E0
  Font-weight: 700
  Underline: #2E8B57 (via ::after)
```

### Navigation Underline

```css
::after {
  Width: 0
  Height: 2px
  Background: Linear gradient (Teal → Light Teal)
  Transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1)
}

On hover/active:
  Width: 100%
```

## Hero Section

### Background

```css
Background: Linear gradient (135deg, Navy → Teal)
Padding: 6rem 2rem
Min-height: 600px
Position: relative
Overflow: hidden
```

### Overlay Decorations

```css
::before {
  Radial gradients for depth
  Opacity: 0.1
  Pointer-events: none
}
```

### Text Effects

```css
h1: Gradient text (white) with text-shadow
Slogan: Gradient text (light colors)
Description: Opacity 0.95
```

## Chat Widget

### Floating Button

```css
Position: Fixed
Bottom: 30px
Right: 30px
Size: 60px × 60px
Border-radius: 50%
Background: Linear gradient (Teal → Navy)
Box-shadow: var(--shadow-hover)
Cursor: pointer
```

### Chat Window

```css
Position: Fixed (or Absolute to bubble)
Size: 380px × 500px
Background: White
Border-radius: 12px
Box-shadow: var(--shadow-hover)
Display: Flex
Flex-direction: Column
```

### Message Styling

```css
Bot message:
  Background: #D0E8E0 with left border
  Border-left: 3px solid #2E8B57
  Justify-content: flex-start

User message:
  Background: Gradient (Teal → Navy)
  Color: White
  Justify-content: flex-end
```

## Footer

### Background

```css
Background: Linear gradient (Navy variations)
Position: Relative
Overflow: Hidden
```

### Tapis Lampung Pattern

```css
::before {
  Repeating linear gradients at 45° and -45°
  Opacity: 0.03 (very subtle)
  Pointer-events: none
  Blend-mode: Overlay
}
```

### Link Styling

```css
Color: rgba(255, 255, 255, 0.8)
Transition: all 0.3s ease

Hover:
  Color: #D0E8E0
  Transform: translateX(4px)
  Text-decoration: underline
```

## Responsive Breakpoints

### Desktop (1024px+)

```css
Full layout
Multiple columns (3-4)
Large typography
Full navigation visible
```

### Tablet (768px - 1023px)

```css
2-column grid
Medium typography
Horizontal navigation continues
Optimized touch targets
```

### Mobile (480px - 767px)

```css
Single column
Reduced typography
Mobile menu (hamburger)
Touch-optimized spacing
Full-width cards
```

### Small Mobile (< 480px)

```css
Minimal layout
Smallest typography
Maximum readability
Minimal padding
Touch-friendly buttons (48px×48px)
```

## Accessibility Guidelines

### Color Contrast

- Text on background: Minimum 4.5:1 ratio (WCAG AA)
- Large text: Minimum 3:1 ratio
- Active elements: Minimum 4.5:1 ratio

### Focus Indicators

```css
:focus {
  outline: 2px solid #2e8b57;
  outline-offset: 2px;
}
```

### Touch Targets

- Minimum 44px × 44px
- Minimum 48px × 48px (recommended)
- Spacing between targets: 8px minimum

### Text Properties

- Line-height: Minimum 1.5 for body text
- Letter-spacing: 0.12em for all-caps
- Avoid pure black (#000) for body text

## Usage Examples

### Hero Section with Image

```html
<section class="hero">
  <div class="hero-content">
    <h1>Main Title</h1>
    <p class="hero-slogan">Your slogan</p>
    <p class="hero-description">Description text</p>
    <a href="#" class="btn btn-primary">Action</a>
  </div>
</section>
```

### Card Grid

```html
<div class="grid-3">
  <div class="card">
    <div class="card-header">
      <h3 class="card-title">Title</h3>
    </div>
    <div class="card-body">
      <p class="card-text">Content</p>
    </div>
  </div>
</div>
```

### Counter Section

```html
<section class="impact-counter">
  <div class="counter-container">
    <div class="counter-card">
      <div class="counter-number" data-target="1000">0</div>
      <div class="counter-label">Label</div>
    </div>
  </div>
</section>
```

### Chat Widget

```html
<!-- Automatically created by script-new.js -->
<!-- Chat bubble appears bottom-right -->
```

## Performance Tips

1. **Use CSS Variables** for easy theming
2. **Avoid Deep Nesting** for better performance
3. **Use Transform & Opacity** for animations (GPU accelerated)
4. **Lazy Load Images** with data-src attribute
5. **Minimize Repaints** with will-change property
6. **Use System Fonts** to avoid custom font loading

---

## 🎯 Design Principles

1. **Calm & Professional** - Soft colors, ample whitespace
2. **Accessible** - High contrast, clear hierarchy
3. **Responsive** - Works on all devices
4. **Performant** - Optimized CSS and animations
5. **Local Identity** - Tapis Lampung pattern integration
6. **User-Centric** - Clear CTAs and navigation

---

**Design by:** SIP-MBG Bandar Lampung Team  
**Inspiration:** YPMIC (ypmic.or.id)  
**Last Updated:** January 2026

Gizi Terjaga, Generasi Lampung Berjaya 🌿
