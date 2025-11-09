# Button Component — Quick Reference Guide

## Import

```tsx
import { Button } from "@/components/ui/Button";
import { ArrowRight, Calendar, Download } from "lucide-react";
```

---

## Basic Usage

### Internal Link (Primary CTA)
```tsx
<Button 
  href="/contact"
  variant="primary"
  size="lg"
  icon={<ArrowRight className="h-5 w-5" />}
  data-cta="book-consultation"
  data-location="hero"
>
  Book a Consultation
</Button>
```

### Secondary CTA
```tsx
<Button 
  href="/services"
  variant="secondary"
  size="lg"
  data-cta="explore-services"
  data-location="hero"
>
  Explore Services
</Button>
```

### Outline Button (Tertiary)
```tsx
<Button 
  href="/case-studies"
  variant="outline"
  size="md"
  data-cta="view-case-studies"
  data-location="section"
>
  View Case Studies
</Button>
```

### Ghost Button (Subtle)
```tsx
<Button 
  href="/privacy"
  variant="ghost"
  size="sm"
>
  Privacy Policy
</Button>
```

---

## External Links

```tsx
<Button 
  href="https://calendly.com/yourlink"
  external
  variant="primary"
  size="md"
  data-cta="book-calendly"
  data-location="contact"
>
  Schedule a Call
</Button>
```

---

## Button (onClick)

```tsx
<Button 
  onClick={handleSubmit}
  variant="primary"
  size="lg"
  data-cta="submit-form"
  data-location="form"
>
  Submit
</Button>
```

---

## Icon Positioning

### Icon Right (Default)
```tsx
<Button 
  href="/contact"
  icon={<ArrowRight className="h-5 w-5" />}
  iconPosition="right"
>
  Get Started
</Button>
```

### Icon Left
```tsx
<Button 
  href="/download"
  icon={<Download className="h-5 w-5" />}
  iconPosition="left"
>
  Download Report
</Button>
```

---

## Sizes

```tsx
<Button size="sm">Small Button</Button>      // 40px min-height
<Button size="md">Medium Button</Button>     // 48px min-height (default)
<Button size="lg">Large Button</Button>      // 56px min-height
<Button size="xl">Extra Large</Button>       // 60px min-height
```

---

## Variants

```tsx
// Primary - Emerald to Teal gradient
<Button variant="primary">Primary CTA</Button>

// Secondary - White/10 background with border
<Button variant="secondary">Secondary CTA</Button>

// Outline - Border only, transparent background
<Button variant="outline">Outline CTA</Button>

// Ghost - No background or border
<Button variant="ghost">Ghost CTA</Button>

// Destructive - Red for dangerous actions
<Button variant="destructive">Delete</Button>
```

---

## Full Width

```tsx
<Button fullWidth variant="primary">
  Full Width Button
</Button>
```

---

## Disabled State

```tsx
<Button disabled variant="primary">
  Processing...
</Button>
```

---

## Complete Example (CTA Pair)

```tsx
<div className="flex flex-col sm:flex-row gap-4 justify-center">
  <Button
    href="/contact"
    variant="primary"
    size="xl"
    icon={<Calendar className="h-5 w-5" />}
    data-cta="book-strategy-call"
    data-location="hero"
  >
    Book Strategy Call
  </Button>
  
  <Button
    href="/ai-roi"
    variant="secondary"
    size="xl"
    icon={<ArrowRight className="h-5 w-5" />}
    data-cta="calculate-roi"
    data-location="hero"
  >
    Calculate My ROI
  </Button>
</div>
```

---

## Tracking Attributes

Every button should include:

```tsx
data-cta="descriptive-action-name"    // What action user is taking
data-location="section-name"          // Where on the page
```

### Common data-cta values:
- `book-consultation`
- `get-quote`
- `download-report`
- `calculate-roi`
- `view-case-studies`
- `start-assessment`
- `contact-us`

### Common data-location values:
- `hero` — Hero section
- `cta-section` — Mid-page CTA
- `final-cta` — Bottom conversion
- `navigation` — Header/footer
- `results` — After calculation
- `form` — Form submission

---

## Accessibility Features

✅ **Automatic aria-label** from children text  
✅ **48px minimum touch target** (WCAG AAA)  
✅ **Focus-visible ring** with proper offset  
✅ **Keyboard navigation** support  
✅ **External link safety** (`rel="noopener noreferrer"`)

---

## Animation States

- **Hover**: Subtle lift (`-translate-y-0.5`) and scale (`1.01`)
- **Icon**: Slides right on hover for right-positioned icons
- **Transition**: 300ms with custom `ease-gp` easing
- **Shadow**: Glowing shadow on primary variant

---

## Common Patterns

### Hero CTAs
```tsx
<div className="flex flex-col sm:flex-row gap-4 mt-14 justify-center">
  <Button href="/contact" variant="primary" size="xl" 
    icon={<ArrowRight className="h-5 w-5" />}
    data-cta="primary-action" data-location="hero">
    Primary Action
  </Button>
  <Button href="/resources" variant="secondary" size="xl"
    data-cta="secondary-action" data-location="hero">
    Secondary Action
  </Button>
</div>
```

### Tool Results CTA
```tsx
<div className="flex gap-4 justify-center">
  <Button variant="primary" size="lg"
    data-cta="download-report" data-location="results">
    Download Report
  </Button>
  <Button href="/contact" variant="outline" size="lg"
    icon={<Calendar className="h-5 w-5" />}
    data-cta="book-consultation" data-location="results">
    Book Consultation
  </Button>
</div>
```

### Navigation CTA
```tsx
<Button href="/contact" variant="primary" size="md"
  data-cta="nav-contact" data-location="navigation">
  Get Started
</Button>
```

---

## Props Reference

```typescript
interface ButtonProps {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "destructive"
  size?: "sm" | "md" | "lg" | "xl"
  fullWidth?: boolean
  href?: string              // Internal or external URL
  external?: boolean         // Add target="_blank" and rel
  icon?: React.ReactNode     // Icon element
  iconPosition?: "left" | "right"
  "data-cta"?: string        // Analytics tracking
  "data-location"?: string   // Analytics tracking
  children: React.ReactNode
  // ...standard button props (onClick, disabled, etc.)
}
```

---

## Best Practices

1. **Always include tracking attributes** for analytics
2. **Use descriptive CTA text** (not "Click here" or "Learn more")
3. **One primary CTA per section** (avoid competing CTAs)
4. **Icon on right for forward actions** (Book, Start, Get)
5. **Icon on left for downloads** (Download, Save)
6. **Size xl for hero CTAs**, md/lg for in-page
7. **Full width on mobile forms** when appropriate

---

## Don't

❌ Generic text: "Click here", "Learn more"  
❌ Multiple primary CTAs competing  
❌ Missing tracking attributes  
❌ Buttons smaller than 48px height  
❌ External links without `external` prop  
❌ Using `<a>` or `<Link>` directly for CTAs  

---

## Do

✅ Specific text: "Book Strategy Call", "Calculate ROI"  
✅ Clear hierarchy: 1 primary, 1 secondary max  
✅ Complete tracking: data-cta + data-location  
✅ Touch-friendly sizes (48px minimum)  
✅ Use `external` prop for external links  
✅ Use `<Button>` component for all CTAs  
