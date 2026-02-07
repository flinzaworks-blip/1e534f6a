# Flinza Works - Product Requirements Document

## Project Overview
Premium performance marketing agency website for Flinza Works, specializing in AI UGC, Meta Ads, and Organic Content for ecommerce brands.

**Date Created:** February 7, 2025

---

## Original Problem Statement
Create a complete, production-ready, hosting-ready website for Flinza Works - a performance marketing agency. The website should have:
- Multiple pages (Homepage, Case Studies, Service pages, Contact)
- Premium monochrome design aesthetic
- Brand colors: #2D0106 (crimson), #07172E (navy), #050505 (background)
- Typography: Cormorant Garamond, Instrument Serif, Inter, DM Sans
- Working contact form with backend
- Video testimonial placeholders
- Instagram-only social integration
- Calendly integration for booking calls

---

## User Personas

### Primary: E-commerce Brand Owners/CMOs
- Spending $20K-100K+ monthly on ads
- Looking for performance-driven marketing partners
- Values data-driven results over vanity metrics
- Needs rapid creative iteration

### Secondary: Marketing Directors
- Seeking scalable content solutions
- Interested in AI-powered UGC
- Looking for proven case studies
- Budget-conscious but quality-focused

---

## Core Requirements (Static)

### Brand Identity
- **Primary Color:** #2D0106 (Crimson) - All CTAs, links, interactive elements
- **Secondary Color:** #07172E (Navy) - Accents, borders
- **Background:** #050505 (Premium black)
- **Typography:**
  - Headlines: Cormorant Garamond (Bold, 72-96px)
  - Subheadlines: Cormorant Garamond (Italic, 28-48px)
  - Card Titles: Instrument Serif (36-48px)
  - Body: Inter (16-18px)
  - Labels: DM Sans (12-14px, uppercase)

### Key Links
- Book A Call CTA: https://calendly.com/iemtiaz911/30min
- Instagram: https://www.instagram.com/flinza.works

### Service Naming
1. AI-Powered UGC Engine (formerly "AI UGC")
2. Creative-First Meta Advertising (formerly "Meta Ads")
3. Brand-Building Content Systems (formerly "Organic Content")

---

## What's Been Implemented

### ✅ Phase 1: Frontend & Backend Foundation (Feb 7, 2025)

**Pages Completed:**
1. **Homepage** (/):
   - Hero section with animated metrics counter
   - Services cards with hover effects (glow, lift, blur)
   - Case studies preview
   - Final CTA section
   - Premium spotlight background effects

2. **Case Studies Page** (/case-studies):
   - 3 case study cards (Still Ring, Jewelry, Skincare)
   - Video testimonial carousel with 3 placeholders
   - Navigation arrows and slide indicators
   - Mute/unmute button
   - Info card overlay

3. **AI UGC Service Page** (/services/ai-ugc):
   - Hero section
   - "Bottleneck vs Breakthrough" comparison
   - 4-step methodology process
   - What's included deliverables
   - Navy CTA section

4. **Contact Page** (/contact):
   - Working contact form
   - Globe visual with animated pins
   - Form validation
   - Backend integration

**Components:**
- Navigation (fixed header, dropdown, mobile menu)
- Footer (4-column layout, Instagram link only)

**Backend:**
- FastAPI server with /api prefix
- Contact form submission endpoint (POST /api/contact)
- Contact form retrieval endpoint (GET /api/contact)
- MongoDB integration
- Email validation
- Timestamp tracking

**Technical Stack:**
- React 19 + React Router
- Tailwind CSS (custom config)
- FastAPI + Motor (async MongoDB)
- Google Fonts integration
- Lucide React icons
- Sonner (toast notifications)

---

## Prioritized Backlog

### P0 Features (Critical)
- [ ] Add remaining service pages:
  - Meta Ads service page
  - Organic Content service page
- [ ] Replace video placeholders with actual testimonial videos
- [ ] Test contact form submission flow end-to-end
- [ ] Add form submission confirmation page/modal

### P1 Features (High Priority)
- [ ] Add Privacy Policy page
- [ ] Add Terms of Service page
- [ ] Implement scroll animations for service cards
- [ ] Add loading states for form submission
- [ ] Mobile responsive testing and fixes
- [ ] Cross-browser testing (Chrome, Firefox, Safari, Edge)

### P2 Features (Nice to Have)
- [ ] Blog section for content marketing
- [ ] Client testimonials section (text-based)
- [ ] Team/About page
- [ ] Newsletter signup
- [ ] Analytics integration (Google Analytics)
- [ ] SEO optimization (meta tags, sitemap, robots.txt)

---

## Next Tasks

### Immediate (Next Session):
1. Build Meta Ads service page (/services/meta-ads)
2. Build Organic Content service page (/services/organic-content)
3. Test contact form with real submission
4. Add error handling for form failures
5. Mobile responsive improvements

### Short Term:
1. Add Privacy Policy and Terms pages
2. Implement scroll reveal animations
3. Add 404 error page
4. Performance optimization (image lazy loading)
5. Accessibility audit and fixes

### Long Term:
1. Content management system integration
2. A/B testing setup for CTAs
3. Lead nurturing automation
4. Multi-language support
5. Advanced analytics and conversion tracking

---

## API Contracts

### Contact Form Submission
**Endpoint:** `POST /api/contact`

**Request Body:**
```json
{
  "name": "string",
  "email": "string (email format)",
  "company": "string (optional)",
  "service": "string (optional)",
  "message": "string"
}
```

**Response (Success):**
```json
{
  "id": "uuid",
  "name": "string",
  "email": "string",
  "company": "string",
  "service": "string",
  "message": "string",
  "created_at": "ISO datetime"
}
```

**Response (Error):**
```json
{
  "detail": "error message"
}
```

### Get Contact Submissions
**Endpoint:** `GET /api/contact`

**Response:**
```json
[
  {
    "id": "uuid",
    "name": "string",
    "email": "string",
    "company": "string",
    "service": "string",
    "message": "string",
    "created_at": "ISO datetime"
  }
]
```

---

## Design System

### Colors
```css
--crimson: #2D0106
--navy: #07172E
--background: #050505
--white: #FFFFFF
--gray-light: #CCCCCC
--gray: #AAAAAA
--gray-dark: #666666
```

### Spacing Scale
- Sections: 160-220px padding (top/bottom)
- Cards: 48-60px padding
- Gaps: 8-16px (small), 20-32px (medium), 40-80px (large)

### Animation Timings
- Hover transitions: 300-400ms
- Smooth cubic-bezier: (0.4, 0, 0.2, 1)
- Page loads: 600ms ease-out

---

## Success Metrics

### User Engagement
- Click-through rate on "Book A Call" CTAs
- Time spent on Case Studies page
- Contact form completion rate
- Service page visit duration

### Technical Performance
- Page load time < 2s
- Mobile responsive score > 90%
- Accessibility score (WCAG 2.1 AA)
- Zero critical console errors

---

## Notes
- All "Book A Call" buttons link to Calendly
- Instagram is the only social media platform
- Video testimonials are placeholders (3 slides with carousel)
- Contact form stores submissions in MongoDB
- Backend runs on port 8001 with /api prefix
- Frontend uses REACT_APP_BACKEND_URL environment variable
