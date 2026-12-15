export type TruckKind = 'mini' | 'small' | 'medium' | 'large' | 'flatbed'

/** Flat cartoon trucks, one per vehicle size. Colours follow the brand (lime cab, white body). */
const COLOR = {
  lime: '#85d60f',
  limeDark: '#6bb008',
  body: '#ffffff',
  rib: '#e6ebed',
  edge: '#cfd8dc',
  dark: '#2b3032',
  tyre: '#1e2224',
  rim: '#e8edef',
  hub: '#9aa5aa',
  glass: '#dff3ff',
  sky: '#e6f4fe',
  ground: '#eef1f2',
  light: '#ffd84d',
}

const SPEC: Record<TruckKind, { boxW: number; boxH: number; cabW: number; cabH: number; rear: number; scale: number; flat?: boolean }> = {
  mini: { boxW: 118, boxH: 66, cabW: 62, cabH: 74, rear: 1, scale: 1.35 },
  small: { boxW: 190, boxH: 90, cabW: 72, cabH: 84, rear: 1, scale: 1.2 },
  medium: { boxW: 246, boxH: 102, cabW: 78, cabH: 92, rear: 2, scale: 1.1 },
  large: { boxW: 296, boxH: 116, cabW: 84, cabH: 100, rear: 3, scale: 1 },
  flatbed: { boxW: 340, boxH: 0, cabW: 84, cabH: 100, rear: 3, scale: 1, flat: true },
}

const W = 480
const H = 360
const G = 268 // ground line
const R = 16 // wheel radius
const TOP = G - 2 * R - 4 // top of the chassis

function Wheel({ cx }: { cx: number }) {
  return (
    <g>
      <circle cx={cx} cy={G - R} r={R} fill={COLOR.tyre} />
      <circle cx={cx} cy={G - R} r={9.5} fill={COLOR.rim} />
      <circle cx={cx} cy={G - R} r={3.8} fill={COLOR.hub} />
    </g>
  )
}

function Cloud({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="#fff">
      <rect x="0" y="14" width="70" height="14" rx="7" />
      <circle cx="22" cy="14" r="12" />
      <circle cx="40" cy="9" r="15" />
    </g>
  )
}

export function TruckArt({ kind, className }: { kind: TruckKind; className?: string }) {
  const s = SPEC[kind]
  const total = s.boxW + 4 + s.cabW
  const x0 = Math.round((W - total) / 2)
  const cabX = x0 + s.boxW + 4
  const cw = s.cabW
  const ch = s.cabH

  // Rear wheels sit near the back of the body, front wheel under the cab.
  const rear = Array.from({ length: s.rear }, (_, i) => x0 + s.boxW - 40 - i * 24)
  const front = cabX + cw * 0.3

  const ribs: number[] = []
  if (!s.flat) for (let x = x0 + 14; x < x0 + s.boxW - 8; x += 15) ribs.push(x)

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      {/* scene */}
      <rect width={W} height={G} fill={COLOR.sky} />
      <rect y={G} width={W} height={H - G} fill={COLOR.ground} />
      <Cloud x={50} y={46} s={1.1} />
      <Cloud x={340} y={30} s={0.9} />
      <Cloud x={250} y={92} s={0.6} />
      <rect y={G + 46} width={W} height={3} fill="#dfe4e6" />
      {[40, 150, 260, 370].map((x) => <rect key={x} x={x} y={G + 70} width={56} height={4} rx={2} fill="#fff" />)}
      <g transform={`translate(${W / 2} ${G}) scale(${s.scale}) translate(${-W / 2} ${-G})`}>
      <ellipse cx={W / 2} cy={G + 5} rx={total / 2 + 8} ry={6} fill="rgba(0,0,0,0.09)" />

      {/* chassis */}
      <rect x={x0 - 2} y={TOP} width={total + 4} height={12} rx={3} fill={COLOR.dark} />

      {/* body */}
      {s.flat ? (
        <g>
          <rect x={x0} y={TOP - 10} width={s.boxW} height={10} rx={2} fill={COLOR.dark} />
          <rect x={x0 + 18} y={TOP - 10 - 62} width={104} height={62} rx={4} fill={COLOR.lime} />
          <rect x={x0 + 18} y={TOP - 10 - 62} width={104} height={10} rx={4} fill={COLOR.limeDark} />
          <path d={`M${x0 + 18} ${TOP - 10 - 31} H${x0 + 122}`} stroke={COLOR.limeDark} strokeWidth={3} />
          <rect x={x0 + 134} y={TOP - 10 - 44} width={120} height={44} rx={4} fill="#59656a" />
          <rect x={x0 + 134} y={TOP - 10 - 44} width={120} height={9} rx={4} fill="#46535a" />
          <rect x={x0 + 264} y={TOP - 10 - 52} width={58} height={52} rx={4} fill="#e9eef0" stroke={COLOR.edge} strokeWidth={2} />
          {[x0 + 62, x0 + 194, x0 + 293].map((x) => <rect key={x} x={x} y={TOP - 10 - 66} width={4} height={66} fill={COLOR.dark} opacity={0.35} />)}
        </g>
      ) : (
        <g>
          <rect x={x0} y={TOP - s.boxH} width={s.boxW} height={s.boxH} rx={5} fill={COLOR.body} stroke={COLOR.edge} strokeWidth={2} />
          {ribs.map((x) => <rect key={x} x={x} y={TOP - s.boxH + 8} width={4} height={s.boxH - 16} rx={2} fill={COLOR.rib} />)}
          <rect x={x0} y={TOP - 20} width={s.boxW} height={11} fill={COLOR.lime} />
        </g>
      )}

      {/* cab */}
      <g transform={`translate(${cabX} ${TOP})`}>
        <path
          d={`M0 0 V${-ch + 12} Q0 ${-ch} 12 ${-ch} H${cw * 0.54} Q${cw * 0.62} ${-ch} ${cw * 0.67} ${-ch + 9} L${cw - 5} ${-ch * 0.46} Q${cw} ${-ch * 0.38} ${cw} ${-ch * 0.26} V0 Z`}
          fill={COLOR.lime}
        />
        <path d={`M${cw * 0.14} ${-ch * 0.86} H${cw * 0.5} Q${cw * 0.57} ${-ch * 0.86} ${cw * 0.62} ${-ch * 0.78} L${cw * 0.8} ${-ch * 0.5} H${cw * 0.14} Z`} fill={COLOR.glass} />
        <rect x={cw - 7} y={-17} width={7} height={9} rx={2} fill={COLOR.light} />
        <rect x={cw - 4} y={-5} width={9} height={7} rx={2} fill={COLOR.dark} />
        <path d={`M${cw * 0.14} ${-ch * 0.46} H${cw * 0.36}`} stroke={COLOR.limeDark} strokeWidth={3} strokeLinecap="round" />
      </g>

      {/* wheels */}
      {rear.map((x) => <Wheel key={x} cx={x} />)}
      <Wheel cx={front} />
      </g>
    </svg>
  )
}