import { SINGLETONS } from '@/sanity/singletons'

export const PROJECTS_SECTION_GROQ = `
    *[_id == "${SINGLETONS.projectsSection.id}"][0] {
        "projects": projects[] {
            "id": _key,
            name,
            description,
            url,
            color,
            "iconUrl": icon.asset->url,
            "videoUrl": video.asset->url
        }
    }
`
