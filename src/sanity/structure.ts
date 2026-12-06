import type { StructureResolver } from 'sanity/structure'
import { SINGLETONS } from '@/sanity/singletons'

const singletons = Object.values(SINGLETONS)
const singletonIds = new Set<string>(singletons.map(({ id }) => id))

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
    S.list()
        .title('Content')
        .items([
            ...singletons.map(({ id, title }) =>
                S.listItem().title(title).id(id).child(S.document().schemaType(id).documentId(id))
            ),

            S.divider(),

            // All other document types (excluding singletons)
            ...S.documentTypeListItems().filter((item) => !singletonIds.has(item.getId() ?? '')),
        ])
