import { AnimatePresence, motion, type Transition } from 'framer-motion'
import {
  Bot,
  ChevronDown,
  ChevronUp,
  MessageCircleMore,
  Send,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { fetchChatbotConfig, submitLead } from '../../lib/api'
import { loadSession, saveSession } from '../../lib/storage'
import { QuickActionButton } from './QuickActionButton'
import { MessageBubble, type Message } from './MessageBubble'
import type { ChatbotConfig, LeadFormValues, QuestionAnswer } from '../../types/chat'
import fallbackConfig from '../../data/chatbot-config.json'

interface ChatSession {
  isOpen: boolean
  hasAutoOpened: boolean
  unreadCount: number
  hasDismissed: boolean
  hasShownLeadForm: boolean
  messages: Message[]
}

const initialConfig = fallbackConfig as ChatbotConfig

const initialGreeting: Message = {
  id: 'greeting',
  role: 'assistant',
  content: initialConfig.greeting,
  kind: 'text',
}

const defaultSession: ChatSession = {
  isOpen: false,
  hasAutoOpened: false,
  unreadCount: 0,
  hasDismissed: false,
  hasShownLeadForm: false,
  messages: [initialGreeting],
}

const createAssistantMessage = (content: string, kind: Message['kind'] = 'text'): Message => ({
  id: `${kind}-${crypto.randomUUID()}`,
  role: 'assistant',
  content,
  kind,
})

const createUserMessage = (content: string): Message => ({
  id: `user-${crypto.randomUUID()}`,
  role: 'user',
  content,
})

const shellTransition: Transition = {
  type: 'spring',
  stiffness: 380,
  damping: 34,
  mass: 0.78,
}

export function ChatWidget() {
  const [config, setConfig] = useState<ChatbotConfig>(initialConfig)
  const [session, setSession] = useState<ChatSession>(() => loadSession(defaultSession))
  const [isSubmittingLead, setIsSubmittingLead] = useState(false)
  const [isLoadingConfig, setIsLoadingConfig] = useState(true)
  const [isQuickPanelOpen, setIsQuickPanelOpen] = useState(true)
  const [dismissedQuickActionIds, setDismissedQuickActionIds] = useState<string[]>([])
  const [viewport, setViewport] = useState(() => ({
    width: typeof window === 'undefined' ? 1280 : window.innerWidth,
    height: typeof window === 'undefined' ? 900 : window.innerHeight,
  }))
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const syncViewport = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    syncViewport()
    window.addEventListener('resize', syncViewport)
    return () => window.removeEventListener('resize', syncViewport)
  }, [])

  useEffect(() => {
    void (async () => {
      try {
        const nextConfig = await fetchChatbotConfig()
        setConfig(nextConfig)
        setSession((current) => {
          if (current.messages.length > 0) {
            const [firstMessage, ...restMessages] = current.messages

            if (firstMessage?.id === 'greeting') {
              return {
                ...current,
                messages: [
                  {
                    ...firstMessage,
                    content: nextConfig.greeting,
                  },
                  ...restMessages,
                ],
              }
            }

            return current
          }

          return {
            ...current,
            messages: [createAssistantMessage(nextConfig.greeting)],
          }
        })
      } finally {
        setIsLoadingConfig(false)
      }
    })()
  }, [])

  useEffect(() => {
    saveSession(session)
  }, [session])

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    })
  }, [session.messages, session.isOpen])

  useEffect(() => {
    if (session.hasAutoOpened || session.hasDismissed) {
      return
    }

    const timeout = window.setTimeout(() => {
      setSession((current) => ({
        ...current,
        isOpen: true,
        hasAutoOpened: true,
      }))
    }, 3000)

    return () => window.clearTimeout(timeout)
  }, [session.hasAutoOpened, session.hasDismissed])

  const quickActions = useMemo(
    () => config.questions.filter((item) => !dismissedQuickActionIds.includes(item.id)),
    [config.questions, dismissedQuickActionIds],
  )

  const appendMessages = (...messages: Message[]) => {
    setSession((current) => {
      const nextUnread =
        current.isOpen || messages.every((message) => message.role === 'user')
          ? current.unreadCount
          : current.unreadCount + messages.filter((message) => message.role === 'assistant').length

      return {
        ...current,
        messages: [...current.messages, ...messages],
        unreadCount: nextUnread,
      }
    })
  }

  const handleQuestionClick = (item: QuestionAnswer) => {
    setDismissedQuickActionIds((current) =>
      current.includes(item.id) ? current : [...current, item.id],
    )
    setIsQuickPanelOpen(false)
    appendMessages(createUserMessage(item.label))

    window.setTimeout(() => {
      if (item.answer === 'AI_PLACEHOLDER') {
        appendMessages(createAssistantMessage('', 'ai'))
        return
      }

      if (item.id === 'estimate') {
        appendMessages(createAssistantMessage('', 'estimate'))
        return
      }

      appendMessages(createAssistantMessage(item.answer))

      if (item.id === 'connect') {
        window.setTimeout(() => appendMessages(createAssistantMessage('', 'form')), 400)
        return
      }

      window.setTimeout(() => appendMessages(createAssistantMessage('', 'cta')), 400)
    }, 320)
  }

  const handleOpenLeadForm = () => {
    setSession((current) => ({
      ...current,
      hasShownLeadForm: true,
    }))
    appendMessages(createAssistantMessage(config.leadPrompt), createAssistantMessage('', 'form'))
  }

  const handleSubmitLead = async (values: LeadFormValues) => {
    setIsSubmittingLead(true)
    try {
      await submitLead({
        ...values,
        source: 'website-chatbot',
      })
      appendMessages(createAssistantMessage(config.successMessage, 'success'))
    } finally {
      setIsSubmittingLead(false)
    }
  }

  const isDesktopLauncher = viewport.width >= 640
  const closedWidth = isDesktopLauncher ? 232 : 72
  const closedHeight = 72
  const openWidth = Math.min(viewport.width - 32, 560)
  const openHeight = Math.min(Math.round(viewport.height * 0.8), 820)

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex w-[calc(100vw-2rem)] max-w-[560px] justify-end sm:bottom-6 sm:right-6">
      <motion.div
        animate={{
          width: session.isOpen ? openWidth : closedWidth,
          height: session.isOpen ? openHeight : closedHeight,
          borderRadius: session.isOpen ? 24 : 999,
          backgroundColor: session.isOpen ? '#F9FAFB' : '#FFFFFF',
          boxShadow: session.isOpen
            ? '0 18px 48px rgba(48, 62, 96, 0.1)'
            : '0 10px 30px rgba(48,62,96,0.08)',
        }}
        transition={shellTransition}
        className="pointer-events-auto relative overflow-hidden border border-[#E5E5E5] will-change-transform"
        style={{ originX: 1, originY: 1 }}
      >
        <motion.button
          type="button"
          onClick={() =>
            setSession((current) => ({
              ...current,
              isOpen: true,
              unreadCount: 0,
            }))
          }
          animate={{
            opacity: session.isOpen ? 0 : 1,
            scale: session.isOpen ? 0.985 : 1,
          }}
          transition={{ duration: session.isOpen ? 0.1 : 0.16, ease: 'easeOut' }}
          className="absolute inset-0 flex items-center gap-3 rounded-full bg-white px-4 py-3 text-left text-[#303E60] pointer-events-auto"
          style={{ pointerEvents: session.isOpen ? 'none' : 'auto' }}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F58634] text-white shadow-sm">
            <MessageCircleMore size={22} />
          </div>
          <div className="hidden sm:block">
            <p className="font-display text-sm font-bold text-[#303E60]">Talk to Fia</p>
            <p className="text-xs text-[#666666]">Support Assistant</p>
          </div>
          {session.unreadCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-6 min-w-6 items-center justify-center rounded-full bg-[#F58634] px-1.5 text-xs font-bold text-white shadow-sm animate-pulse">
              {session.unreadCount}
            </span>
          )}
        </motion.button>

        <motion.div
          animate={{
            opacity: session.isOpen ? 1 : 0,
            y: session.isOpen ? 0 : 8,
          }}
          transition={{
            opacity: {
              duration: session.isOpen ? 0.16 : 0.08,
              delay: session.isOpen ? 0.08 : 0,
              ease: 'easeOut',
            },
            y: {
              duration: session.isOpen ? 0.18 : 0.1,
              delay: session.isOpen ? 0.08 : 0,
              ease: 'easeOut',
            },
          }}
          className="absolute inset-0 flex flex-col stitch-shell"
          style={{ pointerEvents: session.isOpen ? 'auto' : 'none' }}
        >
          <div className="sticky top-0 z-10 bg-[#F9FAFB] px-0 pt-0">
            <div className="stitch-header overflow-hidden rounded-b-[22px] border-b border-[#E5E5E5] px-5 py-4 sm:px-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex min-w-0 items-start gap-4">
                  <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#E5E5E5] bg-white text-[#F58634] shadow-sm">
                    <Bot size={18} />
                  </div>
                  <div className="min-w-0">
                    <h2 className="truncate font-display text-[18px] font-bold leading-7 text-[#303E60] sm:text-[20px]">
                      Fia - Support Assistant
                    </h2>
                    <p className="mt-1 text-[13px] leading-5 text-[#666666]">
                      Powered by Alchemy Research and Analytics
                    </p>
                  </div>
                </div>
                <div className="-mr-1 flex items-center gap-0.5">
                  <button
                    type="button"
                    onClick={() =>
                      setSession((current) => ({
                        ...current,
                        isOpen: false,
                        hasDismissed: true,
                        unreadCount: 0,
                      }))
                    }
                    className="rounded-xl p-2 text-[#888888] transition hover:bg-[#F9FAFB] hover:text-[#F58634]"
                    aria-label="Dismiss assistant"
                  >
                    <X size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div
            ref={scrollRef}
            className="chat-scroll-area flex-1 space-y-4 overflow-y-auto bg-[#F9FAFB] px-5 py-5 sm:px-6 sm:py-6"
          >
            <AnimatePresence initial={false}>
              {session.messages.map((message) => (
                <MessageBubble
                  key={message.id}
                  message={message}
                  ctaTitle={config.ctaTitle}
                  ctaButtonLabel={config.ctaButtonLabel}
                  aiPlaceholderDescription={config.aiPlaceholderDescription}
                  onOpenLeadForm={handleOpenLeadForm}
                  onSubmitLead={handleSubmitLead}
                  isSubmittingLead={isSubmittingLead}
                />
              ))}
            </AnimatePresence>

            {isLoadingConfig && (
              <div className="flex items-center gap-2 text-sm text-[#666666]">
                <div className="h-2 w-2 animate-pulse rounded-full bg-[#F58634]" />
                Loading assistant flow...
              </div>
            )}
          </div>

          <div className="bg-[#F9FAFB] px-3 pb-3 pt-2 sm:px-4 sm:pb-4">
            <div className="overflow-hidden rounded-[22px] border border-[#E5E5E5] bg-white">
              <button
                type="button"
                onClick={() => setIsQuickPanelOpen((current) => !current)}
                className="flex w-full items-center justify-between px-5 py-3 text-left sm:px-6"
              >
                <div className="flex items-center gap-3">
                  <p className="font-display text-[14px] font-bold tracking-[0.01em] text-[#303E60]">
                    Quick questions
                  </p>
                  <div className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.01em] text-[#888888]">
                    <Send size={11} className="text-[#F58634]" />
                    Guided flow
                  </div>
                </div>
                <div className="text-[#F58634]">
                  {isQuickPanelOpen ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isQuickPanelOpen && quickActions.length > 0 && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="overflow-hidden bg-white"
                  >
                    <div className="chat-scroll-area grid max-h-60 gap-2 overflow-y-auto px-5 pb-4 pr-4 sm:px-6 sm:pb-5">
                      {quickActions.map((item) => (
                        <QuickActionButton key={item.id} label={item.label} onClick={() => handleQuestionClick(item)} />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
