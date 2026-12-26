# Cool projects: list and grid views

**Why:** show the projects instead of only describing them. Reference: https://nexvyn.dev/

**Goals**

- Toggle between grid (default) and list. The choice is remembered in the `projects-view` cookie for a year.
- Grid: two columns (one on mobile); card with background colour, icon and site video; name and one-line description below.
- Video is muted, loops, plays only while visible, and stays paused with reduced motion.
- List: icon, name, full description.
- Content comes from Sanity: optional `icon`, `video` and `color` per project.
- Without an icon, show the project's initial. Without a video, show only background and icon.

**Non-goals:** GitHub stars, hand-drawn title, recording the videos.

**Constraints:** CSP must allow media from `cdn.sanity.io`; `next/image` must allow the same host.

**Approaches**

- Fields in Sanity (picked): media changes without a deploy.
- Files in `public/`: simpler, but each change needs a deploy.
- Automatic favicon: rejected, both projects link to GitHub and would show its icon.

**Remembering the view**

- Cookie read in `proxy.ts`, which serves a second static homepage (`/home-list`) at `/` (picked): both pages stay static and there is no flash.
- `cookies()` in the page: rejected, the homepage would stop being static.
- `localStorage`: rejected, the server can't read it.
