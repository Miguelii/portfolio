import { type SchemaTypeDefinition } from 'sanity'
import { aboutSectionType } from '@/sanity/schemaTypes/about-section'
import { projectsSectionType } from '@/sanity/schemaTypes/projects-section'
import { writingPostType } from '@/sanity/schemaTypes/writing-post'

export const schema = {
    types: [aboutSectionType, projectsSectionType, writingPostType],
} satisfies { types: SchemaTypeDefinition[] }
