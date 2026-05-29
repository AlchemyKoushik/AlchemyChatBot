export interface QuestionAnswer {
  id: string
  label: string
  question: string
  answer: string
}

export interface ChatbotConfig {
  greeting: string
  ctaTitle: string
  ctaButtonLabel: string
  successMessage: string
  leadPrompt: string
  aiPlaceholderTitle: string
  aiPlaceholderDescription: string
  questions: QuestionAnswer[]
}

export interface LeadFormValues {
  fullName: string
  companyName: string
  workEmail: string
  phoneNumber: string
  supportType: string
  timeline: string
  projectDescription: string
}

export interface LeadSubmissionPayload extends LeadFormValues {
  source: string
}
