import { HomePage } from '@/components/home-page'

// SanityService controls the revalidate time
export const dynamic = 'force-static'

export default function Page() {
    return <HomePage projectsView="grid" />
}
