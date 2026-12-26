import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { HOME_PAGE_URL } from '@/lib/constants'
import { HOME_LIST_PATH, PROJECTS_VIEW_COOKIE, parseProjectsView } from '@/lib/projects-view'
import { setCSP } from '@/lib/set-csp'

export async function proxy(request: NextRequest) {
    const requestHeaders = new Headers(request.headers)

    const { pathname } = request.nextUrl

    // Internal route, only meant to be served at `/`
    if (pathname === HOME_LIST_PATH) {
        return NextResponse.redirect(new URL(HOME_PAGE_URL, request.url))
    }

    const init = { request: { headers: requestHeaders } }
    const savedView = parseProjectsView(request.cookies.get(PROJECTS_VIEW_COOKIE)?.value)

    // Each view has its own static page, so the choice is right from the first paint
    const response =
        pathname === HOME_PAGE_URL && savedView === 'list'
            ? NextResponse.rewrite(new URL(HOME_LIST_PATH, request.url), init)
            : NextResponse.next(init)

    setCSP(response)

    return response
}

export const config = {
    matcher: [
        '/((?!_next|api/|assets|models|favicon|opengraph-image|twitter-image|robots[.]txt).*)',
    ],
}
