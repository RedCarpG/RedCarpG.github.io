import React, { useEffect, useRef, useState } from 'react'
import { DesignImage } from '../data/works'

/**
 * Small moving previews for the works on the home page. Each one runs only while its
 * element is shown (the scroll animation hides the works that are not on stage), and
 * stands still for visitors who ask for reduced motion.
 */

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** True while the element is shown, false while an ancestor has hidden it. */
function useShown(ref: React.RefObject<HTMLElement>) {
    const [shown, setShown] = useState(false)
    useEffect(() => {
        const check = () => {
            const el = ref.current
            setShown(!!el && getComputedStyle(el).visibility !== 'hidden')
        }
        check()
        const timer = window.setInterval(check, 250)
        return () => window.clearInterval(timer)
    }, [ref])
    return shown
}

/** Agent Skills: the skill names typed out one after another, as in a terminal. */
export const TypedLines: React.FC<{ lines: string[] }> = ({ lines }) => {
    const root = useRef<HTMLUListElement>(null)
    const shown = useShown(root)
    const total = lines.reduce((sum, line) => sum + line.length, 0)
    const [typed, setTyped] = useState(total)

    useEffect(() => {
        if (!shown || reducedMotion()) { setTyped(total); return }
        setTyped(0)
        let count = 0
        const timer = window.setInterval(() => {
            count += 1
            // Type everything, rest for a while, then start again.
            setTyped(count > total + 70 ? (count = 0) : Math.min(count, total))
        }, 45)
        return () => window.clearInterval(timer)
    }, [shown, total])

    let left = typed
    return (
        <ul className='lines' ref={root}>
            {lines.map((line, index) => {
                const visible = Math.max(0, Math.min(line.length, left))
                const current = left >= 0 && left <= line.length && typed < total
                left -= line.length
                return (
                    <li key={line} className={visible > 0 || current ? '' : 'waiting'}>
                        {line.slice(0, visible)}{(current || (typed >= total && index === lines.length - 1)) && <span className='cursor' />}
                    </li>
                )
            })}
        </ul>
    )
}

