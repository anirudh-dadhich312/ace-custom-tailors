import type {
  Measurements,
  SuitStyle,
  SuitLapel,
  SuitButtons,
  SuitLining,
  SuitFit,
} from './types'

export interface BuilderState {
  fabricColor: string | null
  fabric: string | null
  style: SuitStyle | null
  lapel: SuitLapel | null
  buttons: SuitButtons | null
  lining: SuitLining | null
  fit: SuitFit | null
  measurements: Measurements
  customerName: string
  customerEmail: string
  customerPhone: string
  additionalNotes: string
}

export const INITIAL_BUILDER_STATE: BuilderState = {
  fabricColor: null,
  fabric: null,
  style: null,
  lapel: null,
  buttons: null,
  lining: null,
  fit: null,
  measurements: {},
  customerName: '',
  customerEmail: '',
  customerPhone: '',
  additionalNotes: '',
}

// Base price + upcharges by selection. Indicative pricing for the estimate.
const BASE_PRICE = 599

const FABRIC_UPCHARGE: Record<string, number> = {
  wool: 0,
  linen: 50,
  cotton: 0,
  'cashmere-blend': 250,
  tweed: 100,
  velvet: 150,
  seersucker: 75,
}

const LINING_UPCHARGE: Record<string, number> = {
  full: 60,
  half: 30,
  unlined: 0,
}

export function calculatePrice(state: BuilderState): number {
  let price = BASE_PRICE
  if (state.fabric && FABRIC_UPCHARGE[state.fabric] !== undefined) {
    price += FABRIC_UPCHARGE[state.fabric]
  }
  if (state.style === 'double-breasted') price += 80
  if (state.lining && LINING_UPCHARGE[state.lining] !== undefined) {
    price += LINING_UPCHARGE[state.lining]
  }
  return price
}

export const BUILDER_STEPS = [
  { id: 'fabric', label: 'Fabric' },
  { id: 'style', label: 'Style' },
  { id: 'details', label: 'Details' },
  { id: 'fit', label: 'Fit' },
  { id: 'measurements', label: 'Measurements' },
  { id: 'info', label: 'Your Info' },
  { id: 'review', label: 'Review' },
] as const

// Validation: which steps are complete given the current state.
export function isStepComplete(
  stepId: (typeof BUILDER_STEPS)[number]['id'],
  state: BuilderState
): boolean {
  switch (stepId) {
    case 'fabric':
      return !!state.fabricColor && !!state.fabric
    case 'style':
      return !!state.style
    case 'details':
      return !!state.lapel && !!state.buttons && !!state.lining
    case 'fit':
      return !!state.fit
    case 'measurements':
      return true // optional — customer can submit measurements later
    case 'info':
      return (
        state.customerName.trim().length > 0 &&
        /\S+@\S+\.\S+/.test(state.customerEmail)
      )
    case 'review':
      return true
    default:
      return false
  }
}
