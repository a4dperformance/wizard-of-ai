# Wizard of AI Design System

## Overview

This design system defines the visual language, components, and guidelines for the **Wizard of AI** brand and website. The design is inspired by the iconic 1939 film "The Wizard of Oz" — embracing the magic of transformation, the journey of discovery, and the revelation that the power was within you all along.

**Brand Promise:** *"You don't need a developer. You just need the right guide behind the curtain."*

---

## Brand Identity

### Brand Philosophy

**The Wizard Behind the Curtain**
- **Definition:** Empowering product people to build their own solutions without developer dependency.
- **Impact:** Demystifying technology, revealing that the "magic" is learnable, and putting the power in the hands of creators.

**The Yellow Brick Road**
- **Definition:** A clear, guided path from idea to launch.
- **Impact:** Step-by-step transformation from non-technical to capable builder.

**There's No Place Like Home**
- **Definition:** The realization that you already have what you need.
- **Impact:** Confidence, self-reliance, and the ability to create your own digital products.

### Brand Colors

The Wizard of AI brand uses a magical palette inspired by the classic film, combining the warmth of adventure with the mystique of Emerald City.

| Color | Hex Code | Name | Meaning |
|-------|----------|------|---------|
| **Emerald** | `#50C878` | Emerald City Green | Magic, transformation, the destination |
| **Gold** | `#FFD700` | Yellow Brick Gold | The journey, guidance, optimism |
| **Ruby** | `#E0115F` | Ruby Slipper Red | Power, courage, the key to home |
| **Sky** | `#1E90FF` | Munchkin Blue | Wonder, discovery, new beginnings |
| **Storm** | `#2D2D2D` | Tornado Dark | Mystery, the unknown, transformation |
| **Sepia** | `#D4A76A` | Kansas Sepia | Origin, authenticity, grounding |
| **Silver** | `#C0C0C0` | Tin Man Silver | Heart, humanity, emotional intelligence |
| **Ivory** | `#FFFEF0` | Dorothy White | Purity, clarity, simplicity (Primary Text) |

### Secondary/Accent Colors

| Color | Hex Code | Name | Usage |
|-------|----------|------|-------|
| **Deep Emerald** | `#2E8B57` | Dark Emerald | Hover states, depth |
| **Bright Gold** | `#FFEC8B` | Light Gold | Highlights, glows |
| **Crimson** | `#DC143C` | Deep Ruby | Active states, alerts |
| **Midnight** | `#1A1A2E` | Deep Night | Primary background |
| **Charcoal** | `#16213E` | Dark Charcoal | Card backgrounds |

### Brand Marks

#### The Curtain Icon
The brand icon represents the wizard behind the curtain — a stylized curtain with magical light emanating from behind.

```html
<div class="brand-icon">
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- Curtain Left -->
    <path d="M8 4C8 4 12 8 12 24C12 40 8 44 8 44" stroke="#50C878" stroke-width="3" fill="none"/>
    <!-- Curtain Right -->
    <path d="M40 4C40 4 36 8 36 24C36 40 40 44 40 44" stroke="#50C878" stroke-width="3" fill="none"/>
    <!-- Magic Light -->
    <circle cx="24" cy="24" r="8" fill="#FFD700" opacity="0.8"/>
    <circle cx="24" cy="24" r="4" fill="#FFFEF0"/>
  </svg>
</div>
```

#### Brand Logo

```html
<a href="index.html" class="navbar-logo">
  <svg width="220" height="50" viewBox="0 0 220 50" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- Curtain Icon -->
    <g transform="translate(0, 5)">
      <path d="M4 2C4 2 8 6 8 20C8 34 4 38 4 38" stroke="#50C878" stroke-width="2.5" fill="none"/>
      <path d="M36 2C36 2 32 6 32 20C32 34 36 38 36 38" stroke="#50C878" stroke-width="2.5" fill="none"/>
      <circle cx="20" cy="20" r="6" fill="#FFD700" opacity="0.9"/>
      <circle cx="20" cy="20" r="3" fill="#FFFEF0"/>
    </g>
    <!-- Text: WIZARD -->
    <text x="50" y="22" fill="#FFFEF0" font-family="'Cinzel', serif" font-weight="700" font-size="18" letter-spacing="0.15em">WIZARD</text>
    <!-- Text: OF AI -->
    <text x="50" y="42" fill="#50C878" font-family="'Cinzel', serif" font-weight="400" font-size="14" letter-spacing="0.2em">OF AI</text>
  </svg>
</a>
```

