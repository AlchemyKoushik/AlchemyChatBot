import { ChevronDown } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import type { LeadFormValues } from '../../types/chat'

interface LeadFormProps {
  onSubmit: (values: LeadFormValues) => Promise<void>
  isSubmitting: boolean
}

const defaultValues: LeadFormValues = {
  fullName: '',
  companyName: '',
  workEmail: '',
  phoneNumber: '',
  supportType: '',
  timeline: '',
  projectDescription: '',
}

export function LeadForm({ onSubmit, isSubmitting }: LeadFormProps) {
  const [values, setValues] = useState<LeadFormValues>(defaultValues)
  const [isSupportDropdownOpen, setIsSupportDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const supportOptions = [
    'Insights & Consulting',
    'Financial Research & Valuation',
    'Investment Banking & Transaction',
  ]

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (!dropdownRef.current?.contains(event.target as Node)) {
        setIsSupportDropdownOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [])

  return (
    <form
      className="space-y-3"
      onSubmit={async (event) => {
        event.preventDefault()
        await onSubmit(values)
        setValues(defaultValues)
        setIsSupportDropdownOpen(false)
      }}
    >
      {[
        ['fullName', 'Full Name', 'text'],
        ['companyName', 'Company Name', 'text'],
        ['workEmail', 'Work Email', 'email'],
        ['phoneNumber', 'Phone Number / WhatsApp', 'text'],
        ['timeline', 'Expected Timeline', 'text'],
      ].map(([key, label, type]) => (
        <label key={key} className="block">
          <span className="mb-1.5 block text-[12px] font-semibold tracking-[0.01em] text-[#303E60]">
            {label}
          </span>
          <input
            required
            type={type}
            value={values[key as keyof LeadFormValues]}
            onChange={(event) =>
              setValues((current) => ({
                ...current,
                [key]: event.target.value,
              }))
            }
            className="w-full rounded-xl border border-[#E5E5E5] bg-[#F9FAFB] px-4 py-3 text-[14px] leading-6 text-[#222222] outline-none transition placeholder:text-[#999999] focus:border-[#F58634] focus:bg-white focus:ring-2 focus:ring-[#F58634]/15"
          />
        </label>
      ))}

      <div ref={dropdownRef} className="relative">
        <span className="mb-1.5 block text-[12px] font-semibold tracking-[0.01em] text-[#303E60]">
          Type of Support Required
        </span>
        <button
          type="button"
          onClick={() => setIsSupportDropdownOpen((current) => !current)}
          className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-[14px] leading-6 outline-none transition ${
            isSupportDropdownOpen
              ? 'border-[#F58634] bg-white ring-2 ring-[#F58634]/15'
              : 'border-[#E5E5E5] bg-[#F9FAFB] hover:border-[#F58634]/50'
          }`}
        >
          <span className={values.supportType ? 'text-[#222222]' : 'text-[#888888]'}>
            {values.supportType || 'Select support type'}
          </span>
          <ChevronDown
            size={16}
            className={`text-[#F58634] transition-transform ${isSupportDropdownOpen ? 'rotate-180' : ''}`}
          />
        </button>

        <AnimateDropdown open={isSupportDropdownOpen}>
          <div className="absolute left-0 right-0 z-20 mt-2 overflow-hidden rounded-xl border border-[#E5E5E5] bg-white p-1.5 shadow-[0_10px_25px_rgba(48,62,96,0.08)]">
            {supportOptions.map((option) => {
              const isSelected = values.supportType === option
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    setValues((current) => ({
                      ...current,
                      supportType: option,
                    }))
                    setIsSupportDropdownOpen(false)
                  }}
                  className={`mb-1 flex w-full items-center rounded-lg px-3 py-2.5 text-left text-[14px] leading-6 transition last:mb-0 ${
                    isSelected
                      ? 'bg-[#FFEFE3] text-[#F58634] font-bold'
                      : 'text-[#4A5568] hover:bg-[#F9FAFB] hover:text-[#222222]'
                  }`}
                >
                  {option}
                </button>
              )
            })}
          </div>
        </AnimateDropdown>
      </div>

      <label className="block">
        <span className="mb-1.5 block text-[12px] font-semibold tracking-[0.01em] text-[#303E60]">
          Brief Project Description
        </span>
        <textarea
          required
          rows={4}
          value={values.projectDescription}
          onChange={(event) =>
            setValues((current) => ({
              ...current,
              projectDescription: event.target.value,
            }))
          }
          className="w-full rounded-xl border border-[#E5E5E5] bg-[#F9FAFB] px-4 py-3 text-[14px] leading-6 text-[#222222] outline-none transition focus:border-[#F58634] focus:bg-white focus:ring-2 focus:ring-[#F58634]/15"
        />
      </label>
      <button
        type="submit"
        disabled={isSubmitting || !values.supportType}
        className="w-full rounded-xl bg-[#F58634] px-4 py-3 font-display text-[15px] font-bold text-white shadow-sm transition duration-200 hover:bg-[#E27522] hover:shadow-[0_4px_12px_rgba(245,134,52,0.2)] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? 'Submitting...' : 'Submit Details'}
      </button>
    </form>
  )
}

function AnimateDropdown({ open, children }: { open: boolean; children: ReactNode }) {
  if (!open) {
    return null
  }

  return <div className="animate-[floatIn_0.18s_ease-out]">{children}</div>
}
