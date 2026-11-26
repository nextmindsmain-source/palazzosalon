import { useEffect, useRef } from 'react'
import { links } from '@/data/content'

// These five strings must stay identical to the media query block in index.css.
const GATES = [
  '(max-width: 720px)',
  '(orientation: portrait) and (max-width: 1024px)',
  '(orientation: portrait) and (pointer: coarse)',
  '(orientation: landscape) and (pointer: coarse) and (max-height: 560px)',
  '(prefers-reduced-motion: reduce)',
]

const VIDEO_URL = '/media/hero-scrub.mp4'
const VIDEO_BYTES = 9851663 // real size, used when Content-Length is missing
const POSTER_URL = '/media/hero-poster.jpg'

const BANDS = [
  [0, 0.12],
  [0.17, 0.31],
  [0.38, 0.56],
  [0.62, 0.76],
  [0.86, 1.001],
]

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
const smooth = (p, a, b) => {
  const t = clamp((p - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}

function Words({ text, start = 0 }) {
  return text.split(' ').map((word, i) => (
    <span key={i}>
      <span className="w" style={{ '--th': start + i * 0.09 }}>
        {word}
      </span>{' '}
    </span>
  ))
}

export default function Hero() {
  const heroRef = useRef(null)
  const videoRef = useRef(null)
  const stageRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    const stage = stageRef.current
    const video = videoRef.current
    const ring = ringRef.current
    const bands = [...stage.querySelectorAll('.band')].map((el) => ({ el, op: -1, k: -1 }))
    const abort = new AbortController()

    let target = 0
    let shown = 0
    let raf = null
    let loadRaf = null
    let loadK = 0
    let lastTick = 0
    let onScreen = true
    let scrubOn = false
    let started = false
    let seekBusy = false
    let pending = null
    let objectUrl = null

    const progress = () => {
      const range = hero.offsetHeight - window.innerHeight
      return range > 0 ? clamp(-hero.getBoundingClientRect().top / range, 0, 1) : 0
    }

    const requestSeek = (t) => {
      if (!video.duration || !stage.classList.contains('video-ready')) return
      if (seekBusy) {
        pending = t
        return
      }
      if (Math.abs(video.currentTime - t) < 0.01) return
      seekBusy = true
      video.currentTime = t
    }
    const onSeeked = () => {
      seekBusy = false
      if (pending !== null) {
        const t = pending
        pending = null
        requestSeek(t)
      }
    }
    const fail = () => {
      seekBusy = false
      pending = null
      stage.classList.remove('video-ready')
      stage.classList.add('video-failed')
    }

    let moved = false
    const updateBands = (p) => {
      if (p > 0.03 !== moved) {
        moved = p > 0.03
        stage.classList.toggle('moved', moved)
      }
      bands.forEach((band, i) => {
        const [a, b] = BANDS[i]
        const f = Math.min(0.02, (b - a) / 3)
        const fadeIn = i === 0 ? 1 : smooth(p, a, a + f)
        const fadeOut = i === bands.length - 1 ? 1 : 1 - smooth(p, b - f, b)
        const op = Math.round(fadeIn * fadeOut * 100) / 100
        let k = clamp((p - a) / Math.min(0.025, (b - a) * 0.35), 0, 1)
        if (i === 0) k = Math.max(k, loadK)
        if (op !== band.op) {
          band.op = op
          band.el.style.opacity = op
          band.el.style.visibility = op === 0 ? 'hidden' : 'visible'
        }
        if (Math.abs(k - band.k) > 0.008 || ((k === 0 || k === 1) && k !== band.k)) {
          band.k = k
          band.el.style.setProperty('--k', k.toFixed(3))
        }
      })
    }

    const tick = (now) => {
      const dt = Math.min(100, now - (lastTick || now))
      lastTick = now
      shown += (target - shown) * (1 - Math.pow(1 - 0.16, dt / 16.667))
      if (Math.abs(target - shown) < 0.0005) {
        shown = target
        raf = null
        lastTick = 0
      } else {
        raf = requestAnimationFrame(tick)
      }
      requestSeek(shown * Math.max(0, video.duration - 0.05))
      updateBands(shown)
    }
    const onScroll = () => {
      target = progress()
      if (raf === null && onScreen) raf = requestAnimationFrame(tick)
    }

    async function loadVideo() {
      let watchdog = setTimeout(() => abort.abort(), 20000)
      const res = await fetch(VIDEO_URL, { priority: 'low', signal: abort.signal })
      if (!res.ok || !res.headers.get('Content-Type')?.startsWith('video')) throw new Error('no video')
      const total = Number(res.headers.get('Content-Length')) || VIDEO_BYTES
      const reader = res.body.getReader()
      const chunks = []
      let got = 0
      for (;;) {
        const { done, value } = await reader.read()
        if (done) break
        clearTimeout(watchdog)
        watchdog = setTimeout(() => abort.abort(), 20000)
        chunks.push(value)
        got += value.length
        ring.style.strokeDashoffset = Math.round(126 * (1 - Math.min(1, got / total)))
      }
      clearTimeout(watchdog)
      objectUrl = URL.createObjectURL(new Blob(chunks, { type: 'video/mp4' }))
      video.addEventListener(
        'canplay',
        () => {
          stage.classList.add('video-ready')
          requestSeek(progress() * video.duration)
        },
        { once: true },
      )
      video.src = objectUrl
      video.load()
    }

    const init = () => {
      if (started) return
      started = true
      const img = new Image()
      let kicked = false
      const kick = () => {
        if (kicked || abort.signal.aborted) return
        kicked = true
        loadVideo().catch(() => !abort.signal.aborted && fail())
      }
      img.onload = kick
      img.onerror = kick
      img.src = POSTER_URL

      const t0 = performance.now()
      const ramp = (now) => {
        loadK = clamp((now - t0 - 200) / 1400, 0, 1)
        updateBands(shown)
        loadRaf = loadK < 1 ? requestAnimationFrame(ramp) : null
      }
      loadRaf = requestAnimationFrame(ramp)
    }

    const enable = () => {
      if (scrubOn) return
      scrubOn = true
      init()
      window.addEventListener('scroll', onScroll, { passive: true })
      bands.forEach((b) => {
        b.op = -1
        b.k = -1
      })
      shown = target = progress()
      updateBands(shown)
      onScroll()
    }
    const disable = () => {
      if (!scrubOn) return
      scrubOn = false
      window.removeEventListener('scroll', onScroll)
      if (raf !== null) cancelAnimationFrame(raf)
      raf = null
    }

    const queries = GATES.map((q) => window.matchMedia(q))
    const apply = () => (queries.some((q) => q.matches) ? disable() : enable())
    queries.forEach((q) => q.addEventListener('change', apply))
    video.addEventListener('seeked', onSeeked)
    video.addEventListener('error', fail)
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      if (onScreen && scrubOn) onScroll()
    })
    io.observe(hero)
    apply()

    return () => {
      disable()
      abort.abort()
      if (loadRaf !== null) cancelAnimationFrame(loadRaf)
      queries.forEach((q) => q.removeEventListener('change', apply))
      video.removeEventListener('seeked', onSeeked)
      video.removeEventListener('error', fail)
      video.removeAttribute('src')
      if (objectUrl) URL.revokeObjectURL(objectUrl)
      io.disconnect()
    }
  }, [])

  return (
    <header ref={heroRef} className="hero" id="top">
      <div ref={stageRef} className="stage">
        <div className="poster" aria-hidden="true" />
        <video ref={videoRef} preload="none" muted playsInline aria-hidden="true" tabIndex={-1} />
        <div className="scrim" aria-hidden="true" />

        <div className="band band-1">
          <div className="band-inner">
            <p className="label">Welland, Ontario</p>
            <h1 className="display">
              <Words text="Palazzo means palace." />
            </h1>
            <p className="sub">Salon and spa on East Main Street, Welland.</p>
          </div>
        </div>

        <div className="band band-2" aria-hidden="false">
          <div className="band-inner">
            <p className="display parting">
              <span className="part-l">Come in.</span> <span className="part-r">Slow down.</span>
            </p>
          </div>
        </div>

        <div className="band band-3">
          <div className="band-inner">
            <p className="display approach">Cut. Colour. Hot towel shave.</p>
          </div>
        </div>

        <div className="band band-4">
          <div className="band-inner">
            <p className="display focus">
              <span className="soft" aria-hidden="true">Past the curtain, the noise stops.</span>
              <span className="sharp">Past the curtain, the noise stops.</span>
            </p>
          </div>
        </div>

        <div className="band band-5">
          <div className="band-inner">
            <p className="display">
              <Words text="Treat yourself to Palazzo pampering." />
            </p>
            <a className="btn staged" href={links.book} target="_blank" rel="noreferrer">
              Book your visit
            </a>
          </div>
        </div>

        <div className="static-copy">
          <p className="label">Welland, Ontario</p>
          <h1 className="display">Palazzo means palace.</h1>
          <p className="sub">Hair, barbering and spa on East Main Street, Welland.</p>
          <a className="btn" href={links.book} target="_blank" rel="noreferrer">
            Book your visit
          </a>
        </div>

        <div className="cue" aria-hidden="true">
          <svg viewBox="0 0 48 48" width="44" height="44">
            <circle cx="24" cy="24" r="20" className="cue-track" />
            <circle ref={ringRef} cx="24" cy="24" r="20" className="cue-ring" />
            <path d="M18 22l6 6 6-6" className="cue-chevron" />
          </svg>
          <span className="label">Scroll to step inside</span>
        </div>
      </div>
    </header>
  )
}
