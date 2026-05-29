import { motion } from 'framer-motion'
import { Bot, User2 } from 'lucide-react'
import { TypingText } from './TypingText'
import { CtaCard } from './CtaCard'
import { LeadForm } from './LeadForm'
import { AiPlaceholderPanel } from './AiPlaceholderPanel'
import { EffortEstimatePanel } from './EffortEstimatePanel'
import type { LeadFormValues } from '../../types/chat'

export interface Message {
  id: string
  role: 'assistant' | 'user'
  content: string
  kind?: 'text' | 'cta' | 'form' | 'success' | 'ai' | 'estimate'
}

interface MessageBubbleProps {
  message: Message
  ctaTitle: string
  ctaButtonLabel: string
  aiPlaceholderDescription: string
  onOpenLeadForm: () => void
  onSubmitLead: (values: LeadFormValues) => Promise<void>
  isSubmittingLead: boolean
}

export function MessageBubble({
  message,
  ctaTitle,
  ctaButtonLabel,
  aiPlaceholderDescription,
  onOpenLeadForm,
  onSubmitLead,
  isSubmittingLead,
}: MessageBubbleProps) {
  const isAssistant = message.role === 'assistant'
  const isWideCard =
    message.kind === 'form' ||
    message.kind === 'cta' ||
    message.kind === 'ai' ||
    message.kind === 'estimate'

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className={`flex gap-3 ${isAssistant ? 'justify-start' : 'justify-end'}`}
    >
      {isAssistant && (
        <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E5E5E5] bg-white text-[#F58634] shadow-sm">
          <Bot size={16} />
        </div>
      )}

      <div
        className={`${isWideCard ? 'w-full flex-1 max-w-none' : 'max-w-[84%]'} rounded-2xl px-4 py-3 text-sm leading-6 ${
          isAssistant
            ? 'border border-[#E5E5E5] bg-white text-[#222222] shadow-sm'
            : 'rounded-2xl rounded-tr-none bg-gradient-to-br from-[#F58634] to-[#FFA05E] text-white shadow-sm font-medium'
        }`}
      >
        {message.kind === 'cta' ? (
          <CtaCard title={ctaTitle} buttonLabel={ctaButtonLabel} onClick={onOpenLeadForm} />
        ) : message.kind === 'form' ? (
          <LeadForm onSubmit={onSubmitLead} isSubmitting={isSubmittingLead} />
        ) : message.kind === 'ai' ? (
          <AiPlaceholderPanel description={aiPlaceholderDescription} />
        ) : message.kind === 'estimate' ? (
          <EffortEstimatePanel />
        ) : isAssistant ? (
          <TypingText text={message.content} />
        ) : (
          <span className="whitespace-pre-line">{message.content}</span>
        )}
      </div>

      {!isAssistant && (
        <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E5E5E5] bg-white text-[#303E60] shadow-sm">
          <User2 size={16} />
        </div>
      )}
    </motion.div>
  )
}