/** ChroniQ: a sky that turns. Stars on a sphere, the band of the Milky Way, and the ecliptic in gold. */
export const StarSphere: React.FC = () => {
    const canvas = useRef<HTMLCanvasElement>(null)
    const shown = useShown(canvas)

    useEffect(() => {
        const el = canvas.current
        const ctx = el?.getContext('2d')
        if (!el || !ctx) return

        // The same sky every time: a small seeded generator instead of Math.random.
        let seed = 20261129
        const random = () => (seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296
        const onSphere = (lon: number, lat: number) => [Math.cos(lat) * Math.cos(lon), Math.sin(lat), Math.cos(lat) * Math.sin(lon)]
        const stars: { p: number[]; size: number; phase: number; warm: boolean }[] = []
        for (let i = 0; i < 760; i++) {
            stars.push({ p: onSphere(random() * Math.PI * 2, Math.asin(random() * 2 - 1)), size: 0.7 + Math.pow(random(), 5) * 3.2, phase: random() * 6.28, warm: random() < 0.15 })
        }
        // Milky Way: many faint stars near a great circle tilted against the equator.
        const tilt = (v: number[], a: number) => [v[0], v[1] * Math.cos(a) - v[2] * Math.sin(a), v[1] * Math.sin(a) + v[2] * Math.cos(a)]
        const milky = Array.from({ length: 2600 }, () => tilt(onSphere(random() * Math.PI * 2, (random() + random() + random() - 1.5) * 0.22), 1.05))
        const ecliptic = Array.from({ length: 120 }, (_, i) => tilt(onSphere((i / 120) * Math.PI * 2, 0), 0.41))
        // A few constellation figures: short chains of nearby bright stars.
        const bright = stars.filter((star) => star.size > 1.7)
        const figures: number[][][] = []
        for (let i = 0; i + 3 < bright.length && figures.length < 14; i += 3) {
            const chain = [bright[i]]
            const rest = bright.slice(i + 1)
            while (chain.length < 4 && rest.length) {
                const last = chain[chain.length - 1].p
                rest.sort((a, b) => dist(a.p, last) - dist(b.p, last))
                if (dist(rest[0].p, last) > 0.55) break
                chain.push(rest.shift()!)
            }
            if (chain.length > 2) figures.push(chain.map((star) => star.p))
        }

        let frame = 0
        const draw = (time: number) => {
            const ratio = Math.min(window.devicePixelRatio || 1, 2)
            const w = el.clientWidth, h = el.clientHeight
            if (el.width !== w * ratio || el.height !== h * ratio) { el.width = w * ratio; el.height = h * ratio }
            ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
            const sky = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.max(w, h) * 0.7)
            sky.addColorStop(0, '#16213f'); sky.addColorStop(1, '#05070f')
            ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h)

            const radius = Math.min(w, h) * 0.46
            const scale = Math.max(0.8, radius / 190)
            const angle = time * 0.00012
            const cos = Math.cos(angle), sin = Math.sin(angle)
            // Turn about the vertical axis, then lean the axis toward the viewer.
            const project = (v: number[]) => {
                const x = v[0] * cos + v[2] * sin, z = -v[0] * sin + v[2] * cos
                const y = v[1] * 0.94 - z * 0.34, depth = v[1] * 0.34 + z * 0.94
                return { x: w / 2 + x * radius, y: h / 2 - y * radius, depth }
            }

            ctx.save()
            ctx.beginPath(); ctx.arc(w / 2, h / 2, radius, 0, Math.PI * 2)
            ctx.fillStyle = 'rgba(40, 60, 120, 0.28)'; ctx.fill()
            ctx.strokeStyle = 'rgba(216, 191, 140, 0.55)'; ctx.lineWidth = 1; ctx.stroke()
            ctx.clip()

            ctx.fillStyle = 'rgba(205, 220, 255, 0.2)'
            milky.forEach((v) => { const p = project(v); if (p.depth > 0) ctx.fillRect(p.x, p.y, 2.2, 2.2) })

            ctx.strokeStyle = 'rgba(216, 191, 140, 0.5)'; ctx.setLineDash([3, 5]); ctx.beginPath()
            let pen = false
            ecliptic.concat([ecliptic[0]]).forEach((v) => {
                const p = project(v)
                if (p.depth <= 0) { pen = false; return }
                pen ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); pen = true
            })
            ctx.stroke(); ctx.setLineDash([])

            ctx.strokeStyle = 'rgba(170, 195, 255, 0.55)'
            figures.forEach((figure) => {
                const points = figure.map(project)
                if (points.some((p) => p.depth <= 0)) return
                ctx.beginPath(); points.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))); ctx.stroke()
            })

            stars.forEach((star) => {
                const p = project(star.p)
                if (p.depth <= 0) return
                const twinkle = 0.65 + 0.35 * Math.sin(time * 0.002 + star.phase)
                ctx.globalAlpha = Math.min(1, (0.5 + star.size * 0.3) * twinkle)
                ctx.fillStyle = star.warm ? '#ffe2b0' : '#ffffff'
                const r = star.size * (0.6 + p.depth * 0.5) * scale
                if (star.size > 2) { ctx.shadowColor = ctx.fillStyle as string; ctx.shadowBlur = r * 4 } else ctx.shadowBlur = 0
                ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill()
            })
            ctx.globalAlpha = 1; ctx.shadowBlur = 0
            ctx.restore()
        }

        if (!shown || reducedMotion()) { draw(40000); return }
        const loop = (time: number) => { draw(time); frame = requestAnimationFrame(loop) }
        frame = requestAnimationFrame(loop)
        return () => cancelAnimationFrame(frame)
    }, [shown])

    return <canvas ref={canvas} className='sphere' />
}

const dist = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])

/** Lost Viking: a clip of the game being played. */
export const GameClip: React.FC<{ src: string; poster?: string }> = ({ src, poster }) => {
    const video = useRef<HTMLVideoElement>(null)
    const shown = useShown(video)

    useEffect(() => {
        const el = video.current
        if (!el) return
        if (shown && !reducedMotion()) el.play().catch(() => undefined)
        else el.pause()
    }, [shown])

    return <video ref={video} src={src} poster={poster} muted loop playsInline preload='metadata' />
}

/** Graphic design: three posters fanned out, dealt through one at a time. */
export const PosterFan: React.FC<{ images: DesignImage[] }> = ({ images }) => {
    const root = useRef<HTMLDivElement>(null)
    const shown = useShown(root)
    const [first, setFirst] = useState(0)

    useEffect(() => {
        if (!shown || reducedMotion()) return
        const timer = window.setInterval(() => setFirst((value) => (value + 1) % images.length), 2200)
        return () => window.clearInterval(timer)
    }, [shown, images.length])

    return (
        <div className='fan' ref={root}>
            {images.map((image, index) => {
                // Slot 0, 1 and 2 are the left, middle and right of the fan; the rest wait behind it.
                const slot = (index - first + images.length) % images.length
                return <img key={image.src} className={`slot-${Math.min(slot, 3)}${slot === images.length - 1 ? ' leaving' : ''}`} src={image.src} alt="" />
            })}
        </div>
    )
}
