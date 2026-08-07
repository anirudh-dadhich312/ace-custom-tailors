import type { BuilderState } from '@/lib/suit-builder'

// A stylized, code-drawn suit jacket that reacts to the builder selections:
//  - fabric  -> jacket fill colour (+ a subtle texture overlay for a few fabrics)
//  - style   -> single vs double breasted (button layout + front overlap)
//  - lapel   -> collar shape (notch / peak / shawl)
//  - buttons -> number of buttons down the front
//  - fit     -> silhouette width (slim / regular / relaxed)
// It intentionally isn't photorealistic — it's a live schematic of the choices.

const FABRIC_COLORS: Record<string, { base: string; shade: string }> = {
  wool: { base: '#3B4A5A', shade: '#2C3947' },
  linen: { base: '#C8B58B', shade: '#B39F73' },
  cotton: { base: '#6E7F8D', shade: '#5A6975' },
  'cashmere-blend': { base: '#5C4A55', shade: '#493A43' },
  tweed: { base: '#6B6046', shade: '#554C37' },
  velvet: { base: '#4A2C4D', shade: '#3A2140' },
  seersucker: { base: '#8FA9C4', shade: '#7791AC' },
}

const DEFAULT_COLOR = { base: '#B7A98C', shade: '#9c8f74' }

// The customer's chosen colour shade (from SUIT_COLORS) drives the jacket tint.
const COLOR_HEX: Record<string, string> = {
  navy: '#2A3B55',
  charcoal: '#36393D',
  black: '#1A1A1A',
  grey: '#8A8F98',
  blue: '#3E5C8A',
  tan: '#C8A97E',
  brown: '#6B4A32',
  green: '#3F5A44',
  burgundy: '#5C2A34',
  beige: '#D8C7A8',
}

