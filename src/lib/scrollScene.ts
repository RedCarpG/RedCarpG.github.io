import { RefObject, useEffect, useState } from 'react'

/**
 * Drives a paused GSAP timeline from the page's scroll position.
 *
 * The timeline follows the scroll with a short easing instead of jumping to it, so a
 * mouse wheel, which scrolls in steps of about 100px, still gives a continuous motion.
 * Each frame only calls timeline.progress(); nothing re-renders in React.
 */

/** How quickly the animation catches up with the scroll, in ms. Smaller is snappier. */
const EASE_MS = 120

type GsapTimeline = { pause(): void; progress(value: number): void }
type TimelineRef = RefObject<{ getGSAP(): GsapTimeline } | null>

/**
 * @param timeline   ref to a react-gsap <Timeline>
 * @param track      the element whose height is scrolled through; its top must sit at the top of the page
 * @param share      the part of the track's height that the timeline runs over (the rest holds the last frame)
 * @param stages     elements that are shown one at a time; the store below reports which one is on screen
 */
export function useScrollScene(timeline: TimelineRef, track: RefObject<HTMLElement>, share: number, stages: () => HTMLElement[]) {
    useEffect(() => {
        const tl = timeline.current?.getGSAP()
        const trackEl = track.current
        if (!tl || !trackEl) return
        tl.pause()

        const shown = stages()
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        // The track is sized in CSS vh, which on phones does not change as the address bar
        // slides in and out, unlike window.innerHeight. Measuring it keeps the progress steady.
        const goal = () => Math.min(1, Math.max(0, window.scrollY / (trackEl.offsetHeight * share)))

        let current = goal()
        let frame = 0
        let last = 0

        const apply = () => {
            tl.progress(current)
            // GSAP's autoAlpha writes visibility inline, so reading it forces no style recalculation.
            setStage(shown.findIndex((el) => el.style.visibility !== '' && el.style.visibility !== 'hidden') + 1)
        }

        const tick = (time: number) => {
            const target = goal()
            const dt = last ? Math.min(time - last, 100) : 16
            last = time
            current += (target - current) * (1 - Math.exp(-dt / EASE_MS))
            if (Math.abs(target - current) < 0.00002) current = target
            apply()
            if (current === target) { frame = 0; last = 0 }
            else frame = requestAnimationFrame(tick)
        }

        const onScroll = () => {
            if (reduce) { current = goal(); apply(); return }
            if (!frame) frame = requestAnimationFrame(tick)
        }

        apply()
        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', onScroll)
        return () => {
            window.removeEventListener('scroll', onScroll)
            window.removeEventListener('resize', onScroll)
            cancelAnimationFrame(frame)
            setStage(0)
        }
    }, [timeline, track, share, stages])
}

/* Which staged element is on screen: 0 for none, 1 for the first, and so on. */
let stage = 0
const listeners = new Set<(stage: number) => void>()

function setStage(next: number) {
    if (next === stage) return
    stage = next
    listeners.forEach((listener) => listener(stage))
}

/** True while the given stage (1-based) is the one on screen. */
export function useStage(index: number) {
    const [active, setActive] = useState(stage === index)
    useEffect(() => {
        const listener = (next: number) => setActive(next === index)
        listeners.add(listener)
        listener(stage)
        return () => { listeners.delete(listener) }
    }, [index])
    return active
}
