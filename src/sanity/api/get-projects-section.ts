import 'server-only'

import { PROJECTS_SECTION_GROQ } from '@/sanity/queries/projects-section.groq'
import type { CoolProjectsSection as ProjectsSection } from '@/sanity/generated/sanity.types'
import { Effect } from 'effect'
import { Logger } from '@/lib/logger'
import { SanityService } from '@/sanity/lib/sanity-service'

type Project = NonNullable<ProjectsSection['projects']>[number]

export type ProjectsSectionDTO = {
    projects: Array<{
        id: Project['_key']
        name: Project['name']
        description: Project['description']
        url: Project['url']
    }> | null
} | null

export const getProjectsSection: Effect.Effect<ProjectsSectionDTO, never, SanityService> =
    Effect.gen(function* () {
        const { fetch } = yield* SanityService
        return yield* fetch<ProjectsSectionDTO>(PROJECTS_SECTION_GROQ).pipe(
            Effect.map((data) => data ?? null),
            Effect.catchAll((error) => {
                Logger({
                    level: 'error',
                    error,
                    context: `getProjectsSection [${error._tag}]`,
                })
                return Effect.succeed(null)
            })
        )
    })
