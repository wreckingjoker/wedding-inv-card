# CLAUDE.md — Roshini & Jacob Interactive Wedding Invitation Website

## Project Overview

Build a premium, elegant, mobile-first **interactive digital wedding invitation website** for:

# ROSHINI & JACOB

The website should feel like a luxury wedding invitation brought to life on the web.

The visual inspiration is a soft, romantic floral invitation card with:

- Warm ivory / off-white background
- Delicate white roses
- Soft eucalyptus and sage-green leaves
- Botanical decorations around the corners and edges
- Plenty of clean negative space
- Minimal, timeless typography
- Gentle animations and subtle interactions

The final website must be highly aesthetic, emotional, elegant, and optimized for sharing through WhatsApp and Instagram.

---

# Core Objective

Create a single-page interactive wedding invitation website that:

1. Beautifully introduces Roshini & Jacob.
2. Displays wedding event details.
3. Provides an interactive countdown.
4. Allows guests to RSVP.
5. Counts the exact number of guests attending.
6. Allows the couple/admin to view RSVP statistics.
7. Works beautifully on mobile devices.
8. Feels premium and cinematic without becoming heavy or slow.

---

# Design Direction

## Overall Style

**Theme:** Elegant botanical luxury wedding invitation

Use the uploaded floral invitation image as the primary visual inspiration.

Design characteristics:

- Soft ivory background: `#F7F5F0`
- Warm white: `#FFFDF9`
- Sage green accents: `#8C9A84`
- Eucalyptus green: `#66735F`
- Soft champagne/gold accents: `#B89B6A`
- Dark elegant text: `#2E302B`

Avoid:

- Bright colors
- Neon colors
- Heavy gradients
- Cheap-looking wedding templates
- Overly animated elements
- Excessive glassmorphism

The experience should feel like opening a physical luxury wedding card.

---

# Typography

Use elegant font combinations such as:

## Display / Couple Names

- Cormorant Garamond
- Playfair Display
- Great Vibes (sparingly)
- Allura (optional)

## Body Text

- Montserrat
- Lato
- Inter

Suggested combination:

- Names: `Cormorant Garamond`
- Script accents: `Great Vibes`
- Body: `Montserrat`

Typography should be spacious, elegant, and easy to read.

---

# Recommended Tech Stack

Use:

- **Next.js**
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui** where useful
- **Lucide React** icons
- **Framer Motion** for subtle animations

For database/backend, use:

- **Supabase** preferred

Supabase should store RSVP submissions.

Alternative fallback:

- Google Sheets via API / webhook

Use a clean architecture so the RSVP data layer can easily be replaced later.

---

# Website Structure

Create a smooth single-page experience with the following sections.

---

## 1. Opening / Landing Screen

The first screen should feel like a wedding invitation cover.

### Layout

Centered composition:

Small text:

> Together with their families

Then the names:

# Roshini

### &

# Jacob

Use large elegant serif typography.

Below:

> Request the pleasure of your company  
> as they celebrate their wedding.

Add a soft animated botanical frame around the page.

The floral decorations should appear primarily in:

- Top-right corner
- Bottom-left corner
- Bottom-right corner
- Subtle left-side elements

Keep the center clean.

### Interaction

Add a button:

**OPEN INVITATION**

When clicked:

- Fade transition
- Soft floral particles/leaves may subtly move
- Scroll smoothly into the main invitation

Do NOT make the animation excessive.

---

## 2. Couple Introduction

A romantic section introducing the couple.

Possible heading:

> A Beautiful Beginning

Display:

**Roshini & Jacob**

Optional quote:

> "Two hearts, one beautiful journey, and a lifetime of love."

Use elegant spacing and subtle fade-up animation.

Optionally include:

- Couple photograph
- Decorative floral frame

The image should be easy to replace from a single configuration file.

---

# 3. Wedding Details

Create a visually elegant event information card.

Display:

## THE WEDDING

### Date

`[WEDDING DATE]`