### Journey Dots (Brand Markers)

Representing the companions on Dorothy's journey — each with their own lesson:

```html
<div class="journey-dots">
  <div class="journey-dot emerald" title="Courage"></div>
  <div class="journey-dot gold" title="Wisdom"></div>
  <div class="journey-dot ruby" title="Heart"></div>
  <div class="journey-dot silver" title="Home"></div>
</div>
```

```css
.journey-dots {
  display: flex;
  gap: 8px;
  align-items: center;
}

.journey-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.journey-dot:hover {
  transform: scale(1.3);
}

.journey-dot.emerald {
  background: #50C878;
  box-shadow: 0 0 10px rgba(80, 200, 120, 0.5);
}

.journey-dot.gold {
  background: #FFD700;
  box-shadow: 0 0 10px rgba(255, 215, 0, 0.5);
}

.journey-dot.ruby {
  background: #E0115F;
  box-shadow: 0 0 10px rgba(224, 17, 95, 0.5);
}

.journey-dot.silver {
  background: #C0C0C0;
  box-shadow: 0 0 10px rgba(192, 192, 192, 0.5);
}
```

---

## Voice & Tone

### Brand Voice Characteristics

1. **Empowering, Not Intimidating**
   - "You can build this" not "This is complex"
   - Demystify technical concepts

2. **Magical, Yet Practical**
   - Use wonder and possibility
   - Ground it in real, achievable outcomes

3. **Guide, Not Gatekeeper**
   - "Let me show you" not "You need to hire someone"
   - The wizard reveals, not conceals

### Key Phrases

- "Pull back the curtain"
- "Follow the yellow brick road"
- "The power was in you all along"
- "There's no place like shipped"
- "From Kansas to Emerald City"

### Imagery Themes

**1. The Journey**
- Yellow brick roads, paths, stepping stones
- Maps and compasses
- Transformation sequences (sepia to color)

**2. The Curtain**
- Velvet curtains being pulled back
- Light behind fabric
- Reveal moments

**3. Emerald City**
- Crystalline structures
- Green-tinted cityscapes
- Magical towers and spires

**4. The Companions**
- Brain (Scarecrow) → Strategy & Logic
- Heart (Tin Man) → User Empathy & Design
- Courage (Lion) → Shipping & Launching
- Home (Dorothy) → Your Own Products

---

## Color System

### Background Colors

| Token | Value | Usage |
|-------|-------|-------|
| `--color-bg-primary` | `#0D0D0D` | Main background (Deep Black) |
| `--color-bg-secondary` | `#1A1A2E` | Alternate sections (Midnight) |
| `--color-bg-tertiary` | `#16213E` | Cards/Elevated elements |
| `--color-bg-emerald` | `rgba(80, 200, 120, 0.05)` | Emerald-tinted sections |

### Text Colors

| Token | Value | Usage |
|-------|-------|-------|
| `--color-text-primary` | `#FFFEF0` | Headings, main text (Ivory) |
| `--color-text-secondary` | `#E0E0E0` | Body text |
| `--color-text-tertiary` | `#A0A0A0` | Meta info, captions |
| `--color-text-gold` | `#FFD700` | Highlights, emphasis |
| `--color-text-emerald` | `#50C878` | Links, accents |

### Gradients

