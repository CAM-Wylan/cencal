'use client'

import { useEffect, useRef, useState } from 'react'

const WIDE = [1, 2, 3, 4, 5]

/**
 * A road, cut open and built layer by layer. Plays once on load (under 5 seconds), then holds on the finished road.
 * Visitors can pick any layer. With reduced motion, or without JavaScript, the finished road shows straight away.
 */
export function RoadHero({ heading, body, stages }: { heading: string; body: string; stages: { label: string; text: string }[] }) {
  const last = WIDE.length - 1
  const [stage, setStage] = useState(last)
  const [playing, setPlaying] = useState(false)
  const [picked, setPicked] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let live = true
    const imgs = Array.from(box.current?.querySelectorAll('img') || [])
    imgs.forEach((i) => (i.loading = 'eager'))
    Promise.all(imgs.map((i) => i.decode().catch(() => {}))).then(() => {
      if (!live || timers.current.length) return
      setPlaying(true)
      setStage(0)
      timers.current = WIDE.slice(1).map((_, i) => setTimeout(() => setStage(i + 1), 500 + i * 950))
    })
    return () => {
      live = false
      timers.current.forEach(clearTimeout)
      timers.current = []
    }
  }, [])

  const pick = (i: number) => {
    timers.current.forEach(clearTimeout)
    timers.current = [setTimeout(() => {}, 0)]
    setPlaying(true)
    setPicked(true)
    setStage(i)
  }

  return (
    <section className="hero" data-playing={playing || undefined}>
      <div className="hero__road" ref={box} aria-hidden="true">
        {WIDE.map((n, i) => (
          <picture key={n} data-on={i <= stage || undefined}>
            <source media="(max-aspect-ratio: 4/5)" srcSet={`/art/tall${n}.avif`} width={820} height={1640} />
            <img src={`/art/road${n}.avif`} alt="" width={1920} height={1080} loading={i === last ? 'eager' : 'lazy'} fetchPriority={i === last ? 'high' : 'low'} />
          </picture>
        ))}
      </div>
      <div className="hero__text">
        <h1>{heading}</h1>
        <p>{body}</p>
      </div>
      <div className="layers">
        <div className="layers__pick" role="group" aria-label="Show a layer of the road">
          {stages.map((s, i) => (
            <button key={s.label} type="button" aria-pressed={i === stage} data-laid={i <= stage || undefined} onClick={() => pick(i)}>
              {s.label}
            </button>
          ))}
        </div>
        <p aria-live={picked ? 'polite' : 'off'}>{stages[stage]?.text}</p>
      </div>
    </section>
  )
}
