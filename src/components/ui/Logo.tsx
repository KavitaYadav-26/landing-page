interface LogoProps { variant?: 'dark' | 'light'; height?: number; className?: string }

/** Shankh Logistics lockup. 'light' is for dark backgrounds, 'dark' is for light backgrounds. */
export function Logo({ variant = 'dark', height = 44, className }: LogoProps) {
  const src = variant === 'light' ? '/logo-official-light.png' : '/logo-official.png'
  return <img src={src} alt="Shankh Logistics" height={height} style={{ height, width: 'auto' }} className={className} />
}