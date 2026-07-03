import Input from '@/components/ui/Input'
import type { StepProps } from './stepProps'

export default function StepCustomerInfo({ state, update }: StepProps) {
  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-ink">
        Your Details
      </h2>
      <p className="mt-1 text-sm text-ink/60">
        We&rsquo;ll use this to confirm your order and next steps.
      </p>
      <div className="mt-6 space-y-4">
        <Input
          label="Full Name"
          name="customerName"
          required
          value={state.customerName}
          onChange={(e) => update({ customerName: e.target.value })}
          placeholder="John Smith"
        />
        <Input
          label="Email"
          name="customerEmail"
          type="email"
          required
          value={state.customerEmail}
          onChange={(e) => update({ customerEmail: e.target.value })}
          placeholder="john@example.com"
        />
        <Input
          label="Phone (optional)"
          name="customerPhone"
          type="tel"
          value={state.customerPhone}
          onChange={(e) => update({ customerPhone: e.target.value })}
          placeholder="(502) 555-0123"
        />
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="additionalNotes"
            className="text-sm font-medium text-slate-700"
          >
            Additional Notes (optional)
          </label>
          <textarea
            id="additionalNotes"
            name="additionalNotes"
            rows={4}
            value={state.additionalNotes}
            onChange={(e) => update({ additionalNotes: e.target.value })}
            placeholder="Any special requests or details we should know..."
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </div>
      </div>
    </div>
  )
}
