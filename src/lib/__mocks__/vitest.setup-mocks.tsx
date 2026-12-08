import { vi } from 'vitest'

vi.mock('next/link', () => ({
    default: ({ children, href }: React.PropsWithChildren<{ href: string }>) => (
        <a href={href}>{children}</a>
    ),
}))

vi.mock('next/navigation', () => ({
    usePathname: () => '/',
}))

// The App Router runs on React canary, which exports ViewTransition; tests run on stable React,
// which doesn't, so it renders its children as a browser without View Transitions would
vi.mock('react', async (importOriginal) => ({
    ...(await importOriginal<typeof import('react')>()),
    ViewTransition: ({ children }: React.PropsWithChildren) => children,
}))
