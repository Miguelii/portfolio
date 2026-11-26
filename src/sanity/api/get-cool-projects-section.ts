import 'server-only'

import { COOL_PROJECTS_SECTION_GROQ } from '@/sanity/queries/cool-projects-section.groq'
import type { CoolProjectsSection } from '@/sanity/generated/sanity.types'
import { Effect } from 'effect'
import { Logger } from '@/lib/logger'
import { SanityService } from '@/sanity/lib/sanity-service'

type CoolProject = NonNullable<CoolProjectsSection['projects']>[number]

type CoolProjectsSectionDTO = {
    projects: Array<{
        id: CoolProject['_key']
        name: CoolProject['name']
        description: CoolProject['description']
        url: CoolProject['url']
    }> | null
} | null

export const getCoolProjectsSection: Effect.Effect<CoolProjectsSectionDTO, never, SanityService> =
    Effect.gen(function* () {
        const { fetch } = yield* SanityService
        return yield* fetch<CoolProjectsSectionDTO>(COOL_PROJECTS_SECTION_GROQ).pipe(
            Effect.map((data) => data ?? null),
            Effect.catchAll((error) => {
                Logger({
                    level: 'error',
                    error,
                    context: `getCoolProjectsSection [${error._tag}]`,
                })
                return Effect.succeed(null)
            })
        )
    })
