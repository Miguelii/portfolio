import { SINGLETONS } from '@/sanity/singletons'

export const ABOUT_SECTION_GROQ = `
    *[_id == "${SINGLETONS.aboutSection.id}"][0] {
        title,
        "paragraphs": paragraphs[] { "id": _key, text }
    }
`
