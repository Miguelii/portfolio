import { defineArrayMember, defineField, defineType } from 'sanity'

export const coolProjectsSectionType = defineType({
    name: 'coolProjectsSection',
    title: 'Cool Projects Section',
    type: 'document',
    fields: [
        defineField({
            name: 'projects',
            title: 'Projects',
            type: 'array',
            of: [
                defineArrayMember({
                    type: 'object',
                    name: 'project',
                    title: 'Project',
                    fields: [
                        defineField({
                            name: 'name',
                            title: 'Name',
                            type: 'string',
                            description: 'Shown as the link text',
                            validation: (rule) => rule.required(),
                        }),
                        defineField({
                            name: 'description',
                            title: 'Description',
                            type: 'string',
                            description: 'One short line, shown after the name',
                            validation: (rule) => rule.required().max(120),
                        }),
                        defineField({
                            name: 'url',
                            title: 'URL',
                            type: 'url',
                            validation: (rule) =>
                                rule.required().uri({ scheme: ['http', 'https'] }),
                        }),
                    ],
                    preview: {
                        select: {
                            title: 'name',
                            subtitle: 'description',
                        },
                    },
                }),
            ],
            validation: (rule) => rule.min(1),
        }),
    ],
    preview: {
        prepare: () => ({ title: 'Cool Projects' }),
    },
})
