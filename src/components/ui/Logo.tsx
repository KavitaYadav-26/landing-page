interface LogoProps { variant?: 'dark' | 'light'; height?: number; className?: string }

<<<<<<< HEAD
/** Shankh Logistics lockup. 'light' is for dark backgrounds, 'dark' is for light backgrounds. */
export function Logo({ variant = 'dark', height = 44, className }: LogoProps) {
  const src = variant === 'light' ? '/logo-horizontal-light.png' : '/logo-horizontal.png'
  return <img src={src} alt="Shankh Logistics" height={height} style={{ height, width: 'auto' }} className={className} />
}
=======
/** Official Shankh Logistics lockup, exported as vector from the supplied logo files. */
export function Logo({ variant = 'dark', height = 44, className }: LogoProps) {
  const src = variant === 'light' ? '/logo-horizontal-light.svg' : '/logo-horizontal.svg'
  return <img src={src} alt="Shankh Logistics" height={height} style={{ height, width: 'auto' }} className={className} />
}
>>>>>>> 5f5274350ed9c4b414bfe37514f182be51294b52
