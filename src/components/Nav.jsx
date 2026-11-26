import { useEffect, useState } from 'react'
import { links } from '@/data/content'

const items = [
  ['#menu', 'Menu'],
  ['#packages', 'Packages'],
  ['#salon', 'The salon'],
  ['#weddings', 'Weddings'],
  ['#visit', 'Visit'],
]

export default function Nav() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <nav className={`nav ${solid || open ? 'nav-solid' : ''}`} aria-label="Main">
      <div className="wrap flex items-center justify-between gap-4 py-3">
        <a href="#top" className="shrink-0" onClick={() => setOpen(false)}>
          <img src="/media/logo.png" alt="Palazzo Salon & Spa" className="logo h-10 w-auto md:h-12" />
        </a>
        <ul className="hidden items-center gap-8 lg:flex">
          {items.map(([href, label]) => (
            <li key={href}>
              <a className="nav-link" href={href}>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <a className="btn btn-small" href={links.book} target="_blank" rel="noreferrer">
            Book online
          </a>
          <button
            type="button"
            className="menu-toggle lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
      {open && (
        <ul id="mobile-menu" className="wrap pb-5 lg:hidden">
          {items.map(([href, label]) => (
            <li key={href}>
              <a className="nav-link block py-3" href={href} onClick={() => setOpen(false)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}
