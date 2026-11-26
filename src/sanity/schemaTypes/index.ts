import { type SchemaTypeDefinition } from 'sanity'
import { aboutSectionType } from '@/sanity/schemaTypes/about-section'
import { coolProjectsSectionType } from '@/sanity/schemaTypes/cool-projects-section'
import { writingPostType } from '@/sanity/schemaTypes/writing-post'

export const schema = {
    types: [aboutSectionType, coolProjectsSectionType, writingPostType],
} satisfies { types: SchemaTypeDefinition[] }