```css
/* Emerald City Gradient */
--gradient-emerald: linear-gradient(135deg, #50C878 0%, #2E8B57 100%);

/* Yellow Brick Road Gradient */
--gradient-gold: linear-gradient(90deg, #D4A76A 0%, #FFD700 50%, #FFEC8B 100%);

/* Ruby Slippers Gradient */
--gradient-ruby: linear-gradient(135deg, #E0115F 0%, #DC143C 100%);

/* Kansas to Oz Transition */
--gradient-transformation: linear-gradient(
  180deg,
  #D4A76A 0%,      /* Sepia/Kansas */
  #808080 20%,     /* Storm */
  #1A1A2E 40%,     /* Night */
  #16213E 60%,     /* Journey */
  #2E8B57 80%,     /* Approaching */
  #50C878 100%     /* Emerald City */
);

/* Multi-Color Journey Gradient */
--gradient-journey: linear-gradient(
  90deg,
  #50C878 0%,      /* Emerald */
  #FFD700 33%,     /* Gold */
  #E0115F 66%,     /* Ruby */
  #1E90FF 100%     /* Sky */
);

/* Hero Background Gradient */
--gradient-hero: radial-gradient(
  ellipse at 50% 0%,
  rgba(80, 200, 120, 0.15) 0%,
  rgba(255, 215, 0, 0.05) 30%,
  transparent 70%
);

/* Card Gradient */
--gradient-card: linear-gradient(
  135deg,
  rgba(80, 200, 120, 0.08) 0%,
  rgba(255, 215, 0, 0.04) 100%
);
```

### Shadow System

```css
/* Standard Shadows */
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.4);
--shadow-md: 0 4px 6px rgba(0, 0, 0, 0.5);
--shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.6);
--shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.7);

/* Emerald Glow */
--shadow-glow-emerald: 0 0 20px rgba(80, 200, 120, 0.3);
--shadow-glow-emerald-lg: 0 0 40px rgba(80, 200, 120, 0.5);

/* Gold Glow */
--shadow-glow-gold: 0 0 20px rgba(255, 215, 0, 0.3);
--shadow-glow-gold-lg: 0 0 40px rgba(255, 215, 0, 0.5);

/* Ruby Glow */
--shadow-glow-ruby: 0 0 20px rgba(224, 17, 95, 0.3);
--shadow-glow-ruby-lg: 0 0 40px rgba(224, 17, 95, 0.5);

/* Magic Glow (Multi-color) */
--shadow-glow-magic:
  0 0 20px rgba(80, 200, 120, 0.2),
  0 0 40px rgba(255, 215, 0, 0.15),
  0 0 60px rgba(224, 17, 95, 0.1);
```

---

## Typography

### Font Families

**1. Cinzel** (Headings)
- **Usage:** Main headings, display text, brand name
- **Weight:** 400-700
- **Style:** Elegant, magical, authoritative

**2. Raleway** (Subheadings)
- **Usage:** Section titles, navigation, buttons
- **Weight:** 400-600
- **Style:** Clean, modern, readable

**3. Source Sans Pro** (Body)
- **Usage:** Body text, UI elements, descriptions
- **Weight:** 400-600
- **Style:** Highly legible, professional

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Raleway:wght@400;500;600&family=Source+Sans+Pro:wght@400;600&display=swap" rel="stylesheet">
```

### Type Scale

| Element | Font | Size | Weight | Line Height | Tracking | Usage |
|---------|------|------|--------|-------------|----------|-------|
| `h1` | Cinzel | 64px (4rem) | 700 | 1.1 | 0.02em | Hero titles |
| `h2` | Cinzel | 48px (3rem) | 600 | 1.15 | 0.015em | Section headings |
| `h3` | Cinzel | 36px (2.25rem) | 500 | 1.2 | 0.01em | Subsection headings |
| `h4` | Raleway | 28px (1.75rem) | 600 | 1.3 | 0 | Card titles |
| `h5` | Raleway | 22px (1.375rem) | 500 | 1.4 | 0 | Small headings |
| `body` | Source Sans Pro | 18px (1.125rem) | 400 | 1.6 | 0 | Body text |
| `small` | Source Sans Pro | 14px (0.875rem) | 400 | 1.5 | 0 | Meta text |

### Typography Examples

#### Hero Title with Magic Accent
```html
<h1 class="hero-title">
  Pull Back the <span class="text-emerald">Curtain</span>
