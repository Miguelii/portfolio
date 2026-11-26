import { PersonSchema, WebSiteSchema } from '@/components/structured-data'

export function HeadMetadata() {
    return (
        <>
            {/* eslint-disable-next-line @next/next/no-head-element */}
            <head>
                <PersonSchema />
                <WebSiteSchema />
                <link rel="icon" href="/favicon.ico" type="image/x-icon" sizes="32x32" />
            </head>
        </>
    )
}
