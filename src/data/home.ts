import { Boxes, Clock3, Container, Gauge, Headset, LocateFixed, Timer, Truck } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { images } from '@/data/images'

export interface ServiceCard {
  title: string
  description: string
  icon: LucideIcon
  points: string[]
  image: string // TEMP: purana Services.tsx abhi isse use karta hai, Step 5 ke baad hata denge
  alt: string   // TEMP
}

export const serviceCards: ServiceCard[] = [
  { title: 'Full Truck Load', icon: Truck, description: 'A dedicated vehicle for your cargo alone, direct from pickup to drop with no transshipment.', points: ['Mini trucks to 32 ft trailers', 'Direct point-to-point'], image: images.hero, alt: 'Truck on an Indian highway' },
  { title: 'Part Load', icon: Boxes, description: 'Smaller consignments on scheduled routes. You pay only for the space you use.', points: ['Scheduled departures', 'Cost-shared transport'], image: images.fleet, alt: 'Flatbed truck carrying cargo' },
  { title: 'Heavy & ODC Cargo', icon: Container, description: 'Machinery, steel and over-dimensional loads on flatbed and low-bed trailers.', points: ['Flatbed and low-bed trailers', 'Route and permit planning'], image: images.fleet, alt: 'Flatbed truck carrying heavy cargo' },
  { title: 'Express & Last-mile', icon: Timer, description: 'Time-critical loads on priority vehicles, and multi-drop delivery with signed proof.', points: ['Priority dispatch', 'Signed proof of delivery'], image: images.hero, alt: 'Truck on an Indian highway' },
]

/* Ye numbers aapke hi content se liye hain. Client ke asli numbers mile to yahan badal dena. */
export const stats = [
  { value: '1 to 25 t', label: 'Load range, mini truck to trailer' },
  { value: '5', label: 'Vehicle classes on the road' },
  { value: '~30 min', label: 'Usual callback with a confirmed rate' },
  { value: 'Mon–Sat', label: '8 am to 8 pm, a real person picks up' },
]

export const advantages: { title: string; description: string; icon: LucideIcon }[] = [
  { title: "On-time Delivery", description: "Precise delivery windows with a dedicated contact available for real-time updates.", icon: Clock3 },
  { title: "Full Trip Visibility", description: "GPS-tracked vehicles and background-checked drivers ensure safety and accountability.", icon: LocateFixed },
  { title: "Single Point of Contact", description: "Your dedicated trip manager provides regular updates via phone or WhatsApp until delivery.", icon: Headset },
  { title: "Transparent Pricing", description: "Clear, upfront rates with no hidden fees or surcharges.", icon: Gauge },
]

// TEMP: Fleet page abhi isse use karta hai, baad mein badal denge
export const infrastructure = [
  'GPS-tracked vehicles with live trip updates',
  'Careful loading and secured lashing',
  'Loading, unloading and basic packing support on request',
  'Transit insurance guidance for your cargo value',
]