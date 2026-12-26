import { defineArrayMember, defineField, defineType } from 'sanity'

export const projectsSectionType = defineType({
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
                        defineField({
                            name: 'icon',
                            title: 'Icon',
                            type: 'image',
                            description:
                                "The site's favicon or logo. Without it, the project's initial is shown",
                            options: { accept: 'image/svg+xml,image/png,image/webp,image/jpeg' },
                        }),
                        defineField({
                            name: 'video',
                            title: 'Video',
                            type: 'file',
                            description:
                                'Short screen recording of the site (MP4 or WebM), shown in the grid view. Plays muted and in a loop, so keep it small',
                            options: { accept: 'video/mp4,video/webm' },
                        }),
                        defineField({
                            name: 'color',
                            title: 'Color',
                            type: 'string',
                            description: 'Hex color, e.g. #1346e7. Tints the card in the grid view',
                            validation: (rule) =>
                                rule.regex(/^#[0-9a-f]{6}$/i, { name: 'hex color' }),
                        }),
                    ],
                    preview: {
                        select: {
                            title: 'name',
                            subtitle: 'description',
                            media: 'icon',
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
