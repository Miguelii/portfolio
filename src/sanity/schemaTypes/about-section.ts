import { defineArrayMember, defineField, defineType } from 'sanity'

export const aboutSectionType = defineType({
    name: 'aboutSection',
    title: 'About Section',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: 'paragraphs',
            title: 'Paragraphs',
            type: 'array',
            of: [
                defineArrayMember({
                    type: 'object',
                    name: 'paragraph',
                    title: 'Paragraph',
                    fields: [
                        defineField({
                            name: 'text',
                            title: 'Text',
                            type: 'array',
                            of: [{ type: 'block' }],
                            validation: (rule) => rule.required(),
                        }),
                    ],
                }),
            ],
            validation: (rule) => rule.min(1),
        }),
    ],
    preview: {
        select: {
            title: 'title',
        },
    },
})
