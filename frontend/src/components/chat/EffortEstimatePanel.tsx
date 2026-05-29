import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

interface EstimateSection {
  id: string
  title: string
  items: Array<{
    title: string
    effort?: string
    cost?: string
    note?: string
  }>
}

const sections: EstimateSection[] = [
  {
    id: 'insights',
    title: 'Insights & Consulting',
    items: [
      {
        title: 'Company & Industry Overview',
        effort: 'Approx. 8 analyst hours',
        cost: 'Estimated cost under ad-hoc model: US$240',
      },
      {
        title: 'Valuation Modelling Using Transaction Multiples',
        effort: 'Approx. 8 analyst hours',
        cost: 'Estimated cost under ad-hoc model: US$240',
      },
      {
        title: 'Company & Industry Deep Dive',
        effort: 'Approx. 40-60 analyst hours',
        cost: 'Estimated cost under ad-hoc model: US$1,200-1,800',
      },
      {
        title: 'Financial Modelling',
        effort: 'Approx. 40 analyst hours',
        cost: 'Estimated cost under ad-hoc model: US$1,200',
      },
      {
        title: 'Customised requirement',
        note: 'Please share your scope, expected output, and timeline. Our team will estimate the effort and cost.',
      },
    ],
  },
  {
    id: 'transaction',
    title: 'Transaction Support',
    items: [
      {
        title: 'Target / Buyer Screening',
        effort: 'Approx. 25 analyst hours for 30-50 companies',
        cost: 'Estimated cost under ad-hoc model: US$750',
      },
      {
        title: 'CIM Support',
        effort: 'Approx. 60 analyst hours for a 40-50 slide deck',
        cost: 'Estimated cost under ad-hoc model: US$1,800',
      },
      {
        title: 'Customised requirement',
        note: 'Please share your transaction stage, target sector, output requirement, and timeline. Our team will estimate the effort and cost.',
      },
    ],
  },
  {
    id: 'valuation',
    title: 'Financial Research & Valuation',
    items: [
      {
        title: 'DCF Valuation Modelling',
        effort: 'Approx. 6 analyst hours',
        cost: 'Estimated cost under ad-hoc model: US$180',
      },
      {
        title: 'Customised requirement',
        note: 'Please share the valuation purpose, company details, available financials, and expected output. Our team will estimate the effort and cost.',
      },
    ],
  },
]

export function EffortEstimatePanel() {
  const [openSectionId, setOpenSectionId] = useState<string | null>(null)

  return (
    <div className="space-y-4">
      <div className="max-w-none space-y-2">
        <p className="font-display text-base font-bold text-[#303E60]">
          Project Effort & Cost Estimate
        </p>
        <p className="max-w-[44ch] text-[15px] leading-7 text-[#666666]">
          Project effort depends on the <strong className="font-semibold text-[#303E60]">type of support</strong>, <strong className="font-semibold text-[#303E60]">depth of analysis</strong>, <strong className="font-semibold text-[#303E60]">timeline</strong>, and <strong className="font-semibold text-[#303E60]">output format</strong>. Indicative effort estimates are provided below.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white">
        {sections.map((section) => {
          const isOpen = openSectionId === section.id

          return (
            <div
              key={section.id}
              className="border-b border-[#E5E5E5] last:border-b-0"
            >
              <button
                type="button"
                onClick={() => setOpenSectionId((current) => (current === section.id ? null : section.id))}
                className="flex w-full items-center justify-between gap-3 bg-white px-4 py-4 text-left transition hover:bg-[#F9FAFB]"
              >
                <span className="font-display text-[15px] font-bold text-[#303E60]">
                  {section.title}
                </span>
                <ChevronDown
                  size={15}
                  className={`text-[#666666] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-[#E5E5E5] bg-white px-4 py-4">
                      <div className="space-y-4">
                        {section.items.map((item) => (
                          <div key={item.title} className="border-b border-[#EFEFEF] pb-4 last:border-b-0 last:pb-0">
                            <p className="text-sm font-bold leading-6 text-[#303E60]">{item.title}</p>
                            {item.effort && (
                              <p className="mt-1 text-sm leading-6 text-[#4A5568]">
                                <strong className="font-semibold text-[#303E60]">Effort:</strong> {item.effort}
                              </p>
                            )}
                            {item.cost && (
                              <p className="mt-1 text-sm leading-6 text-[#4A5568]">
                                <strong className="font-semibold text-[#303E60]">Cost:</strong> {item.cost}
                              </p>
                            )}
                            {item.note && (
                              <p className="mt-1 text-sm leading-6 text-[#4A5568]">
                                <strong className="font-semibold text-[#303E60]">Next step:</strong> {item.note}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>

      <div className="border-t border-[#E5E5E5] pt-3">
        <p className="text-[13px] leading-6 text-[#4A5568]">
          <strong className="font-semibold text-[#303E60]">Note:</strong> Final effort and cost may vary depending on scope, data availability, complexity, number of companies, depth of analysis, and turnaround requirements.
        </p>
      </div>
    </div>
  )
}
