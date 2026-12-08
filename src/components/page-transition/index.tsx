import { ViewTransition, type ReactNode } from 'react'

type Props = Readonly<{
    children: ReactNode
}>

/**
 * Blurs content out when a navigation removes it and blurs the new content in (`.page-blur` in
 * `globals.css`). Old and new content animate as separate snapshots, each where it was on screen,
 * so leaving a page scrolled to the bottom doesn't slide it back to the top.
 *
 * React only runs enter/exit for a ViewTransition with no DOM element above it inside the part of
 * the tree being swapped, so it wraps the outermost element a page or layout renders.
 */
export function PageTransition({ children }: Props) {
    return (
        <ViewTransition enter="page-blur" exit="page-blur" default="none">
            {children}
        </ViewTransition>
    )
}
