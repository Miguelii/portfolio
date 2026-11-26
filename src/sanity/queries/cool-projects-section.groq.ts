export const COOL_PROJECTS_SECTION_GROQ = `
    *[_id == "coolProjectsSection"][0] {
        "projects": projects[] { "id": _key, name, description, url }
    }
`
