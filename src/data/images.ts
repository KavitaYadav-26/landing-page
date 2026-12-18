<<<<<<< HEAD


const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`

export const images = {
    hero: '/images/hero image.png',
  fleet: '/images/mini.png',
  whyShankh: '/images/why.png',
  WhyUs: '/images/test/why2.png',
  aboutTruck: '/images/v1.avif',
  aboutTruck2: '/images/hero11.png',
  networkInterfaces: '/images/net.png',
  abt: '/images/fleet3.png',
  // Purane naam abhi truck photos par point kar rahe hain, taaki baaki pages na toote
  warehouse: unsplash('1682033240184-262fdb8234cb', 1400),
  warehouseWide: unsplash('1682033239487-30f076c82232', 1920),
  warehouseAisle: unsplash('1682033239487-30f076c82232', 1400),
}

export const heroVideo = ''
export const heroSlides = [
  { src: images.hero, alt: 'Truck on an Indian highway', title: 'Road transportation' },
]


/** Photos live in public/images/vehicles/. To swap one, replace the file (same name). */
export const vehicleImages: Record<string, string> = {
  'Mini truck': '/images/fleet3.png',
  '14–17 ft truck': '/images/h4.png',
  '18–22 ft truck': '/images/18ft.png',
  '32 ft multi-axle': '/images/fleet2.png',
  'Flatbed / trailer': '/images/m.png',
}


/** Photos live in public/images/services/. Key = service title in data/content.ts. */
export const serviceImages: Record<string, string> = {
  'Full truck load': '/images/services/why.png',
  'Part load': '/images/services/m.png',
  'Express delivery': '/images/services/part-load.png',
  'Heavy & ODC cargo': '/images/services/last-mile.png',
  'Last-mile delivery': '/images/services/18ft.png',
}

/**
 * Popup gallery photos per vehicle. The first one is the main photo.
 * To add more photos: put the files in public/images/vehicles/ and list them here, e.g.
 * 'Mini truck': [vehicleImages['Mini truck'], '/images/vehicles/mini-2.avif', '/images/vehicles/mini-3.avif']
 */
export const vehicleGallery: Record<string, string[]> = {
  'Mini truck': [vehicleImages['Mini truck']],
  '14–17 ft truck': [vehicleImages['14–17 ft truck']],
  '18–22 ft truck': [vehicleImages['18–22 ft truck']],
  '32 ft multi-axle': [vehicleImages['32 ft multi-axle']],
  'Flatbed / trailer': [vehicleImages['Flatbed / trailer']],
}
=======
/**
 * Real-world photography (Unsplash & Pexels, both free for commercial use).
 * For production, download these into /public/images and point the paths here —
 * or swap in the client's own fleet and warehouse photos.
 */
const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`
const pexels = (id: number, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`

export const images = {
  hero: unsplash('1682033239487-30f076c82232', 1920),
  fleet: unsplash('1682033240184-262fdb8234cb', 1400),
  warehouse: pexels(4483862, 1400),
  warehouseWide: pexels(4483610, 1920),
  warehouseAisle: pexels(8377802, 1400),
}

/**
 * Hero background. By default a slider cycles through `heroSlides`.
 * To use video instead, put an MP4 in /public (e.g. /hero.mp4, under about 6 MB, no sound needed) and set heroVideo to '/hero.mp4'.
 */
export const heroVideo = ''
export const heroSlides = [
  { src: images.hero, alt: 'Truck on an Indian highway', title: 'Road transportation' },
  { src: images.fleet, alt: 'Flatbed truck carrying heavy cargo', title: 'Full truck load' },
  { src: images.warehouse, alt: 'Workers handling boxes on warehouse shelves', title: 'Warehousing' },
  { src: images.warehouseWide, alt: 'Wide view of a distribution warehouse', title: 'Freight and distribution' },
]
>>>>>>> 5f5274350ed9c4b414bfe37514f182be51294b52