### Time

`[CEREMONY TIME]`

### Venue

`[VENUE NAME]`

### Address

`[FULL ADDRESS]`

Include icons for:

- Calendar
- Clock
- Map Pin

Add buttons:

### ADD TO CALENDAR

Support:

- Google Calendar link
- ICS download if practical

### GET DIRECTIONS

Open Google Maps using the venue location.

All wedding details must come from a centralized configuration file so they are easy to update.

Example:

```ts
export const weddingDetails = {
  bride: "Roshini",
  groom: "Jacob",
  date: "2026-12-20",
  ceremonyTime: "11:00 AM",
  venue: "Venue Name",
  address: "Full Venue Address",
  googleMapsUrl: "",
};
```

Do not hardcode details across multiple components.

---

# 4. Countdown Section

Create an elegant wedding countdown.

Heading:

# Counting Down To Forever

Display four units:

- DAYS
- HOURS
- MINUTES
- SECONDS

Style:

- Minimal
- Elegant serif numbers
- Subtle botanical decoration

The countdown must update in real time.

When the wedding date arrives, display:

> The Celebration Has Begun ✨

---

# 5. Wedding Timeline

Create a beautiful vertical timeline.

Example structure:

### 10:00 AM

Guests Arrive

### 11:00 AM

Wedding Ceremony

### 1:00 PM

Reception & Lunch

Make the timeline easy to edit through configuration.

Use:

- Thin elegant vertical line
- Small botanical icons
- Gentle scroll animations

---

# 6. RSVP Section

This is one of the most important features.

Heading:

# Will You Celebrate With Us?

Subtext:

> Your presence would mean the world to us.

Create a premium RSVP form.

---

## RSVP Fields

### Full Name

Required

### Phone Number

Required

### Email

Optional

### Will you be attending?

Options:

- Joyfully Accept
- Regretfully Decline

Use beautiful selectable cards/buttons instead of boring radio buttons.

---

## Number of Guests

If the guest selects **Joyfully Accept**, show:

### How many people will be attending?

Provide:

- Minus button
- Number display
- Plus button

Rules:

- Minimum: 1
- Maximum: configurable (default 10)

Example:

`−   2 Guests   +`

This number represents the total number of people arriving under that RSVP.

If they select **Regretfully Decline**:

- Hide the guest count selector
- Store attending count as `0`

---

## Optional RSVP Fields

Add optional:

### Dietary Requirements

Textarea or select

### Special Message for the Couple

Textarea

---

## Submit Button

Elegant primary button:

# CONFIRM RSVP

On successful submission:

Show a beautiful success state:

> Thank You! 🤍

> We can't wait to celebrate this beautiful day with you.

Show the submitted guest count.

Add subtle floral animation/confetti.

Do NOT use loud party confetti.

---

# RSVP Database Requirements

Create a database table named:

`rsvps`

Suggested schema:

```sql
id UUID PRIMARY KEY
created_at TIMESTAMP
name TEXT NOT NULL
phone TEXT NOT NULL
email TEXT
attendance_status TEXT NOT NULL
guest_count INTEGER DEFAULT 0
dietary_requirements TEXT
message TEXT
```

Attendance status values:

- `attending`
- `not_attending`

---

# Duplicate RSVP Protection

Prevent accidental duplicate submissions.

Before inserting an RSVP:

Check whether the phone number already exists.

If it exists:

Display:

> It looks like an RSVP has already been submitted with this phone number.

Provide options:

- Update RSVP
- Cancel

If implementing updates:

- Allow guest to update attendance status and guest count.

---

# 7. RSVP Statistics / Guest Counter

Create a subtle public display section.

Example:

# We Can't Wait To Celebrate With You

Display:

**XX**
Guests Joining the Celebration

This should calculate:

```text
SUM(guest_count)
WHERE attendance_status = attending
```

Also display optionally:

- Number of RSVP responses
- Confirmed guests

Do NOT expose guest names publicly.