// Darken a #rrggbb hex by a factor for outlines/shading.
function darken(hex: string, factor = 0.78): string {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex)
  if (!m) return hex
  const n = parseInt(m[1], 16)
  const r = Math.round(((n >> 16) & 0xff) * factor)
  const g = Math.round(((n >> 8) & 0xff) * factor)
  const b = Math.round((n & 0xff) * factor)
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`
}

export default function SuitFigure({ state }: { state: BuilderState }) {
  // Prefer the chosen colour shade; fall back to fabric-derived colour.
  const colorHex = state.fabricColor ? COLOR_HEX[state.fabricColor] : undefined
  const color = colorHex
    ? { base: colorHex, shade: darken(colorHex) }
    : (state.fabric && FABRIC_COLORS[state.fabric]) || DEFAULT_COLOR
  const isDouble = state.style === 'double-breasted'
  const lapel = state.lapel ?? 'notch'
  const fit = state.fit ?? 'regular'

  // Silhouette width by fit (half-width of the jacket at the waist).
  const waist = fit === 'slim' ? 34 : fit === 'relaxed' ? 46 : 40
  const cx = 100 // centre line

  // Button count (single-breasted uses the selected count; double is 2 columns).
  const buttonCount =
    state.buttons === 'one-button'
      ? 1
      : state.buttons === 'three-button'
        ? 3
        : 2

  // Shoulders are fixed; body tapers to `waist` at the hem.
  const shoulderHalf = 52
  const shoulderY = 40
  const hemY = 250

  // Jacket body outline (symmetric trapezoid with a slight taper).
  const bodyPath = [
    `M ${cx - shoulderHalf} ${shoulderY}`,
    `L ${cx + shoulderHalf} ${shoulderY}`,
    `L ${cx + waist} ${hemY}`,
    `L ${cx - waist} ${hemY}`,
    'Z',
  ].join(' ')

  // Front opening / overlap. Double-breasted overlaps wider.
  const overlap = isDouble ? 22 : 6
  const collarDipY = 70

  // Lapel shape differs by type. These are the two front edges from the
  // shoulder down to where the jacket closes.
  function lapelPath(side: 1 | -1) {
    const s = side // 1 = right, -1 = left
    const neck = cx + s * 12
    const shoulder = cx + s * (shoulderHalf - 6)
    const breakX = cx + s * overlap
    const breakY = 150

    if (lapel === 'shawl') {
      // Smooth rolled collar — one continuous curve, no notch.
      return [
        `M ${neck} ${shoulderY + 6}`,
        `Q ${shoulder} ${collarDipY} ${cx + s * (overlap + 14)} ${collarDipY + 30}`,
        `Q ${breakX + s * 4} ${breakY - 30} ${breakX} ${breakY}`,
      ].join(' ')
    }

    // notch & peak both have a collar + lapel with a gap; peak points upward.
    const notchY = lapel === 'peak' ? collarDipY + 14 : collarDipY + 26
    const notchX = cx + s * (overlap + (lapel === 'peak' ? 26 : 16))
    return [
      `M ${neck} ${shoulderY + 6}`,
      `L ${shoulder} ${collarDipY}`,
      `L ${notchX} ${notchY}`,
      `L ${breakX} ${breakY}`,
    ].join(' ')
  }

  const buttonYs = Array.from({ length: buttonCount }, (_, i) => {
    const top = 150
    const gap = 26
    return top + i * gap
  })

  return (
    <svg
      viewBox="0 0 200 270"
      className="h-full w-full"
      role="img"
      aria-label="Preview of your custom suit"
    >
      <defs>
        {/* Tweed / velvet / linen get a faint texture overlay. */}
        <pattern
          id="tweedTex"
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="0" x2="0" y2="6" stroke="#000" strokeOpacity="0.08" strokeWidth="1" />
        </pattern>
        <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0.10" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.08" />
        </linearGradient>
      </defs>

      {/* Jacket body */}
      <path d={bodyPath} fill={color.base} stroke={color.shade} strokeWidth="1.5" />
      {/* Texture + sheen overlays */}
      {(state.fabric === 'tweed' || state.fabric === 'velvet' || state.fabric === 'linen') && (
        <path d={bodyPath} fill="url(#tweedTex)" />
      )}
      <path d={bodyPath} fill="url(#sheen)" />

      {/* Shoulders shading */}
      <path
        d={`M ${cx - shoulderHalf} ${shoulderY} Q ${cx} ${shoulderY - 10} ${cx + shoulderHalf} ${shoulderY} L ${cx + shoulderHalf - 8} ${shoulderY + 12} Q ${cx} ${shoulderY + 2} ${cx - shoulderHalf + 8} ${shoulderY + 12} Z`}
        fill={color.shade}
        opacity="0.5"
      />

      {/* Collar fill (behind lapels) */}
      <path
        d={`M ${cx - 12} ${shoulderY + 6} L ${cx + 12} ${shoulderY + 6} L ${cx + overlap} 150 L ${cx - overlap} 150 Z`}
        fill={color.shade}
        opacity="0.35"
      />

      {/* Lapels */}
      <path d={lapelPath(1)} fill="none" stroke={color.shade} strokeWidth="2" strokeLinejoin="round" />
      <path d={lapelPath(-1)} fill="none" stroke={color.shade} strokeWidth="2" strokeLinejoin="round" />

      {/* Centre front line (single-breasted) */}
      {!isDouble && (
        <line x1={cx} y1="150" x2={cx} y2={hemY} stroke={color.shade} strokeWidth="1" strokeOpacity="0.6" />
      )}

      {/* Buttons */}
      {isDouble
        ? // two columns
          buttonYs.map((y, i) => (
            <g key={i}>
              <circle cx={cx - 16} cy={y} r="3.2" fill={color.shade} />
              <circle cx={cx + 16} cy={y} r="3.2" fill={color.shade} />
            </g>
          ))
        : buttonYs.map((y, i) => (
            <circle key={i} cx={cx} cy={y} r="3.2" fill={color.shade} />
          ))}

      {/* Pocket squares / welt pockets hint */}
      <line x1={cx - waist + 8} y1="205" x2={cx - waist + 26} y2="205" stroke={color.shade} strokeWidth="2" strokeOpacity="0.6" />
      <line x1={cx + waist - 26} y1="205" x2={cx + waist - 8} y2="205" stroke={color.shade} strokeWidth="2" strokeOpacity="0.6" />
      {/* Breast pocket */}
      <line x1={cx + 20} y1="120" x2={cx + 34} y2="120" stroke={color.shade} strokeWidth="1.5" strokeOpacity="0.6" />
    </svg>
  )
}
