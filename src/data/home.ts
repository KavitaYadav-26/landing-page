<<<<<<< HEAD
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
=======
import { Boxes, Gauge, Headset, Route, Truck, Truck as TruckIcon, Warehouse, Clock3 } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { images } from '@/data/images'

/* Only services Shankh Logistics actually offers (see data/content.ts). */
export interface ServiceCard { title: string; description: string; icon: LucideIcon; image: string; alt: string }

export const serviceCards: ServiceCard[] = [
  {
    title: 'Road Transportation',
    description: 'Scheduled and on-demand road freight from Uttar Pradesh to cities across North, Central and West India.',
    icon: Route, image: images.hero, alt: 'Truck on an Indian highway',
  },
  {
    title: 'Full Truck Load (FTL)',
    description: 'A dedicated vehicle for your cargo alone, from mini trucks to 32 ft trailers, direct from pickup to drop.',
    icon: Truck, image: images.fleet, alt: 'Flatbed truck carrying heavy cargo',
  },
  {
    title: 'Warehousing',
    description: 'Covered, racked storage with inventory handling and dispatch from the team that moves your freight.',
    icon: Warehouse, image: images.warehouse, alt: 'Workers handling boxes on warehouse shelves',
  },
  {
    title: 'Freight & Distribution',
    description: 'Part-load consignments and multi-drop distribution to dealers and retail points, with signed proof of delivery.',
    icon: Boxes, image: images.warehouseWide, alt: 'Wide view of a distribution warehouse',
  },
]

export const advantages: { title: string; description: string; icon: LucideIcon }[] = [
  { title: 'Reliability', description: 'Realistic delivery windows, and a real person to call if plans change.', icon: Clock3 },
  { title: 'Fleet operations', description: 'GPS-tracked vehicles and background-checked drivers on every route we run.', icon: TruckIcon },
  { title: 'Transportation coordination', description: 'A trip manager shares updates by phone or WhatsApp until delivery.', icon: Headset },
  { title: 'Operational efficiency', description: 'Transport and storage from one team on one invoice, so nothing falls between two vendors.', icon: Gauge },
]

export const infrastructure = [
  'Covered, racked storage with controlled access',
  'Inbound checks and stock records you can ask for any day',
  'Pick, pack and dispatch on your schedule',
  'Loading, unloading and basic packing support on request',
]
>>>>>>> 5f5274350ed9c4b414bfe37514f182be51294b52
