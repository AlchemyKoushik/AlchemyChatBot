interface CtaCardProps {
  title: string
  buttonLabel: string
  onClick: () => void
}

export function CtaCard({ title, buttonLabel, onClick }: CtaCardProps) {
  return (
    <div className="mx-auto w-full rounded-2xl border border-[#F58634]/25 bg-gradient-to-br from-[#FFEFE3] via-white to-white p-4 text-center shadow-sm">
      <div className="mb-3">
        <p className="font-display text-base font-bold text-[#303E60]">{title}</p>
        <p className="mt-1 text-sm leading-6 text-[#666666]">
          Our team can help shape the next step and turnaround plan.
        </p>
      </div>
      <button
        type="button"
        onClick={onClick}
        className="w-full rounded-xl bg-[#F58634] px-4 py-3 font-display text-[15px] font-bold text-white transition duration-200 hover:bg-[#E27522] hover:shadow-[0_4px_12px_rgba(245,134,52,0.2)] focus:outline-none focus:ring-2 focus:ring-[#F58634]/40"
      >
        {buttonLabel}
      </button>
    </div>
  )
}