The counter should update automatically after successful RSVP submission.

---

# 8. Photo / Memory Section

Create an optional elegant gallery section.

Heading:

# Our Story

Use:

- Couple photos
- Engagement photos
- Childhood photos (optional)

Use a masonry or editorial-style layout.

Images should:

- Have soft rounded corners
- Load efficiently
- Open in a lightweight modal/lightbox

Do not make the gallery visually overwhelming.

---

# 9. Final Closing Section

Create an emotional closing screen.

Display:

# Roshini & Jacob

Then:

> We would be honoured to have you with us  
> as we begin this beautiful new chapter together.

Add:

**Save the Date**

`[DATE]`

Finish with:

> With Love 🤍

Add subtle botanical artwork around the bottom.

---

# Navigation

Use a minimal sticky navigation.

On desktop:

- Home
- Our Story
- Details
- Timeline
- RSVP

On mobile:

Use a compact menu or floating navigation.

Ensure RSVP is always easy to access.

---

# Animations

Use Framer Motion.

Animations should be subtle and elegant.

Allowed:

- Fade up
- Fade in
- Gentle scale
- Slow floating leaves
- Soft parallax
- Scroll reveal
- Smooth page transitions

Avoid:

- Fast spinning
- Aggressive bouncing
- Excessive confetti
- Overly complex animations

The feeling should be:

> Calm, romantic, luxurious.

---

# Background Decoration

Use botanical decorative elements inspired by the uploaded invitation.

Important:

The center content must remain highly readable.

Decorations should stay around:

- Corners
- Borders
- Section edges

Use:

- White roses
- Eucalyptus
- Sage leaves
- Soft green foliage

Prefer transparent PNG/SVG botanical assets.

Create reusable components:

```text
FloralCorner
BotanicalDivider
FloatingLeaves
```

---

# Mobile-First Requirements

The majority of guests may open the invitation from WhatsApp.

Therefore prioritize mobile UX.

The website must look excellent on:

- iPhone
- Android
- Tablet
- Desktop

Requirements:

- Large tap targets
- Readable fonts
- No horizontal scrolling
- Fast loading
- RSVP form optimized for one-handed use
- Smooth scrolling

---

# Performance Requirements

Optimize for fast loading.

Use:

- Next.js Image component
- Lazy loading
- Compressed images
- Minimal JavaScript
- Optimized animations

Target:

- Fast mobile load
- High Lighthouse performance
- No layout shift

---

# Accessibility

Include:

- Proper semantic HTML
- Labels for all form inputs
- Keyboard navigation
- Good contrast
- Alt text for images
- Respect `prefers-reduced-motion`

---

# Admin Dashboard

Create a protected admin dashboard.

Route:

```text
/admin
```

Authentication can use:

- Supabase Auth

Dashboard should show:

# Wedding RSVP Dashboard

---

## Summary Cards

Display:

### Total RSVP Responses

### Confirmed Guests

### Declined Invitations

### Pending / Other

---

## RSVP Table

Columns:

- Name
- Phone
- Email
- Attendance
- Number of Guests
- Dietary Requirements
- Message
- Submitted Date

Features:

- Search by name
- Search by phone
- Filter attending
- Filter declined
- Sort by date
- Export CSV

---

## Guest Count Calculation

Show prominently:

# TOTAL EXPECTED GUESTS

Calculate:

```text
SUM of guest_count
for all attending RSVPs
```

This is the primary operational metric for the couple.

---

# Configuration System

Create a central file:

```text
src/config/wedding.ts
```

It should contain all editable information.

Example:

```ts
export const weddingConfig = {
  bride: {
    name: "Roshini",
  },

  groom: {
    name: "Jacob",
  },

  wedding: {
    date: "",
    time: "",
    venue: "",
    address: "",
    mapsUrl: "",
  },

  timeline: [
    {
      time: "",
      title: "",
    },
  ],

  social: {
    hashtag: "",
  },
};
```

