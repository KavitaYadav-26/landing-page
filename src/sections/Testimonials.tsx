import { useEffect, useRef, useState } from 'react'
import {
  Asterisk,
  ChevronLeft,
  ChevronRight,
  Quote,
  Star,
  MapPin,
} from 'lucide-react'

import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'

type Review = {
  name: string
  role: string
  city: string
  rating?: number
  /** Logo file in public/images/reviews/ (naam aur extension bilkul same hona chahiye). */
  photo?: string
  /** Optional manual override: true = logo ke peeche dark chip. Aam taur par zaroorat nahi, apne aap detect hota hai. */
  onDark?: boolean
  /** Optional manual override: logo ke peeche ka colour, jaise '#e30613'. */
  logoBg?: string
  text: string
}

/*
  IMPORTANT:
  Review text and ratings are sample copy.
  Publish as customer testimonials only after receiving
  actual customer feedback and permission.
*/

const reviews: Review[] = [
  {
    name: 'Exide Industries Limited',
    role: 'Batteries & Energy Storage',
    city: 'Kolkata, West Bengal',
    rating: 5,
    photo: '/images/reviews/exide.jpg',
    text: 'Reliable transportation and timely deliveries are essential to our operations. We appreciate the professional approach, consistent coordination and attention given to ensuring smooth movement of goods.',
  },
  {
    name: 'Century Plyboards (India) Limited',
    role: 'Plywood & Interior Solutions',
    city: 'Kolkata, West Bengal',
    rating: 5,
    photo: '/images/reviews/century.png',
    text: 'Efficient coordination and dependable transportation play an important role in our business operations. We value the organized approach and commitment to maintaining service quality.',
  },
  {
    name: 'Microtek International Private Limited',
    role: 'Power Backup & Electrical Solutions',
    city: 'New Delhi, Delhi',
    rating: 5,
    photo: '/images/reviews/microtek.svg',
    text: 'Clear communication and efficient shipment handling are important to a smooth logistics experience. We appreciate the professional support and attention to our transportation requirements.',
  },
  {
    name: 'Pidilite Industries Limited',
    role: 'Adhesives & Construction Chemicals',
    city: 'Mumbai, Maharashtra',
    rating: 5,
    photo: '/images/reviews/pidilite.png',
    text: 'A dependable transportation partner makes business operations more efficient. We appreciate the focus on coordination, service quality and a professional approach to handling logistics requirements.',
  },
  
  {
    name: 'Vishal Mega Mart Limited',
    role: 'Retail & Consumer Goods',
    city: 'Gurugram, Haryana',
    rating: 5,
    photo: '/images/reviews/vishal.png',
    onDark: true,
    text: 'Smooth transportation and effective coordination are important for managing distribution requirements. We value an organized approach and consistent attention to logistics operations.',
  },
  {
    name: 'Surya Roshni Limited',
    role: 'Lighting & Steel Products',
    city: 'New Delhi, Delhi',
    rating: 5,
    photo: '/images/reviews/sorya.webp',
    text: 'We appreciate the professional handling of transportation requirements and the focus on maintaining service quality. Clear communication and proper coordination make the overall process more efficient.',
  },
  {
    name: 'Allcargo Logistics Limited',
    role: 'Integrated Logistics & Supply Chain',
    city: 'Mumbai, Maharashtra',
    rating: 5,
    photo: '/images/reviews/allcargo.png',
    text: 'Effective coordination and organized logistics management are essential for smooth operations. We value a professional approach towards transportation planning and shipment handling.',
  },
  {
    name: 'Marico Limited',
    role: 'Consumer Goods & FMCG',
    city: 'Mumbai, Maharashtra',
    rating: 5,
    photo: '/images/reviews/marico.jpeg',
    text: 'Consistent service and effective communication are important when managing transportation requirements. We appreciate the emphasis on reliability and smooth operational coordination.',
  },
  {
    name: 'Releaf Paperwork',
    role: 'Paper & Packaging',
    city: 'India',
    rating: 5,
    photo: '/images/reviews/customer-1.jpg',
    text: 'We appreciate the team’s professionalism and commitment to reliable service. Their smooth coordination, timely communication and attention to our transportation requirements have made the overall experience convenient and hassle-free.',
  },
]

const AUTOPLAY_MS = 3500

const base = reviews.length < 4 ? [...reviews, ...reviews] : reviews
const track = [...base, ...base]

const initials = (name: string) =>
  name
    .trim()
    .split(' ')
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

/* ------------------------------------------------------------------------------------------------
   Logo preparation. Logo files come with different amounts of empty space around them, so the same
   CSS makes some look big and some tiny. Each logo is checked once in the browser: the empty border
   is trimmed, and we note whether it needs a dark/coloured chip behind it. Any logo added later is
   handled the same way.
   ------------------------------------------------------------------------------------------------ */
type Prepared = { url: string; ratio: number; chip?: string }
type Result = Prepared | 'error' | null // 'error' = file missing, null = could not analyse (show as is)

