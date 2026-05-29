import { ArrowRight } from 'lucide-react'

interface QuickActionButtonProps {
  label: string
  onClick: () => void
}

export function QuickActionButton({ label, onClick }: QuickActionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group w-full rounded-2xl border border-[#E5E5E5] bg-white px-4 py-3 text-left transition duration-300 hover:border-[#F58634]/30 hover:bg-[#FFEFE3]/30 hover:shadow-[0_4px_12px_rgba(245,134,52,0.04)] focus:outline-none focus:ring-2 focus:ring-[#F58634]/20"
    >
      <span className="flex items-center justify-between gap-3">
        <span className="text-[14px] font-semibold tracking-[0.01em] text-[#303E60] group-hover:text-[#F58634] transition-colors duration-200">
          {label}
        </span>
        <ArrowRight size={14} className="text-[#F58634] transition-transform duration-200 group-hover:translate-x-1" />
      </span>
    </button>
  )
}
