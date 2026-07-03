import type { BuilderState } from '@/lib/suit-builder'

export interface StepProps {
  state: BuilderState
  update: (patch: Partial<BuilderState>) => void
}