</h1>
```

```css
.hero-title {
  font-family: 'Cinzel', serif;
  font-weight: 700;
  font-size: 4rem;
  line-height: 1.1;
  color: var(--color-text-primary);
}

.text-emerald {
  color: #50C878;
  text-shadow: 0 0 30px rgba(80, 200, 120, 0.5);
}
```

#### Journey Quote Style
```css
.journey-quote {
  font-family: 'Cinzel', serif;
  font-style: italic;
  font-size: 1.5rem;
  color: #FFD700;
  border-left: 3px solid #50C878;
  padding-left: 1.5rem;
}
```

---

## Visual Effects

### Glassmorphism (Emerald Tint)

```css
.glass-emerald {
  background: rgba(80, 200, 120, 0.08);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(80, 200, 120, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
}
```

### Curtain Reveal Effect

```css
.curtain-reveal {
  position: relative;
  overflow: hidden;
}

.curtain-reveal::before,
.curtain-reveal::after {
  content: '';
  position: absolute;
  top: 0;
  width: 50%;
  height: 100%;
  background: linear-gradient(90deg, #2E8B57, #50C878);
  transition: transform 0.8s cubic-bezier(0.86, 0, 0.07, 1);
  z-index: 10;
}

.curtain-reveal::before {
  left: 0;
  transform-origin: left;
}

.curtain-reveal::after {
  right: 0;
  transform-origin: right;
}

.curtain-reveal.revealed::before {
  transform: scaleX(0);
}

.curtain-reveal.revealed::after {
  transform: scaleX(0);
}
```

### Yellow Brick Road Animation

```css
@keyframes brickGlow {
  0%, 100% {
    box-shadow: 0 0 5px rgba(255, 215, 0, 0.3);
  }
  50% {
    box-shadow: 0 0 20px rgba(255, 215, 0, 0.6);
  }
}

.brick-step {
  background: linear-gradient(135deg, #D4A76A, #FFD700);
  animation: brickGlow 2s ease-in-out infinite;
}

.brick-step:nth-child(2) { animation-delay: 0.2s; }
.brick-step:nth-child(3) { animation-delay: 0.4s; }
.brick-step:nth-child(4) { animation-delay: 0.6s; }
```

### Ruby Sparkle Effect

```css
@keyframes rubySparkle {
  0%, 100% {
    opacity: 0.5;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.2);
  }
}

.ruby-sparkle {
  position: relative;
}

.ruby-sparkle::after {
  content: '✦';
  position: absolute;
  top: -5px;
  right: -5px;
  color: #E0115F;
  font-size: 12px;
  animation: rubySparkle 1.5s ease-in-out infinite;
}
```

### Sepia to Color Transformation

```css
.sepia-transform {
  filter: sepia(100%) contrast(0.9);
  transition: filter 1.5s ease-out;
}

.sepia-transform.colorized {
  filter: sepia(0%) contrast(1);
}
```

---

## Spacing System

Based on an 8px grid:

| Token | Value | Pixels |
|-------|-------|--------|
| `--space-1` | 0.25rem | 4px |
| `--space-2` | 0.5rem | 8px |
| `--space-3` | 0.75rem | 12px |
| `--space-4` | 1rem | 16px |
| `--space-6` | 1.5rem | 24px |
| `--space-8` | 2rem | 32px |
| `--space-12` | 3rem | 48px |
| `--space-16` | 4rem | 64px |
| `--space-20` | 5rem | 80px |
| `--space-24` | 6rem | 96px |
| `--space-32` | 8rem | 128px |

### Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | 4px | Tags, small elements |
| `--radius-md` | 8px | Buttons, inputs |
| `--radius-lg` | 12px | Cards |
| `--radius-xl` | 16px | Large cards, modals |
| `--radius-2xl` | 24px | Hero elements |
| `--radius-full` | 9999px | Pills, avatars |

---

## Components

### Buttons

#### Primary Button (Emerald)
```html
<a href="#" class="btn btn-primary">Start Your Journey</a>
```

```css
.btn-primary {
  background: var(--gradient-emerald);
  color: #FFFEF0;
  padding: 14px 32px;
  border-radius: var(--radius-md);
  font-family: 'Raleway', sans-serif;
  font-weight: 600;
  font-size: 1rem;
  letter-spacing: 0.02em;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: var(--shadow-glow-emerald);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-glow-emerald-lg);
}
```

#### Secondary Button (Gold Outline)
```html
<a href="#" class="btn btn-secondary">Learn More</a>
```

```css
.btn-secondary {
  background: transparent;
  color: #FFD700;
  padding: 14px 32px;
  border: 2px solid #FFD700;
  border-radius: var(--radius-md);
  font-family: 'Raleway', sans-serif;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-secondary:hover {
  background: rgba(255, 215, 0, 0.1);
  box-shadow: var(--shadow-glow-gold);
}
```

#### Ruby CTA Button
```html
<a href="#" class="btn btn-ruby">Click Your Heels</a>
```

```css
.btn-ruby {
  background: var(--gradient-ruby);
  color: #FFFEF0;
  padding: 14px 32px;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-glow-ruby);
  position: relative;
  overflow: hidden;
}

.btn-ruby::after {
  content: '✦';
  position: absolute;
  right: 16px;
  opacity: 0;
  transition: all 0.3s ease;
}

.btn-ruby:hover::after {
  opacity: 1;
  animation: rubySparkle 0.6s ease;
}
```

### Cards

#### Journey Step Card
```html
<div class="journey-card">
  <div class="journey-card-number">01</div>
  <div class="journey-card-icon emerald">🧠</div>
  <h3 class="journey-card-title">Find Your Brain</h3>
  <p class="journey-card-description">Learn the logic and strategy behind building products.</p>
</div>
```

```css
.journey-card {
  background: var(--gradient-card);
  border: 1px solid rgba(80, 200, 120, 0.15);
  border-radius: var(--radius-xl);
  padding: var(--space-8);
  transition: all 0.3s ease;
}

.journey-card:hover {
  transform: translateY(-4px);
  border-color: rgba(80, 200, 120, 0.3);
  box-shadow: var(--shadow-glow-emerald);
}

.journey-card-number {
  font-family: 'Cinzel', serif;
  font-size: 3rem;
  font-weight: 700;
  color: rgba(255, 215, 0, 0.2);
  line-height: 1;
}

.journey-card-icon {
  width: 64px;
  height: 64px;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  margin: var(--space-4) 0;
}

.journey-card-icon.emerald {
  background: rgba(80, 200, 120, 0.15);
}

.journey-card-title {
  font-family: 'Cinzel', serif;
  font-size: 1.5rem;
  color: var(--color-text-primary);
  margin-bottom: var(--space-3);
}

.journey-card-description {
  font-family: 'Source Sans Pro', sans-serif;
  color: var(--color-text-secondary);
  line-height: 1.6;
}
```

#### Testimonial Card
```html
<div class="testimonial-card">
  <div class="testimonial-quote">
    "I went from idea to launched product in 6 weeks. The wizard showed me it was possible all along."
  </div>
  <div class="testimonial-author">
    <img src="avatar.jpg" class="testimonial-avatar" alt="Dorothy K.">
    <div class="testimonial-info">
      <div class="testimonial-name">Dorothy K.</div>
      <div class="testimonial-role">Product Manager → Founder</div>
    </div>
  </div>
</div>
```

```css
.testimonial-card {
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-xl);
  padding: var(--space-8);
  border-left: 4px solid #FFD700;
}

