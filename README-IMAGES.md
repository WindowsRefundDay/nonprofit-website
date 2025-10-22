# Image Management Guide

## Overview
This website uses a single-source-of-truth approach for content. Images are stored in `public/` and referenced via JSON data files.

## Folder Structure

```
public/
├── events/          # Event photos
├── team/            # Team member headshots
└── assets/          # General site images (logos, heroes, etc.)
```

## Adding Event Images

1. **Add the image file:**
   - Place your image in `public/events/`
   - Example: `public/events/health-fair-2025.jpg`

2. **Update the events data:**
   - Open `data/events.json`
   - Set the `image` field to the path: `"/events/health-fair-2025.jpg"`

3. **Example event entry:**
```json
{
  "slug": "community-health-fair-2025-03-15",
  "title": "Community Health Fair",
  "date": "2025-03-15",
  "time": "10:00 AM - 4:00 PM",
  "location": "Community Center",
  "description": "Join us for...",
  "image": "/events/health-fair-2025.jpg",
  "status": "published"
}
```

## Adding Team Photos

1. **Add the image file:**
   - Place your image in `public/team/`
   - Example: `public/team/sarah-johnson.jpg`

2. **Update the team data:**
   - Open `data/team.json`
   - Set the `image` field to the path: `"/team/sarah-johnson.jpg"`

3. **Example team entry:**
```json
{
  "name": "Sarah Johnson",
  "title": "Executive Director",
  "bio": "Sarah brings 15 years of experience...",
  "image": "/team/sarah-johnson.jpg"
}
```

## Image Recommendations

### Events
- **Format:** JPG or PNG
- **Dimensions:** 1200×800px (3:2 ratio) recommended
- **File size:** Under 500KB for fast loading

### Team
- **Format:** JPG or PNG
- **Dimensions:** 600×600px (1:1 ratio) recommended
- **File size:** Under 200KB

### General Assets
- **Logos:** SVG preferred, or PNG with transparent background
- **Hero images:** 1920×1080px or larger

## Workflow

### To add a new event:
1. Drop the photo in `public/events/`
2. Add an entry in `data/events.json` with the image path
3. Commit and deploy (or restart dev server)

### To update team photos:
1. Drop the photo in `public/team/`
2. Update the `image` field in `data/team.json`
3. Commit and deploy

## Using Remote Images

You can also use external URLs:
```json
{
  "image": "https://example.com/photo.jpg"
}
```

## Fallback Images

If an image is missing, the site will use:
- Events: `/placeholder.svg`
- Team: `/placeholder-user.jpg`

## Notes

- All paths are relative to the `public/` folder
- Leading slash is required: `"/events/photo.jpg"` ✅ not `"events/photo.jpg"` ❌
- File names should be lowercase with hyphens: `health-fair-2025.jpg`
- Avoid spaces in file names

## Future Enhancements

- Next.js Image optimization (coming soon)
- Automatic image resizing
- WebP conversion for better performance

## Spacing & Motion Guidelines (Apple HIG Inspired)

- **Spacing Scale:**
  - Tokens defined in `app/globals.css` (`--space-sm`, `--space-md`, etc.) follow an 8–12pt rhythm.
  - Use utility helpers: `.section-y`, `.section-y-soft`, `.stack-sm`, `.stack-md`, `.stack-lg` to maintain consistent vertical rhythm.
  - Section padding: hero/primary blocks use `.section-y`; supporting blocks use `.section-y-soft`.

- **Cards & Surfaces:**
  - Primary cards (`EventCard`, `TeamMemberCard`) use rounded-3xl corners, generous padding, and subtle elevation (`shadow-sm` → `shadow-md` on hover) per HIG depth guidance.
  - Keep internal spacing aligned to spacing tokens (e.g., `p-8`, `space-y-5`).

- **Navigation & Buttons:**
  - Header links use even `gap-8`; CTA buttons adopt pill shape with ≥44px height (`rounded-full`, `px-6`, `py-3`).
  - Mobile navigation overlay uses blurred backdrop to mirror iOS sheets.

- **Motion:**
  - Global transitions scoped to interactive elements with natural cubic-bezier curves (`cubic-bezier(0.25, 0.1, 0.25, 1)`).
  - Hover/focus states rely on subtle elevation, color, or scale changes; no blanket `transition: all`.
  - Respect `prefers-reduced-motion` to disable non-essential animations automatically.

- **Typography:**
  - Section headings employ `.section-heading` helper to maintain uniform spacing and alignment.
  - Uppercase labels (footer, cards) use letter-spacing to match Apple’s secondary callouts.

Refer to these rules when creating new sections or components to preserve the Apple HIG-inspired experience across the site.

