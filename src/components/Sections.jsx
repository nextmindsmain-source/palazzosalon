import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import SplitText from './SplitText'
import ScrollReveal from './ScrollReveal'
import BlurText from './BlurText'
import { links, menu, packages, quotes, hours, policies } from '@/data/content'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const Dust = lazy(() => import('./Dust'))

function Title({ text, className = '' }) {
  return (
    <SplitText
      tag="h2"
      text={text}
      splitType="words"
      textAlign="inherit"
      delay={70}
      duration={1}
      className={`display h2 ${className}`}
    />
  )
}

function Arch() {
  const ref = useRef(null)
  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          ref.current.querySelectorAll('path'),
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: { trigger: ref.current, start: 'top 92%', end: 'top 45%', scrub: true },
          },
        )
      })
    },
    { scope: ref },
  )
  return (
    <svg ref={ref} className="arch" viewBox="0 0 400 120" aria-hidden="true">
      <path pathLength="1" d="M0 119H150V60a50 50 0 0 1 100 0v59h150" />
      <path pathLength="1" d="M162 119V60a38 38 0 0 1 76 0v59" />
    </svg>
  )
}

export function Welcome() {
  return (
    <section className="wrap section text-center" aria-labelledby="welcome-h">
      <Arch />
      <p className="label mt-8">Salon &amp; spa, 91 East Main Street</p>
      <h2 id="welcome-h" className="display h2 mx-auto mt-4">
        An hour or two. Maybe the whole day.
      </h2>
      <ScrollReveal
        containerClassName="mx-auto max-w-[900px]"
        textClassName="!text-[clamp(1.25rem,2.4vw,2rem)] !font-normal !leading-[1.6] text-champagne"
        baseOpacity={0.18}
        baseRotation={0}
        wordAnimationEnd="center center"
      >
        You are invited to indulge in the ultimate salon and spa experience: all your wants and needs, in a soothing, luxuriant environment.
      </ScrollReveal>
      <p className="label rating">4.8 on Google · 572 reviews</p>
    </section>
  )
}

const hairArt = { src: '/media/still-hair.jpg', alt: 'Gold scissors, a comb and a lock of highlighted hair on teal velvet' }
const spaArt = { src: '/media/still-spa.jpg', alt: 'Basalt stones, a seaweed mask, towels and a white orchid' }
const menuArt = {
  hair: hairArt,
  colour: hairArt,
  barber: { src: '/media/tour-12.jpg', alt: 'A straight razor shave with hot lather at Palazzo' },
  facials: spaArt,
  massage: spaArt,
  nails: { src: '/media/still-nails.jpg', alt: 'Nail polish bottles and a copper manicure bowl with petals' },
  eyes: spaArt,
}

