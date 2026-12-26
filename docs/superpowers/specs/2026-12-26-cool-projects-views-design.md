# Cool projects: list and grid views

**Why:** show the projects instead of only describing them. Reference: https://nexvyn.dev/

**Goals**

- Toggle between grid (default) and list. The choice is not remembered on reload.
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
