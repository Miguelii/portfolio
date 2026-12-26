# Cool projects views: implementation plan

**Goal:** list/grid toggle for the Cool projects section, with icon, video and colour from Sanity.
**Spec:** `docs/superpowers/specs/2026-12-26-cool-projects-views-design.md`

### Task 1: Data

- [ ] `projects-section.ts` schema: optional `icon` (image), `video` (file, MP4/WebM), `color` (hex string)
- [ ] `pnpm generate:types`
- [ ] Query and `ProjectsSectionDTO`: add `iconUrl`, `videoUrl`, `color`
- [ ] Allow `https://cdn.sanity.io` in CSP `img-src` / `media-src` and in `next.config.ts` images

### Task 2: UI

- [ ] `src/components/projects-section/index.tsx`: `ProjectsSection({ projects })`, grid by default
- [ ] `src/components/projects-section/project-video.tsx`: `ProjectVideo({ src })`
- [ ] Replace the section in `src/app/page.tsx`

**Review focus (each has a test):** no icon, no video, project without URL, empty list, reduced motion, video leaving the viewport.
