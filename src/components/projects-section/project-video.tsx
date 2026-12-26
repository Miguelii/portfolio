'use client'

import { useEffect, useRef } from 'react'

type Props = Readonly<{ src: string }>

/** Decorative, muted loop that only plays while on screen and never with reduced motion */
export function ProjectVideo({ src }: Props) {
    const videoRef = useRef<HTMLVideoElement>(null)

    useEffect(() => {
        const video = videoRef.current
        if (!video) return

        // React doesn't render `muted` on the server, and browsers block autoplay without it
        video.muted = true

        const observer = new IntersectionObserver(([entry]) => {
            if (!entry?.isIntersecting) {
                video.pause()
                return
            }
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

            // Rejects when paused before it starts or in low power mode: the first frame stays
            video.play().catch(() => {})
        })
        observer.observe(video)

        return () => observer.disconnect()
    }, [])

    return (
        <video
            ref={videoRef}
            // The time makes iOS show the first frame before playing
            src={`${src}#t=0.001`}
            className="size-full object-cover object-top"
            preload="metadata"
            muted
            loop
            playsInline
            aria-hidden
            tabIndex={-1}
        />
    )
}
