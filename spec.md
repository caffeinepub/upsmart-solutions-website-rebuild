# Specification

## Summary
**Goal:** Build a modern single-page marketing website for UpSmart Solutions with a dark navy and teal color palette, smooth scroll navigation, and a backend contact form submission store.

**Planned changes:**
- Sticky top navigation bar with logo, nav links (Home, Services, About, Contact), CTA button, and mobile hamburger menu
- Hero section with bold headline, subheadline, CTA button, and tech-themed background image
- Services section with 4+ responsive cards (icon, title, description) in a grid layout
- About Us section with company description, mission statement, key values, and supporting illustration (two-column on desktop)
- Why Choose Us section with 4+ differentiators displayed as icon + short text items
- Testimonials section with 3–4 client quote cards (quote, name, role/company)
- Contact Us section with a form (Name, Email, Subject, Message) with basic validation and success message, plus company contact details
- Footer with company name, quick links, social media icons, and copyright notice
- Consistent dark navy/teal theme with modern sans-serif typography and scroll-triggered animations on hero and services sections
- Backend canister with `submitContactForm` update method and `getContactSubmissions` query method storing submissions in stable storage

**User-visible outcome:** Visitors can browse a professional single-page website for UpSmart Solutions, explore services, read about the company, and submit a contact form whose data is persisted on-chain.
