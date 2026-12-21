

const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`

export const images = {
    hero: '/images/hero7.png',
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
  'Mini truck': '/images/fleet-capability 1.png',
  '14–17 ft truck': '/images/fleet-capability 3.webp',
  '18–22 ft truck': '/images/fleet-capability 4.png',
  '32 ft multi-axle': '/images/fleet-capability 2.png',
  'Flatbed / trailer': '/images/fleet-capability 5.png',
}


/** Photos live in public/images/services/. Key = service title in data/content.ts. */
export const serviceImages: Record<string, string> = {
  'Full truck load': '/images/services/services1.png',
  'Part load': '/images/services/m.png',
  'Express delivery': '/images/services/services2.png',
  'Heavy & ODC cargo': '/images/services/last-mile.png',
  'Last-mile delivery': '/images/services/services3.png',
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