.testimonial-quote {
  font-family: 'Source Sans Pro', sans-serif;
  font-size: 1.125rem;
  font-style: italic;
  color: var(--color-text-primary);
  line-height: 1.7;
  margin-bottom: var(--space-6);
}

.testimonial-quote::before {
  content: '"';
  font-family: 'Cinzel', serif;
  font-size: 3rem;
  color: #50C878;
  line-height: 0;
  vertical-align: -0.5em;
  margin-right: 0.1em;
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.testimonial-avatar {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-full);
  border: 2px solid #50C878;
}

.testimonial-name {
  font-family: 'Raleway', sans-serif;
  font-weight: 600;
  color: var(--color-text-primary);
}

.testimonial-role {
  font-family: 'Source Sans Pro', sans-serif;
  font-size: 0.875rem;
  color: #FFD700;
}
```

### Navigation

```html
<nav class="navbar">
  <a href="/" class="navbar-logo">
    <!-- Logo SVG -->
  </a>
  <div class="navbar-links">
    <a href="/journey" class="nav-link">The Journey</a>
    <a href="/curriculum" class="nav-link">Curriculum</a>
    <a href="/stories" class="nav-link">Success Stories</a>
    <a href="/about" class="nav-link">Behind the Curtain</a>
  </div>
  <a href="/start" class="btn btn-primary btn-sm">Begin Your Journey</a>
