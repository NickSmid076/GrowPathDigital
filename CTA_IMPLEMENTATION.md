# CTA Strategy & Implementation Guide

## Funnel Structure

### Awareness → Interest → Conversion

## Page-by-Page CTA Mapping

### Homepage (`/`)
- **Primary CTA**: "Book a Free Growth Audit" → `/contact`
  - Location: Hero, Final CTA
  - data-cta: "book-growth-audit"
- **Secondary CTA**: "Explore Growth Systems" → `/services`
  - Location: Hero
  - data-cta: "explore-services"

### Services Landing (`/services`)
- **Primary CTA**: "Book Strategy Session" → `/contact`
- **Secondary CTA**: "View Case Studies" → `/case-studies`

### Full-Stack Development (`/services/fullstack`)
- **Primary CTA**: "Get a Quote" → `/contact`
  - data-cta: "get-fullstack-quote"
- **Secondary CTA**: "See Related Services" → `/services/lead-generation`
- **Tool CTA**: "Calculate Revenue Potential" → `/tools/revenue-calculator`

### Lead Generation (`/services/lead-generation`)
- **Primary CTA**: "Book a Consultation" → `/contact`
  - data-cta: "book-leadgen-consultation"
- **Secondary CTA**: "Simulate My Funnel" → `/lead-simulator`
- **Related**: "Explore AI Automation" → `/services/ai-automation`

### AI Automation & Agents (`/services/ai-automation`)
- **Primary CTA**: "Book a Strategy Session" → `/contact`
  - data-cta: "book-ai-strategy"
- **Secondary CTA**: "Calculate My ROI" → `/ai-roi`
- **Related**: "Lead Generation Systems" → `/services/lead-generation`

### Tools Section

#### Revenue Calculator (`/tools/revenue-calculator`)
- **Primary CTA**: "Download My Report" → PDF generation
  - data-cta: "download-revenue-report"
- **Secondary CTA**: "Book Growth Consultation" → `/contact`

#### VAT Assessment (`/vat-assessment`)
- **Primary CTA**: "Download Assessment" → PDF generation
  - data-cta: "download-vat-assessment"
- **Secondary CTA**: "Speak to an Expert" → `/contact`

#### Automation ROI (`/ai-roi`)
- **Primary CTA**: "Download ROI Report" → PDF generation
  - data-cta: "download-roi-report"
- **Secondary CTA**: "Book Strategy Session" → `/contact`

#### Lead Simulator (`/lead-simulator`)
- **Primary CTA**: "Email Me My Report" → Form submission
  - data-cta: "email-lead-report"
- **Secondary CTA**: "Book Funnel Strategy Session" → `/contact`

### Resources

#### Reports (`/resources/reports`)
- **Primary CTA**: "Download Report" → `/resources/reports/[slug]`
- **Secondary CTA**: "Access All Reports" → `/resources/reports`

#### Guides (`/resources/guides`)
- **Primary CTA**: "Download Guide" → `/resources/guides/[slug]`
- **Secondary CTA**: "Join Newsletter" → Newsletter signup

### Case Studies (`/case-studies`)
- **Primary CTA**: "View Full Case Study" → `/case-studies/[slug]`
- **Secondary CTA**: "Book a Consultation" → `/contact`

### Contact Page (`/contact`)
- **Primary CTA**: "Send Message" → Form submit
  - data-cta: "send-contact-form"
- **Secondary CTA**: "Book Meeting" → Calendly link
  - data-cta: "book-calendly"

### Privacy & Legal (`/privacy`, `/data-handling`)
- **Primary CTA**: "Back to Home" → `/`
- **Footer CTA**: "Book Growth Call" → `/contact`

## Component Library

### Button Variants

```tsx
<Button variant="primary">   // Emerald-teal gradient, white text
<Button variant="secondary">  // White/10 bg, white text
<Button variant="outline">    // Border only, transparent
<Button variant="ghost">      // No background or border
```

### Size Options

```tsx
<Button size="sm">   // 40px min-height
<Button size="md">   // 48px min-height (default)
<Button size="lg">   // 56px min-height
<Button size="xl">   // 60px min-height
```

### Tracking Attributes

All CTAs include:
- `data-cta`: Identifies the specific call-to-action
- `data-location`: Page section (hero, cta-section, footer, etc.)

### Accessibility

- All buttons have min-height of 48px (44px for sm)
- aria-label automatically set from children text
- Focus-visible ring with 2px offset
- Keyboard navigation support

## Implementation Checklist

- [x] Create Button component with variants
- [x] Create CTASection component
- [x] Create ActionSchema component
- [x] Update Hero section
- [x] Update CTA section
- [ ] Update all service pages
- [ ] Update all tool pages
- [ ] Update case studies
- [ ] Update contact page
- [ ] Add schema markup to key pages
- [ ] Test mobile responsiveness
- [ ] Run Lighthouse audit

## Schema.org Implementation

Add to key conversion pages:

```tsx
import { CTASchema } from "@/components/schema/ActionSchema";

// In page component
<CTASchema ctas={[
  { name: "Book Growth Consultation", href: "/contact" },
  { name: "Calculate ROI", href: "/ai-roi" }
]} />
```
