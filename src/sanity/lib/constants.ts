import type { StructureResolver } from 'sanity/structure'

export const SANITY_API_VERSION = '2026-03-11' as const

export const SANITY_QUERY_REVALIDATE_TIME = 2592000 // 30 days in seconds

export const SANITY_QUERY_REVALIDATE_KEY = 'sanity-query-revalidate-key' as const

/** Document types that should be singletons (only one instance allowed) */
const SINGLETONS = new Set(['aboutSection', 'coolProjectsSection'])

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
    S.list()
        .title('Content')
        .items([
            // Singleton: About Section
            S.listItem()
                .title('About Section')
                .id('aboutSection')
                .child(S.document().schemaType('aboutSection').documentId('aboutSection')),

            // Singleton: Cool Projects Section
            S.listItem()
                .title('Cool Projects Section')
                .id('coolProjectsSection')
                .child(
                    S.document().schemaType('coolProjectsSection').documentId('coolProjectsSection')
                ),

            S.divider(),

            // All other document types (excluding singletons)
            ...S.documentTypeListItems().filter((item) => !SINGLETONS.has(item.getId() ?? '')),
        ])
