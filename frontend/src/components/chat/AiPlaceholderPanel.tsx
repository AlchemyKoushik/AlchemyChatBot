import { Bot, Lock, Sparkles } from 'lucide-react'

interface AiPlaceholderPanelProps {
  description: string
}

export function AiPlaceholderPanel({ description }: AiPlaceholderPanelProps) {
  return (
    <div className="space-y-3 rounded-2xl border border-[#E5E5E5] bg-white p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="rounded-xl bg-[#FFEFE3] p-2 text-[#F58634]">
          <Bot size={18} />
        </div>
        <div>
          <p className="font-display text-sm font-bold text-[#303E60]">Future AI Conversation Layer</p>
          <p className="mt-1 text-sm leading-6 text-[#666666]">{description}</p>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-[#E5E5E5] bg-[#F9FAFB] p-3">
          <div className="mb-2 flex items-center gap-2 text-[#F58634]">
            <Sparkles size={16} />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.1em]">Ready for AI</span>
          </div>
          <p className="text-sm text-[#666666]">
            Conversation endpoint, model routing, and context orchestration can be plugged in later.
          </p>
        </div>
        <div className="rounded-xl border border-[#E5E5E5] bg-[#F9FAFB] p-3">
          <div className="mb-2 flex items-center gap-2 text-[#303E60]">
            <Lock size={16} />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.1em]">
              Currently Disabled
            </span>
          </div>
          <p className="text-sm text-[#666666]">
            This version intentionally keeps AI off and guides visitors into predefined support and lead capture
            flows.
          </p>
        </div>
      </div>
    </div>
  )
}
