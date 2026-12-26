export type ProjectsView = 'list' | 'grid'

export const PROJECTS_VIEW_COOKIE = 'projects-view'

/** Static copy of the homepage in list view; the proxy serves it at `/` (see proxy.ts) */
export const HOME_LIST_PATH = '/home-list'

const ONE_YEAR_SECONDS = 31536000

/** Anything other than "list" (no cookie, invalid value) means the default grid */
export const parseProjectsView = (value: string | undefined): ProjectsView =>
    value === 'list' ? 'list' : 'grid'

export const readProjectsViewCookie = (): ProjectsView =>
    parseProjectsView(
        document.cookie
            .split('; ')
            .find((cookie) => cookie.startsWith(`${PROJECTS_VIEW_COOKIE}=`))
            ?.split('=')[1]
    )

export const writeProjectsViewCookie = (view: ProjectsView) => {
    document.cookie = `${PROJECTS_VIEW_COOKIE}=${view}; path=/; max-age=${ONE_YEAR_SECONDS}; samesite=lax`
}
