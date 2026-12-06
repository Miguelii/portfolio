/**
 * Document types that only allow one instance. The document `_id` matches the schema type name.
 * To add a singleton, add an entry here: the Studio structure and queries read from this list.
 */
export const SINGLETONS = {
    aboutSection: { id: 'aboutSection', title: 'About Section' },
    projectsSection: { id: 'coolProjectsSection', title: 'Cool Projects Section' },
} as const
