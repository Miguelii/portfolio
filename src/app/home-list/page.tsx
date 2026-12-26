import { HomePage } from '@/components/home-page'

// SanityService controls the revalidate time
export const dynamic = 'force-static'

/** Internal route: the proxy serves it at `/` to visitors who chose the list view */
export default function Page() {
    return <HomePage projectsView="list" />
}