export function Menu() {
  const [active, setActive] = useState(menu[0].id)
  const tabs = useRef([])
  const current = menu.find((m) => m.id === active)
  const art = menuArt[active] ?? menuArt.hair

  const onKey = (e, i) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = (i + step + menu.length) % menu.length
    setActive(menu[next].id)
    tabs.current[next].focus()
  }

  useEffect(() => {
    ScrollTrigger.refresh()
  }, [active])

  return (
    <section id="menu" className="wrap section">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="label">The menu</p>
          <Title text="Choose your hour." className="mt-3 text-left" />
          <figure className="arch-frame mt-8 hidden lg:block">
            <img key={art.src} src={art.src} alt={art.alt} loading="lazy" />
          </figure>
        </div>
        <div>
          <div className="tabs" role="tablist" aria-label="Service categories">
            {menu.map((m, i) => (
              <button
                key={m.id}
                ref={(el) => (tabs.current[i] = el)}
                type="button"
                role="tab"
                id={`tab-${m.id}`}
                aria-selected={m.id === active}
                aria-controls="menu-panel"
                tabIndex={m.id === active ? 0 : -1}
                onClick={() => setActive(m.id)}
                onKeyDown={(e) => onKey(e, i)}
              >
                {m.label}
              </button>
            ))}
          </div>
          <div id="menu-panel" role="tabpanel" aria-labelledby={`tab-${active}`} key={active} className="panel">
            <p className="note">{current.note}</p>
            {current.groups.map((g) => (
              <div key={g.title} className="mt-10">
                <h3 className="label">{g.title}</h3>
                <ul className="mt-3">
                  {g.items.map(([name, price]) => (
                    <li key={name} className="price-row">
                      <span>{name}</span>
                      <span className="leader" aria-hidden="true" />
                      <span className="price">{price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <a className="btn mt-10" href={links.book} target="_blank" rel="noreferrer">
              Book your visit
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Packages() {
  const ref = useRef(null)
  const track = useRef(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(min-width: 1025px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)', () => {
        ref.current.classList.add('pinned')
        const distance = () => Math.max(0, track.current.scrollWidth - track.current.parentElement.clientWidth)
        gsap.to(track.current, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        })
        return () => ref.current?.classList.remove('pinned')
      })
    },
    { scope: ref },
  )

  return (
    <section id="packages" ref={ref} className="packages">
      <div className="wrap w-full">
        <p className="label">Luxury packages</p>
        <Title text="Book the whole scene." className="mt-3 text-left" />
        <div className="reel">
          <ol ref={track} className="reel-track">
            {packages.map((p, i) => (
              <li key={p.name} className="ticket">
                <p className="label">Scene {String(i + 1).padStart(2, '0')} · {p.time}</p>
                <h3 className="display mt-5 text-3xl">{p.name}</h3>
                <ul className="mt-5 space-y-2 text-champagne">
                  {p.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="mt-auto flex items-baseline justify-between pt-8">
                  <span className="display text-4xl">{p.price}</span>
                  <a className="text-link" href={links.book} target="_blank" rel="noreferrer" aria-label={`Book ${p.name}`}>
                    Book
                  </a>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

const LINES = ['The phone can wait.', 'The list can wait.', 'This part is yours.']

export function HoldStone() {
  const ref = useRef(null)
  const state = useRef({ p: 0, holding: false, raf: null, done: false, last: 0 })
  const [done, setDone] = useState(false)

  const run = () => {
    const s = state.current
    if (s.raf !== null) return
    const step = (now) => {
      const dt = Math.min(50, now - (s.last || now))
      s.last = now
      s.p = Math.min(1, Math.max(0, s.p + (s.holding ? dt / 2200 : -dt / 900)))
      ref.current?.style.setProperty('--hold', s.p.toFixed(3))
      if (s.p === 1) {
        s.done = true
        setDone(true)
      }
      if (s.done || (s.p === 0 && !s.holding)) {
        s.raf = null
        s.last = 0
        return
      }
      s.raf = requestAnimationFrame(step)
    }
    s.raf = requestAnimationFrame(step)
  }

  const press = () => {
    const s = state.current
    if (s.done) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      s.done = true
      ref.current.style.setProperty('--hold', '1')
      setDone(true)
      return
    }
    s.holding = true
    run()
  }
  const release = () => {
    state.current.holding = false
    run()
  }

  useEffect(() => () => state.current.raf !== null && cancelAnimationFrame(state.current.raf), [])

  return (
    <section ref={ref} className={`hold section ${done ? 'is-done' : ''}`} aria-labelledby="hold-h">
      <div className="hold-light" aria-hidden="true" />
      <Suspense fallback={null}>
        <Dust />
      </Suspense>
      <div className="wrap relative text-center">
        <h2 id="hold-h" className="display h2 mx-auto">
          Hold to let the day go.
        </h2>
        <button
          type="button"
          className="stone"
          onPointerDown={press}
          onPointerUp={release}
          onPointerLeave={release}
          onPointerCancel={release}
          onKeyDown={(e) => (e.key === ' ' || e.key === 'Enter') && !e.repeat && press()}
          onKeyUp={(e) => (e.key === ' ' || e.key === 'Enter') && release()}
          onContextMenu={(e) => e.preventDefault()}
        >
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="56" pathLength="1" />
          </svg>
          <span>{done ? 'Breathe' : 'Press and hold'}</span>
        </button>
        <ul className="hold-lines" aria-live="polite">
          {LINES.map((line, i) => (
            <li key={line} style={{ transitionDelay: `${i * 450}ms` }} aria-hidden={!done}>
              {line}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const photos = [
  ['03', 'The salon floor with stylists at work', 'wide'],
  ['14', 'A guest being welcomed at the Palazzo front desk', ''],
  ['07', 'A massage in the lamp-lit treatment room', ''],
  ['04', 'A stylist laughing while working on a client’s hair', ''],
  ['01', 'Retail shelves, teal chairs and the Palazzo sign', 'wide'],
  ['06', 'Hot stone therapy', ''],
  ['11', 'A manicure at the nail table', ''],
  ['13', 'A facial room with teal linens', ''],
  ['05', 'A therapist beside a massage table', 'wide'],
]

export function Salon() {
  const ref = useRef(null)
  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('.shot').forEach((shot) => {
          gsap.fromTo(
            shot.querySelector('img'),
            { yPercent: -6, scale: 1.14 },
            { yPercent: 6, scale: 1.14, ease: 'none', scrollTrigger: { trigger: shot, scrub: true } },
          )
        })
      })
    },
    { scope: ref },
  )
  return (
    <section id="salon" ref={ref} className="wrap section">
      <p className="label">The real place</p>
      <Title text="Look around before you arrive." className="mt-3 text-left" />
      <div className="gallery">
        {photos.map(([id, alt, size]) => (
          <figure key={id} className={`shot ${size}`}>
            <img src={`/media/tour-${id}.jpg`} alt={alt} loading="lazy" />
          </figure>
        ))}
      </div>
      <p className="label mt-4">Photos by Steelmarkpix</p>
    </section>
  )
}

export function Weddings() {
  return (
    <section id="weddings" className="wedding">
      <div className="wrap section grid items-center gap-12 lg:grid-cols-2">
        <figure className="arch-frame mx-auto w-full max-w-[520px]">
          <img src="/media/tour-10.jpg" alt="A makeup artist working with a smiling guest" loading="lazy" />
        </figure>
        <div>
          <p className="label">Weddings and bridal parties</p>
          <Title text="Your big day, in good hands." className="mt-3 text-left" />
          <ol className="steps">
            <li>
              <h3>Book early</h3>
              <p>Hold the date and time for your whole party as soon as you can.</p>
            </li>
            <li>
              <h3>Count your services</h3>
              <p>Tell us how many up styles, washes, styles and makeup applications, plus any spa visits that week.</p>
            </li>
            <li>
              <h3>Meet first</h3>
              <p>We recommend a consultation with your stylist and makeup artist 1 to 2 weeks before the day.</p>
            </li>
          </ol>
          <a className="btn mt-8" href={links.phone}>
            Call (905) 735-4025
          </a>
        </div>
      </div>
    </section>
  )
}

export function Words() {
  const row = [...quotes, ...quotes]
  return (
    <section className="section overflow-hidden" aria-labelledby="words-h">
      <div className="wrap">
        <p className="label">From our guests</p>
        <h2 id="words-h" className="display h2 mt-3">
          Kind words.
        </h2>
      </div>
      <div className="marquee">
        <ul>
          {row.map(([text, name], i) => (
            <li key={i} aria-hidden={i >= quotes.length}>
              <blockquote>
                <p>“{text}”</p>
                <footer className="label">{name}</footer>
              </blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Visit() {
  return (
    <section id="visit" className="wrap section">
      <p className="label">Before you visit</p>
      <Title text="Find us on East Main." className="mt-3 text-left" />
      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <address className="display text-3xl leading-snug not-italic">
            91 East Main St, Unit 1
            <br />
            Welland, Ontario L3B 3W5
          </address>
          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            <a className="text-link" href={links.map} target="_blank" rel="noreferrer">
              Directions
            </a>
            <a className="text-link" href={links.phone}>
              (905) 735-4025
            </a>
            <a className="text-link" href={links.email}>
              info@palazzosalon.com
            </a>
          </p>
          <table className="hours">
            <caption className="label">Open hours</caption>
            <tbody>
              {hours.map(([day, time]) => (
                <tr key={day}>
                  <th scope="row">{day}</th>
                  <td>{time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="faq">
          {policies.map(([q, a]) => (
            <details key={q} onToggle={() => ScrollTrigger.refresh()}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Closing() {
  return (
    <section className="closing" aria-label="Book your visit">
      <img src="/media/hero-ending.jpg" alt="" loading="lazy" onError={(e) => (e.currentTarget.src = '/media/hero-poster.jpg')} />
      <div className="wrap relative flex flex-col items-center py-40 text-center">
        <BlurText text="Your chair is waiting." className="display h2 justify-center" delay={110} />
        <a className="btn mt-10" href={links.book} target="_blank" rel="noreferrer">
          Book your visit
        </a>
        <p className="mt-6 flex gap-6">
          <a className="text-link" href={links.gifts} target="_blank" rel="noreferrer">
            Gift cards
          </a>
          <a className="text-link" href={links.shop} target="_blank" rel="noreferrer">
            Shop products
          </a>
        </p>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap grid gap-8 py-14 md:grid-cols-3">
        <img src="/media/logo.png" alt="Palazzo Salon & Spa" className="logo h-14 w-auto" />
        <p>
          91 East Main St, Unit 1, Welland, Ontario
          <br />
          <a href={links.phone}>(905) 735-4025</a>
        </p>
        <p className="flex gap-6 md:justify-end">
          <a className="text-link" href={links.instagram} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a className="text-link" href={links.facebook} target="_blank" rel="noreferrer">
            Facebook
          </a>
        </p>
        <p className="label md:col-span-3">
          © {new Date().getFullYear()} Palazzo Salon &amp; Spa. The opening film and still-life images were made with AI. Photos of our salon and team are real.
        </p>
      </div>
    </footer>
  )
}