</nav>
```

```css
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--space-8);
  background: rgba(13, 13, 13, 0.9);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(80, 200, 120, 0.1);
  z-index: 1000;
}

.navbar-links {
  display: flex;
  gap: var(--space-8);
}

.nav-link {
  font-family: 'Raleway', sans-serif;
  font-size: 0.9375rem;
  color: var(--color-text-secondary);
  text-decoration: none;
  position: relative;
  transition: color 0.3s ease;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--gradient-gold);
  transition: width 0.3s ease;
}

.nav-link:hover {
  color: #FFD700;
}

.nav-link:hover::after {
  width: 100%;
}
```

---

## Hero Section

```html
<section class="hero">
  <div class="hero-background">
    <div class="hero-gradient"></div>
    <div class="hero-particles"></div>
  </div>
  <div class="container hero-content">
    <p class="hero-eyebrow">For Product People Who Want to Build</p>
    <h1 class="hero-title">
      You Don't Need a <span class="text-strike">Developer</span><br>
      You Need the <span class="text-emerald">Wizard</span>
    </h1>
    <p class="hero-description">
      Learn to build your own products. Pull back the curtain on technology
      and discover the power was in you all along.
    </p>
    <div class="hero-cta">
      <a href="#" class="btn btn-primary btn-lg">Start Your Journey</a>
      <a href="#" class="btn btn-secondary btn-lg">Peek Behind the Curtain</a>
    </div>
    <div class="journey-dots">
      <div class="journey-dot emerald"></div>
      <div class="journey-dot gold"></div>
      <div class="journey-dot ruby"></div>
      <div class="journey-dot silver"></div>
    </div>
  </div>
</section>
```

```css
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.hero-background {
  position: absolute;
  inset: 0;
  z-index: -1;
}

.hero-gradient {
  position: absolute;
  inset: 0;
  background: var(--gradient-hero);
}

.hero-content {
  text-align: center;
  max-width: 900px;
  padding: var(--space-8);
}

.hero-eyebrow {
  font-family: 'Raleway', sans-serif;
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #FFD700;
  margin-bottom: var(--space-6);
}

.hero-title {
  font-family: 'Cinzel', serif;
  font-size: 4rem;
  font-weight: 700;
  color: var(--color-text-primary);
  line-height: 1.1;
  margin-bottom: var(--space-6);
}

.text-strike {
  text-decoration: line-through;
  color: var(--color-text-tertiary);
}

.text-emerald {
  color: #50C878;
  text-shadow: 0 0 40px rgba(80, 200, 120, 0.6);
}

.hero-description {
  font-family: 'Source Sans Pro', sans-serif;
  font-size: 1.25rem;
  color: var(--color-text-secondary);
  line-height: 1.7;
  max-width: 600px;
  margin: 0 auto var(--space-8);
}

.hero-cta {
  display: flex;
  gap: var(--space-4);
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: var(--space-8);
}
```

---

## Animations

### Scroll Reveal

```css
.scroll-reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.scroll-reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

.scroll-reveal-left {
  opacity: 0;
  transform: translateX(-30px);
}

.scroll-reveal-right {
  opacity: 0;
  transform: translateX(30px);
}
```

### Emerald City Shimmer

```css
@keyframes emeraldShimmer {
  0% {
    background-position: -200% center;
  }
  100% {
    background-position: 200% center;
  }
}

