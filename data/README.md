# Data Files Guide

## Overview
This folder contains JSON data files that serve as the single source of truth for site content. Changes here automatically update the website.

## Files

### `events.json` - Event Management
Controls all events displayed on the Home page (Upcoming Events section) and the Events page.

**Schema:**
```json
{
  "events": [
    {
      "slug": "unique-event-id-2025-03-15",
      "title": "Event Title",
      "date": "2025-03-15",
      "time": "10:00 AM - 4:00 PM",
      "location": "Venue Name, Address",
      "description": "Full description of the event...",
      "image": "/events/event-photo.jpg",
      "status": "published"
    }
  ]
}
```

**Fields:**
- `slug` (string, required): Unique identifier, used for URLs and anchors
- `title` (string, required): Event name
- `date` (string, required): ISO format YYYY-MM-DD for proper sorting
- `time` (string, required): Display time (any format)
- `location` (string, required): Venue information
- `description` (string, required): Full event description
- `image` (string, required): Path to image in `/public/` or full URL
- `status` (enum, required): "published", "draft", or "cancelled"

**How it works:**
- Events with `date` >= today and `status: "published"` show as "Upcoming"
- Events with `date` < today show as "Past Events"
- Home page displays the first 3 upcoming events
- Events page displays all upcoming and past events

---

### `team.json` - Team Member Management
Controls team members displayed on the About > Team page.

**Schema:**
```json
{
  "team": [
    {
      "name": "Full Name",
      "title": "Job Title",
      "bio": "Brief biography...",
      "image": "/team/photo.jpg"
    }
  ]
}
```

**Fields:**
- `name` (string, required): Full name of team member
- `title` (string, required): Job title or role
- `bio` (string, required): Biography (1-2 sentences recommended)
- `image` (string, required): Path to photo in `/public/` or full URL

---

## Quick Workflows

### Add a new event:
1. Add photo to `public/events/your-event.jpg`
2. Add entry to `events.json`:
```json
{
  "slug": "your-event-2025-04-01",
  "title": "Your Event Title",
  "date": "2025-04-01",
  "time": "2:00 PM - 5:00 PM",
  "location": "Event Location",
  "description": "Description here...",
  "image": "/events/your-event.jpg",
  "status": "published"
}
```
3. Commit or restart dev server

### Add a team member:
1. Add photo to `public/team/firstname-lastname.jpg`
2. Add entry to `team.json`:
```json
{
  "name": "Firstname Lastname",
  "title": "Position Title",
  "bio": "Brief bio about this person...",
  "image": "/team/firstname-lastname.jpg"
}
```
3. Commit or restart dev server

### Cancel an event:
Change `"status": "published"` to `"status": "cancelled"` in `events.json`

---

## Validation

Both files are validated with Zod schemas at runtime:
- Invalid JSON will log errors to console during development
- Missing required fields will cause validation to fail
- Type mismatches will be caught automatically

Check the browser console if content doesn't appear as expected.

---

## Tips

✅ **Do:**
- Use ISO date format for events: `YYYY-MM-DD`
- Keep slugs unique and URL-friendly
- Use descriptive image file names
- Test changes in dev before deploying

❌ **Don't:**
- Don't use spaces in slugs or file names
- Don't forget the leading `/` in image paths
- Don't use non-standard date formats (breaks sorting)
- Don't remove required fields

---

## Future Enhancements
- Admin UI for editing (planned)
- CSV import/export (planned)
- Draft previews (planned)
- Event categories/tags (planned)

