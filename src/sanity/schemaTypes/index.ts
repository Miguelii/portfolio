import { type SchemaTypeDefinition } from 'sanity'
import { aboutSectionType } from '@/sanity/schemaTypes/about-section'
import { writingPostType } from '@/sanity/schemaTypes/writing-post'

export const schema = {
    types: [aboutSectionType, writingPostType],
} satisfies { types: SchemaTypeDefinition[] }