const cache = new Map<string, Promise<Result>>()

function analyse(src: string): Promise<Result> {
  const hit = cache.get(src)
  if (hit) return hit

  const job = new Promise<Result>((resolve) => {
    const img = new Image()
    img.onerror = () => resolve('error')
    img.onload = () => {
      try {
        const nw = img.naturalWidth
        const nh = img.naturalHeight
        if (!nw || !nh) return resolve(null)

        const k = Math.min(1, 480 / Math.max(nw, nh))
        const w = Math.max(1, Math.round(nw * k))
        const h = Math.max(1, Math.round(nh * k))
        if (w < 4 || h < 4) return resolve(null)

        const canvas = document.createElement('canvas')
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext('2d', { willReadFrequently: true })
        if (!ctx) return resolve(null)
        ctx.drawImage(img, 0, 0, w, h)
        const px = ctx.getImageData(0, 0, w, h).data

        // Background = average of the four corners.
        let r = 0, g = 0, b = 0, a = 0, n = 0
        for (const cx of [0, w - 2]) {
          for (const cy of [0, h - 2]) {
            for (let dx = 0; dx < 2; dx++) {
              for (let dy = 0; dy < 2; dy++) {
                const i = ((cy + dy) * w + (cx + dx)) * 4
                r += px[i]; g += px[i + 1]; b += px[i + 2]; a += px[i + 3]; n++
              }
            }
          }
        }
        r /= n; g /= n; b /= n; a /= n
        const transparentBg = a < 40

        const isContent = (i: number) =>
          transparentBg
            ? px[i + 3] > 24
            : Math.abs(px[i] - r) + Math.abs(px[i + 1] - g) + Math.abs(px[i + 2] - b) > 70

        let x0 = w, y0 = h, x1 = -1, y1 = -1
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            if (isContent((y * w + x) * 4)) {
              if (x < x0) x0 = x
              if (x > x1) x1 = x
              if (y < y0) y0 = y
              if (y > y1) y1 = y
            }
          }
        }
        if (x1 < 0) return resolve(null)

        const pad = Math.round(Math.max(x1 - x0, y1 - y0) * 0.02)
        const sx = Math.max(0, x0 - pad)
        const sy = Math.max(0, y0 - pad)
        const cw = Math.min(w, x1 + 1 + pad) - sx
        const ch = Math.min(h, y1 + 1 + pad) - sy

        const out = document.createElement('canvas')
        out.width = cw
        out.height = ch
        const octx = out.getContext('2d')
        if (!octx) return resolve(null)
        octx.drawImage(canvas, sx, sy, cw, ch, 0, 0, cw, ch)

        // Does the logo need a chip behind it?
        let chip: string | undefined
        if (transparentBg) {
          // Transparent logo: if it is light, put it on a dark chip.
          let lum = 0, cnt = 0
          for (let y = y0; y <= y1; y++) {
            for (let x = x0; x <= x1; x++) {
              const i = (y * w + x) * 4
              if (px[i + 3] > 128) { lum += 0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2]; cnt++ }
            }
          }
          if (cnt && lum / cnt > 190) chip = '#1b1f20'
        } else if (0.2126 * r + 0.7152 * g + 0.0722 * b < 235) {
          // Logo has its own coloured background: keep that colour as the chip.
          chip = `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`
        }

        resolve({ url: out.toDataURL('image/png'), ratio: cw / ch, chip })
      } catch {
        resolve(null)
      }
    }
    img.src = src
  })

  cache.set(src, job)
  return job
}

/**
 * Logo plate at the top of every card: full width, fixed height, white. The logo is trimmed, then scaled to fit
 * the same box (64px tall, 176px wide at most), so every logo looks about the same size. If the file is missing,
 * the company initials show in a circle.
 */
function LogoPlate({
  name,
  photo,
  onDark = false,
  logoBg,
}: {
  name: string
  photo?: string
  onDark?: boolean
  logoBg?: string
}) {
  const [res, setRes] = useState<Result | undefined>(undefined)

  useEffect(() => {
    if (!photo) {
      setRes('error')
      return
    }
    let alive = true
    analyse(photo).then((r) => { if (alive) setRes(r) })
    return () => { alive = false }
  }, [photo])

  const plate = 'grid h-28 place-items-center border-b border-line bg-white px-6'

  if (!photo || res === 'error') {
    return (
      <div className={`${plate} !bg-mist`}>
        <span className="grid size-14 place-items-center rounded-full bg-night font-display text-lg font-bold text-white">
          {initials(name)}
        </span>
      </div>
    )
  }

  if (res === undefined) return <div className={plate} aria-hidden="true" />

  const chip = logoBg ?? (onDark ? '#1b1f20' : res?.chip)
  const chipClass = chip ? 'rounded-xl px-5 py-3' : ''
  const chipStyle = chip ? { backgroundColor: chip } : undefined

  // Could not analyse the file (for example an SVG without a size): show it as it is.
  if (res === null) {
    return (
      <div className={plate}>
        <span className={chipClass} style={chipStyle}>
          <img
            src={photo}
            alt={`${name} logo`}
            decoding="async"
            onError={() => setRes('error')}
            className="block h-14 w-auto max-w-[11rem] object-contain"
          />
        </span>
      </div>
    )
  }

  const maxH = chip ? 44 : 64
  const maxW = chip ? 150 : 176
  return (
    <div className={plate}>
      <span className={chipClass} style={chipStyle}>
        <img
          src={res.url}
          alt={`${name} logo`}
          decoding="async"
          style={{ width: Math.min(maxW, maxH * res.ratio), aspectRatio: String(res.ratio) }}
          className="block object-contain"
        />
      </span>
    </div>
  )
}

