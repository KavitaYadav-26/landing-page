import { vehicles } from '@/data/content'
import { vehicleImages } from '@/data/images'

export type Vehicle = (typeof vehicles)[number]

/** 'Mini truck' becomes 'mini-truck', '14–17 ft truck' becomes '14-17-ft-truck'. Used in the page link and the photo folder name. */
export const vehicleSlug = (name: string) =>
  name.toLowerCase().replace(/[–—]/g, '-').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export const findVehicle = (slug?: string) => vehicles.find((v) => vehicleSlug(v.name) === slug)

/* EDIT ME: client se confirm karwa lo. Ye sirf general likha gaya hai, koi number ya spec nahi hai. */
export const vehicleAbout: Record<string, string> = {
  'Mini truck': 'A compact vehicle that moves easily through city lanes. A good fit for small business loads and local deliveries where a bigger truck is not needed.',
  '14–17 ft truck': 'A flexible mid-size truck for inter-city runs. Commonly used for FMCG goods, furniture and household consignments.',
  '18–22 ft truck': 'A larger truck for bulk consignments and industrial goods, when you need more space and a higher load capacity on the same trip.',
  '32 ft multi-axle': 'Built for long-haul, high-volume freight. The multi-axle build supports heavier loads over long distances.',
  'Flatbed / trailer': 'An open flatbed for machinery, steel and over-dimensional cargo that does not fit a closed body. Loading and securing are planned for each consignment.',
}

/** Every photo inside src/assets/vehicles/<slug>/ is picked up automatically. */
const files = import.meta.glob('/public/images/vehicles/**/*.{jpg,jpeg,png,webp,avif}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
export function vehiclePhotos(name: string): string[] {
  const folder = `/vehicles/${vehicleSlug(name)}/`
  const found = Object.entries(files)
    .filter(([path]) => path.includes(folder))
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
        .map(([, url]) => url.replace(/^\/public/, ''))
  // Until a folder has photos, fall back to the single tile photo.
  return found.length ? found : [vehicleImages[name]].filter(Boolean)
}