# DrPlus Marketing Page — Product Plan

## 1. Project goal

Create a polished, interactive, SEO-focused marketing website for the DrPlus healthcare app.

The page should make DrPlus feel trustworthy, modern, convenient, and easy to use while guiding visitors toward downloading the app or starting a booking journey.

Initial implementation scope:

- Static marketing website
- HTML, Tailwind CSS, and JavaScript
- Vite-based development setup
- Responsive layout for mobile, tablet, laptop, and large desktop screens
- No backend required for the first version

## 2. Core experience

Primary user journey:

1. Visitor lands on the page and immediately understands what DrPlus does.
2. Visitor sees an engaging interactive visual that communicates simple healthcare access.
3. Visitor explores services and app benefits.
4. Visitor sees clear trust signals and a simple “how it works” flow.
5. Visitor downloads the app from the Apple App Store or Google Play Store.
6. Visitor can continue to the DrPlus app or contact/support flow where appropriate.

Primary conversion:

- Download the DrPlus app

Secondary conversions:

- Explore services
- Start booking
- Learn how DrPlus works
- Contact DrPlus support

## 3. Page structure

### 3.1 Header

- DrPlus logo
- Desktop navigation: Services, How it works, Why DrPlus, FAQs
- Primary CTA: Get the app or Book a service
- Mobile navigation menu
- Optional sticky header after scrolling

### 3.2 Hero section

Purpose: explain the product within the first viewport.

Suggested message direction:

- “Healthcare that comes to you.”
- “Your care, connected.”
- “Simple access to better healthcare with DrPlus.”

Elements:

- Strong SEO-friendly H1
- Supporting paragraph using natural healthcare and home-care keywords
- Primary app-download CTA
- Secondary services CTA
- Apple App Store and Google Play badges
- Interactive product/app visual
- Modern layered gradient background

### 3.3 Interactive 3D product visual

Create a lightweight 3D-style visual without making the page heavy.

Possible direction:

- Floating DrPlus phone mockup
- Layered healthcare cards around the phone
- Service cards shifting gently with pointer movement
- Depth created with perspective, shadows, gradients, and transforms
- Optional CSS 3D tilt on desktop
- Reduced-motion fallback

The 3D treatment should feel premium and trustworthy, support the healthcare message, never interfere with readability or CTA interaction, and degrade gracefully on low-power devices.

### 3.4 Trust/value strip

Short proof-oriented statements such as:

- Care at home
- Trusted healthcare services
- Easy online booking
- Support when you need it

Any statistics, certifications, ratings, or partner logos must be supplied and verified before publishing.

### 3.5 Services section

Show DrPlus service categories using clear cards or interactive chips.

Potential services from the existing DrPlus app:

- Doctor on call
- Nursing at home
- Physiotherapy
- Blood tests
- Radiology
- IV therapy
- Prescription or doctor’s note support

Each service card should include an icon or image, short description, optional Learn more interaction, and mobile-friendly stacking.

### 3.6 How it works

Use a three- or four-step flow:

1. Choose a service
2. Select a convenient time
3. Confirm your details
4. Receive care and track your booking

Use a visual timeline or connected cards on desktop and a vertical flow on mobile.

### 3.7 Why DrPlus

Explain the product benefits in plain language:

- Convenient access to healthcare
- Clear service information
- Simple booking experience
- At-home care options
- Booking and health information in one place
- Helpful notifications and follow-up

Avoid medical promises or claims that cannot be substantiated.

### 3.8 App showcase

Show app UI previews such as:

- Home dashboard
- Service discovery
- Booking flow
- Booking history
- Rewards or profile experience

Use an interactive tabbed or swipeable showcase with static fallback content.

### 3.9 Testimonials or social proof

Include only approved testimonials.

If testimonials are not available, use a What makes DrPlus different section instead of inventing reviews or user numbers.

### 3.10 FAQ section

Use accessible accordion panels for:

- What services does DrPlus offer?
- Can I book care at home?
- Which locations are supported?
- How do I download the app?
- How do I manage or reschedule a booking?
- How do I contact support?

FAQ content must use real DrPlus policies and service availability.

### 3.11 Final CTA

Close with a high-contrast app-download section:

- Clear headline
- Short reassurance
- Apple App Store badge
- Google Play badge
- Optional QR code
- Support/contact link

### 3.12 Footer

- DrPlus logo
- Short brand statement
- Service links
- Company/about links
- Privacy policy
- Terms of use
- Support/contact details
- Official social links

## 4. Visual direction

### Brand

- Use the existing DrPlus logo and app icon.
- Preserve the established red and purple brand family with softer healthcare neutrals.
- Use strong contrast and generous whitespace.

### Background

Create a modern background system using:

- Warm off-white base
- Soft red/purple gradient fields
- Subtle radial glows
- Abstract translucent blobs or medical-inspired line patterns
- Fine grain/noise only if it does not reduce clarity
- Light and dark sections for rhythm

The background must stay behind content and remain readable on all screen sizes.

### UI style

- Rounded cards
- Calm shadows
- Clear hierarchy
- Premium but approachable typography
- Large readable headings
- Consistent button shapes
- Subtle hover and focus states
- Avoid overloading the page with animation

## 5. Interaction requirements

- Smooth scroll for navigation links
- Mobile menu open/close interaction
- Interactive service cards
- App showcase tabs or carousel
- FAQ accordion
- Scroll reveal animations
- Desktop pointer-based 3D tilt for the hero visual
- CTA hover, focus, and pressed states
- Optional back-to-top control after scrolling

