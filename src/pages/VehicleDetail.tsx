import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowLeft, ArrowRight, Truck, X } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/ui/Reveal'
import { CtaBand } from '@/sections/CtaBand'
import { NotFoundPage } from '@/pages/NotFound'
import { vehicles } from '@/data/content'
import { images, vehicleImages } from '@/data/images'
import { findVehicle, vehicleAbout, vehiclePhotos, vehicleSlug } from '@/data/vehicleInfo'
import type { Vehicle } from '@/data/vehicleInfo'
import { useEscapeKey } from '@/hooks/useEscapeKey'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { SITE_NAME, usePageMeta } from '@/hooks/usePageMeta'

/** One photo. If the file is missing it shows a dark box instead of a broken image. */
function Photo({ src, alt }: { src: string; alt: string }) {
    const [failed, setFailed] = useState(false)
    if (failed) {
        return <div className="grid size-full place-items-center bg-linear-to-br from-brand-900 to-night"><Truck size={72} strokeWidth={1} className="text-white/30" aria-hidden="true" /></div>
    }
    return <img src={src} alt={alt} decoding="async" onError={() => { console.warn('Image not found:', src); setFailed(true) }} className="size-full object-cover" />
}

/** Full-screen viewer for the gallery. */
function Lightbox({ photos, index, name, onIndex, onClose }: { photos: string[]; index: number; name: string; onIndex: (n: number) => void; onClose: () => void }) {
    useEscapeKey(true, onClose)
    useLockBodyScroll(true)
    const go = (d: number) => onIndex((index + d + photos.length) % photos.length)

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight') onIndex((index + 1) % photos.length)
            if (e.key === 'ArrowLeft') onIndex((index - 1 + photos.length) % photos.length)
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [index, photos.length, onIndex])

    return createPortal(
        <div role="dialog" aria-modal="true" aria-label={`${name} photo ${index + 1} of ${photos.length}`} className="fixed inset-0 z-[300] flex animate-fade-in items-center justify-center bg-night/95 p-4 backdrop-blur-sm" onPointerDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
            <button type="button" onClick={onClose} aria-label="Close" className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/25"><X size={22} aria-hidden="true" /></button>
            {photos.length > 1 && (
                <>
                    <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="absolute top-1/2 left-3 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white transition hover:bg-brand hover:text-[#0e1516] sm:left-6"><ArrowLeft size={22} aria-hidden="true" /></button>
                    <button type="button" onClick={() => go(1)} aria-label="Next photo" className="absolute top-1/2 right-3 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white transition hover:bg-brand hover:text-[#0e1516] sm:right-6"><ArrowRight size={22} aria-hidden="true" /></button>
                </>
            )}
            <img key={photos[index]} src={photos[index]} alt={`${name}, photo ${index + 1}`} className="max-h-[88dvh] max-w-full animate-swap rounded-xl object-contain shadow-2xl" />
            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold text-white">{index + 1} / {photos.length}</span>
        </div>,
        document.body,
    )
}

function VehicleDetailView({ v }: { v: Vehicle }) {
    usePageMeta(`${v.name} | ${SITE_NAME}`, `${v.name}: ${v.capacity}. ${v.bestFor}.`)
    const photos = vehiclePhotos(v.name)
    const [open, setOpen] = useState<number | null>(null)
    const others = vehicles.filter((x) => x.name !== v.name)

    return (
        <>
            <PageHero crumb={v.name} title={v.name} description={`${v.capacity}. ${v.bestFor}.`} image={images.hero} />

            {/* Details */}
            <section className="py-section" aria-label={`${v.name} details`}>
                <Container>
                    <Link to="/fleet" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-ink hover:underline"><ArrowLeft size={16} aria-hidden="true" /> Back to fleet</Link>
                    <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
                        <Reveal variant="left">
                            <p className="inline-flex rounded-full border border-line bg-mist px-3 py-1 text-xs font-semibold text-brand-ink">Vehicle</p>
                            <h2 className="mt-3 text-[clamp(2rem,3.4vw,2.8rem)]">{v.name}</h2>
                            <p className="mt-2 font-display text-xl font-semibold text-brand-ink">{v.capacity}</p>
                            <p className="mt-4 max-w-[50ch] text-[1.05rem] leading-relaxed text-muted">{vehicleAbout[v.name]}</p>
                            <div className="mt-5 max-w-md rounded-xl bg-mist p-4">
                                <p className="text-xs font-semibold tracking-wide text-muted uppercase">Best for</p>
                                <p className="mt-1 font-medium text-ink">{v.bestFor}</p>
                            </div>
                            <div className="mt-6 flex flex-wrap gap-3">
                                <Button variant="gold" size="lg" href="/book" icon={<ArrowRight size={18} />}>Book this vehicle</Button>
                                <Button variant="outline" size="lg" href="/contact">Ask our team</Button>
                            </div>
                        </Reveal>
                        <Reveal variant="right">
                            <button type="button" onClick={() => setOpen(0)} aria-label="Open photo gallery" className="block aspect-[16/10] w-full overflow-hidden rounded-3xl bg-night shadow-lg">
                                <Photo src={photos[0]} alt={v.name} />
                            </button>
                        </Reveal>
                    </div>
                </Container>
            </section>

            {/* Gallery */}
            {photos.length > 0 && (
                <section className="bg-mist py-section" aria-labelledby="gallery-title">
                    <Container>
                        <Reveal className="mb-8">
                            <p className="inline-flex rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-semibold text-brand-ink">Gallery</p>
                            <h2 id="gallery-title" className="mt-4 text-[clamp(1.8rem,3vw,2.5rem)]">{v.name} photos</h2>
                        </Reveal>
                        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                            {photos.map((p, n) => (
                                <li key={p}>
                                    <button type="button" onClick={() => setOpen(n)} aria-label={`Open photo ${n + 1}`} className="group block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-night shadow-sm transition duration-500 ease-brand hover:shadow-lg">
                                        <img src={p} alt={`${v.name}, photo ${n + 1}`} loading="lazy" decoding="async" onError={(e) => { e.currentTarget.closest('li')?.setAttribute('hidden', '') }} className="size-full object-cover transition-transform duration-700 ease-brand group-hover:scale-105" />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </Container>
                </section>
            )}

            {/* Other vehicles */}
            <section className="py-section" aria-labelledby="other-vehicles">
                <Container>
                    <h2 id="other-vehicles" className="mb-8 text-[clamp(1.8rem,3vw,2.5rem)]">Other vehicles</h2>
                    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {others.map((x) => (
                            <li key={x.name}>
                                <Link to={`/fleet/${vehicleSlug(x.name)}`} className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-night shadow-sm transition duration-500 ease-brand hover:shadow-lg">
                                    <div className="absolute inset-0 transition-transform duration-700 ease-brand group-hover:scale-105"><Photo src={vehicleImages[x.name]} alt="" /></div>
                                    <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-night/90 to-transparent p-4 pt-10 text-white">
                                        <span className="block font-display font-bold">{x.name}</span>
                                        <span className="text-sm text-white/75">{x.capacity}</span>
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </Container>
            </section>

            <CtaBand />
            {open !== null && <Lightbox photos={photos} index={open} name={v.name} onIndex={setOpen} onClose={() => setOpen(null)} />}
        </>
    )
}

export function VehicleDetailPage() {
    const { slug } = useParams()
    const v = findVehicle(slug)
    if (!v) return <NotFoundPage />
    return <VehicleDetailView key={v.name} v={v} />
}