The couple should be able to update wedding details without searching through the codebase.

---

# Suggested Project Structure

```text
src/
│
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   ├── admin/
│   │   └── page.tsx
│   └── api/
│       └── rsvp/
│           └── route.ts
│
├── components/
│   ├── invitation/
│   │   ├── Hero.tsx
│   │   ├── CoupleIntro.tsx
│   │   ├── WeddingDetails.tsx
│   │   ├── Countdown.tsx
│   │   ├── Timeline.tsx
│   │   ├── RSVPForm.tsx
│   │   ├── GuestCounter.tsx
│   │   ├── Gallery.tsx
│   │   └── Closing.tsx
│   │
│   ├── floral/
│   │   ├── FloralCorner.tsx
│   │   ├── BotanicalDivider.tsx
│   │   └── FloatingLeaves.tsx
│   │
│   └── ui/
│
├── config/
│   └── wedding.ts
│
├── lib/
│   ├── supabase.ts
│   └── utils.ts
│
└── types/
    └── rsvp.ts
```

---

# Supabase Setup

Environment variables:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

Never expose service role keys to the frontend.

Use Row Level Security appropriately.

---

# RSVP Validation

Use:

- Zod
- React Hook Form

Validation rules:

### Name

Minimum 2 characters

### Phone

Required and valid format

### Email

Validate only if provided

### Attendance

Required

### Guest Count

Must be:

- `0` if declining
- `>= 1` if attending

---

# Error Handling

Handle:

- Network failure
- Invalid input
- Duplicate RSVP
- Database errors

Use friendly messages.

Example:

> Something went wrong while submitting your RSVP. Please try again.

Never expose raw technical errors to guests.

---

# SEO and Sharing

Configure metadata:

Title:

> Roshini & Jacob | Wedding Invitation

Description:

> Join us as we celebrate the wedding of Roshini & Jacob.

Create:

- Open Graph image
- WhatsApp-friendly preview
- Mobile optimized metadata

The website should look beautiful when shared on WhatsApp.

---

# Final Visual Standard

The final result should feel comparable to a professionally designed luxury wedding microsite.

Keywords:

- Romantic
- Elegant
- Botanical
- Timeless
- Soft
- Minimal
- Premium
- Emotional
- Cinematic
- Mobile-first

The uploaded floral invitation should strongly influence the visual atmosphere:

**soft ivory paper + white roses + eucalyptus leaves + botanical corners + clean central space.**

---

# Important Implementation Instructions

1. Build the full working website, not just static UI.
2. Ensure the RSVP system actually stores data.
3. Ensure guest counts are calculated correctly.
4. Make all wedding details easy to edit.
5. Make the design exceptional on mobile.
6. Do not use placeholder lorem ipsum.
7. Use realistic wedding copy.
8. Keep animations subtle.
9. Maintain consistent spacing and typography.
10. Write clean, production-quality TypeScript.

---

# Build Order

Follow this order:

1. Initialize Next.js project.
2. Configure Tailwind and fonts.
3. Create global wedding theme.
4. Create reusable botanical decoration components.
5. Build landing invitation.
6. Build wedding details and countdown.
7. Build timeline.
8. Configure Supabase.
9. Build RSVP form and validation.
10. Implement duplicate RSVP handling.
11. Build guest counter.
12. Build admin dashboard.
13. Add animations.
14. Optimize mobile experience.
15. Test the complete RSVP flow.

---

# Definition of Done

The project is complete when:

- The website looks like a premium digital wedding invitation.
- Roshini & Jacob are prominently featured.
- Wedding details are editable from configuration.
- Countdown works.
- RSVP submissions work.
- Guest count accurately calculates total attendees.
- Duplicate RSVPs are handled.
- Admin can view RSVP data.
- Admin can export RSVP data.
- Website is fully responsive.
- WhatsApp sharing preview is configured.
- The design feels elegant and aesthetically polished.

Focus on making this feel like a memorable digital experience, not a standard event website.