Accessibility requirements:

- Keyboard-operable navigation and controls
- Visible focus states
- Semantic buttons and links
- ARIA labels where needed
- prefers-reduced-motion support
- Sufficient color contrast
- Alt text for meaningful images
- Decorative images marked appropriately

## 6. Responsive behavior

### Mobile

- Single-column layout
- Compact sticky header or menu drawer
- Touch-friendly controls
- Full-width CTAs where useful
- No hover-only information
- Reduced or simplified 3D effects
- Optimized image sizes

### Tablet

- Two-column hero where space allows
- Wrapped service cards
- App showcase remains swipeable
- Balanced section spacing

### Desktop

- Wide constrained content container
- Two-column hero
- Floating visual composition
- Multi-column service and benefit cards
- Horizontal step flow
- Hover effects and richer depth

### Large screens

- Keep content at a readable maximum width
- Avoid stretching text into overly long lines
- Preserve visual balance around the hero illustration

## 7. SEO plan

### Page metadata

Prepare:

- Unique title tag
- Meta description
- Canonical URL
- Open Graph title, description, and image
- Twitter/X card metadata
- Favicon and app icon

Initial metadata direction:

- Title: “DrPlus | Simple, Convenient Healthcare at Home”
- Description: “Discover healthcare services, book care at home, and manage your appointments with the DrPlus app.”

These should be refined once exact markets, locations, and services are confirmed.

### Semantic structure

- One clear H1
- Logical H2 sections
- Descriptive link text
- Semantic header, main, section, nav, and footer elements
- Accessible FAQ structure
- Descriptive image alt text

### Structured data

Consider adding Organization, MobileApplication, WebSite, FAQPage, Service, or Offer structured data only when the visible content qualifies and the details are accurate.

### Content SEO

Naturally target phrases related to:

- DrPlus healthcare app
- healthcare services at home
- doctor home visit
- nursing at home
- physiotherapy at home
- home blood tests
- healthcare booking app

Exact keywords should be adjusted to DrPlus’s target countries, cities, and service availability.

## 8. Official app download destinations

Use these links for all app-store buttons:

- Google Play: https://play.google.com/store/apps/details?id=com.drplus.homecare.user
- Apple App Store: https://apps.apple.com/in/app/dr-plus-home-healthcare/id6757393421

The buttons should:

- Open in a new tab on desktop
- Use clear accessible labels
- Include official store badge assets where available
- Have tracking-ready data attributes without adding invasive analytics by default

## 9. Performance plan

- Use optimized WebP/AVIF imagery where possible
- Lazy-load below-the-fold images
- Avoid large autoplay videos in the hero
- Keep 3D effects CSS-first
- Load JavaScript progressively
- Use transform and opacity for animations
- Avoid layout-shifting media
- Set explicit image dimensions
- Test Lighthouse performance and mobile loading

Targets:

- Fast first contentful paint
- Minimal cumulative layout shift
- Smooth interaction on mid-range mobile devices
- No unnecessary third-party scripts

## 10. Technical structure

Proposed stack:

- Vite
- HTML
- Tailwind CSS
- JavaScript modules
- Optional small utility modules for interactions

Suggested structure:

~~~text
drplus_marketing_page/
├── PLAN.md
├── package.json
├── index.html
├── public/
│   ├── images/
│   ├── icons/
│   └── site.webmanifest
├── src/
│   ├── main.js
│   ├── styles.css
│   ├── components/
│   ├── data/
│   └── interactions/
└── README.md
~~~

## 11. Content and asset checklist

Before implementation, confirm:

- Final DrPlus tagline
- Exact service list
- Supported locations
- Official support email and phone number
- Privacy policy URL
- Terms URL
- Approved app screenshots
- Approved testimonials
- Any certifications, ratings, or partner logos
- Official social media links

Do not invent healthcare claims, patient outcomes, user counts, ratings, or availability.

## 12. Delivery phases

### Phase 1 — Foundation

- Create Vite project
- Configure Tailwind
- Add brand tokens and typography
- Add global responsive layout

### Phase 2 — Core page

- Header
- Hero
- App-store CTAs
- Trust strip
- Services
- How it works
- Final CTA
- Footer

### Phase 3 — Interactivity

- Mobile menu
- Smooth scroll
- App showcase interaction
- FAQ accordion
- Scroll reveals
- 3D hero interaction

### Phase 4 — SEO and quality

- Metadata
- Structured data
- Accessibility pass
- Responsive QA
- Performance optimization
- Browser testing

### Phase 5 — Content finalization

- Replace placeholders with approved copy
- Add official store links
- Add approved screenshots and social proof
- Confirm legal links

## 13. Definition of done

The project is ready for review when:

- The page works at mobile, tablet, desktop, and large desktop widths.
- The hero communicates DrPlus within a few seconds.
- Both app-store buttons are visible and correctly linked.
- The UI includes a tasteful interactive 3D effect.
- Interactive controls work with mouse, touch, and keyboard.
- Reduced-motion behavior is implemented.
- No major layout shifts or overflow issues exist.
- Page metadata and semantic headings are present.
- Lighthouse and accessibility issues have been reviewed.
- All healthcare claims and business details are approved.

## 14. Open decisions

These details should be confirmed before coding:

- Exact project URL/domain
- Target countries and cities
- Final DrPlus tagline
- Final service list
- Whether the page should link into the existing DrPlus app
- Whether a light-only or light/dark visual system is required
- Whether testimonials and statistics are available
- Whether the 3D visual should use CSS only or include a small WebGL/Three.js enhancement