.shimmer-emerald {
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(80, 200, 120, 0.3) 50%,
    transparent 100%
  );
  background-size: 200% 100%;
  animation: emeraldShimmer 3s ease infinite;
}
```

### Tornado Spin

```css
@keyframes tornadoSpin {
  0% {
    transform: rotate(0deg) scale(1);
    opacity: 1;
  }
  100% {
    transform: rotate(720deg) scale(0);
    opacity: 0;
  }
}

.tornado-exit {
  animation: tornadoSpin 1s cubic-bezier(0.55, 0.085, 0.68, 0.53) forwards;
}
```

---

## Image Generation Prompts

### Hero Background
> "Abstract emerald city skyline at night, art deco towers with green crystalline glow, yellow brick road leading to horizon, dark mystical atmosphere, digital art, 8k resolution, cinematic lighting"

### Journey Section
> "Yellow brick road winding through magical landscape, sepia Kansas farmland transitioning to colorful Oz, aerial view, dreamy atmosphere, fantasy illustration style"

### Testimonial Background
> "Subtle green and gold abstract pattern, elegant curtain texture with magical light rays, dark background, premium corporate aesthetic"

### Course Card Icons
> "Minimalist line icon of [brain/heart/lion/ruby slipper], emerald green on dark background, glowing effect, modern UI style"

---

## Responsive Design

### Breakpoints

```css
/* Mobile First */
@media (min-width: 640px)  { /* sm */ }
@media (min-width: 768px)  { /* md */ }
@media (min-width: 1024px) { /* lg */ }
@media (min-width: 1280px) { /* xl */ }
@media (min-width: 1536px) { /* 2xl */ }
```

### Mobile Typography Scale

```css
@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }

  h2 {
    font-size: 2rem;
  }

  .hero-description {
    font-size: 1.125rem;
  }
}
```

---

## Accessibility

### Focus States

```css
*:focus-visible {
  outline: 2px solid #50C878;
  outline-offset: 4px;
}

.btn:focus-visible {
  box-shadow: 0 0 0 4px rgba(80, 200, 120, 0.4);
}
```

### Color Contrast
- Primary text (#FFFEF0 on #0D0D0D): 19.5:1 ✓ AAA
- Secondary text (#E0E0E0 on #0D0D0D): 15.1:1 ✓ AAA
- Emerald accent (#50C878 on #0D0D0D): 8.4:1 ✓ AAA
- Gold accent (#FFD700 on #0D0D0D): 12.3:1 ✓ AAA

### Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Design Principles

### 1. Magic with Purpose
- Visual enchantment serves the message
- Effects reveal, not distract
- Wonder leads to understanding

### 2. The Journey is the Experience
- Progressive disclosure of content
- Clear path from start to finish
- Celebrate transformation

### 3. Empowerment Over Dependence
- Design communicates "you can do this"
- Remove intimidation, add invitation
- Show the human behind the curtain

### 4. Premium Yet Approachable
- Elegant dark theme
- Warm accent colors
- Friendly, guiding voice

---

## Do's and Don'ts

### Do's ✓
- Use emerald as the primary accent
- Include the journey dots on key pages
- Add subtle glow effects for magic
- Use the Kansas→Oz transformation metaphor
- Keep the dark theme consistent
- Make CTAs feel like invitations

### Don'ts ✗
- Don't use harsh pure white backgrounds
- Don't overuse the ruby/red color
- Don't make effects overwhelming
- Don't use intimidating technical language
- Don't forget mobile responsiveness
- Don't skip the human element

---

## Version History

- **v1.0** (November 2024) - Initial design system
  - Wizard of Oz inspired color palette
  - Complete component library
  - Animation system
  - Typography and spacing

---

*"Pay no attention to that man behind the curtain!" — but actually, please do. That's where the magic happens.*

---

**Sources & Inspiration:**
- [Wizard of Oz Color Palette - Color-Hex](https://www.color-hex.com/color-palette/6800)
- [AI-Generated Wizard of Oz Palette - HueHive](https://huehive.co/ai_generated_palettes/3976)
- Gauntlet AI Catalyst design patterns