const arrowBtn =
  'absolute top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-surface text-ink shadow-md transition ' +
  'opacity-0 group-hover:opacity-100 focus-visible:opacity-100 [@media(pointer:coarse)]:opacity-100 hover:bg-brand hover:text-brand-900'

export function Testimonials() {
  const listRef = useRef<HTMLUListElement>(null)
  const paused = useRef(false)
  const settle = useRef<number>(0)

  const metrics = () => {
    const el = listRef.current
    if (!el || !el.firstElementChild) return null
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    const step = (el.firstElementChild as HTMLElement).offsetWidth + gap
    const setW = (el.scrollWidth + gap) / 2
    return { el, step, setW }
  }

  /* Copy wale hisse me ho to bina animation ke asli hisse me kood jao (dono same dikhte hain). */
  const wrapIfNeeded = () => {
    const m = metrics()
    if (m && m.el.scrollLeft >= m.setW - 1) m.el.scrollLeft -= m.setW
  }

  const go = (dir: 1 | -1) => {
    const m = metrics()
    if (!m) return
    const { el, step, setW } = m
    if (dir === 1) wrapIfNeeded()
    else if (el.scrollLeft <= 4) el.scrollLeft += setW
    el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => {
      if (!paused.current) go(1)
    }, AUTOPLAY_MS)
    return () => {
      window.clearInterval(id)
      window.clearTimeout(settle.current)
    }
  }, [])

  const onScroll = () => {
    window.clearTimeout(settle.current)
    settle.current = window.setTimeout(wrapIfNeeded, 150)
  }

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="py-section">
      <Container>
        <Reveal className="mb-8 max-w-2xl">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-brand px-4 py-1.5 text-sm font-semibold text-brand-ink">
            <Asterisk size={16} strokeWidth={3} className="text-brand" aria-hidden="true" />
            Testimonials
          </p>

          <h2 id="testimonials-title" className="mt-4">
            Built on Trust. Driven by Reliability.
          </h2>

          <p className="mt-3 text-[1.02rem] leading-relaxed text-muted">
            Strong business relationships begin with reliable service. Discover the experiences and perspectives of the businesses we work with.
          </p>
        </Reveal>

        <div
          className="group relative"
          onMouseEnter={() => { paused.current = true }}
          onMouseLeave={() => { paused.current = false }}
          onFocus={() => { paused.current = true }}
          onBlur={() => { paused.current = false }}
        >
          <button type="button" onClick={() => go(-1)} aria-label="Previous review" className={`${arrowBtn} left-2 sm:-left-3`}>
            <ChevronLeft size={22} aria-hidden="true" />
          </button>

          <button type="button" onClick={() => go(1)} aria-label="Next review" className={`${arrowBtn} right-2 sm:-right-3`}>
            <ChevronRight size={22} aria-hidden="true" />
          </button>

          <ul
            ref={listRef}
            onScroll={onScroll}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {track.map((r, i) => (
              <li
                key={i}
                aria-hidden={i >= base.length ? true : undefined}
                className="w-[85%] shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
              >
                <figure className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <LogoPlate name={r.name} photo={r.photo} onDark={r.onDark} logoBg={r.logoBg} />

                  <div className="flex flex-1 flex-col p-6">
                    {/* Rating + quote mark */}
                    <div className="flex items-center justify-between">
                      {r.rating ? (
                        <span className="flex gap-0.5 text-amber-400" aria-label={`${r.rating} out of 5`}>
                          {Array.from({ length: r.rating }).map((_, n) => (
                            <Star key={n} size={16} className="fill-current" aria-hidden="true" />
                          ))}
                        </span>
                      ) : <span />}
                      <Quote size={28} className="text-brand/60" aria-hidden="true" />
                    </div>

                    <blockquote className="mt-4 text-[0.97rem] leading-[1.7] text-ink">{r.text}</blockquote>

                    {/* Company information */}
                    <figcaption className="mt-auto border-t border-line pt-5">
                      <p className="font-display text-[0.98rem] leading-snug font-semibold text-ink">{r.name}</p>
                      <p className="mt-1 text-sm leading-snug text-muted">{r.role}</p>
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-muted">
                        <MapPin size={13} className="shrink-0 text-brand-ink" aria-hidden="true" />
                        {r.city}
                      </p>
                    </figcaption>
                  </div>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}