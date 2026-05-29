import type { ChatbotConfig, LeadSubmissionPayload } from '../types/chat'
import fallbackConfig from '../data/chatbot-config.json'

const jsonHeaders = {
  'Content-Type': 'application/json',
}

export const fetchChatbotConfig = async (): Promise<ChatbotConfig> => {
  try {
    const response = await fetch('/api/config')
    if (!response.ok) {
      throw new Error(`Config request failed with ${response.status}`)
    }
    return (await response.json()) as ChatbotConfig
  } catch {
    return fallbackConfig as ChatbotConfig
  }
}

export const submitLead = async (payload: LeadSubmissionPayload) => {
  const response = await fetch('/api/submit-lead', {
    method: 'POST',
    headers: jsonHeaders,
    body: JSON.stringify({
      full_name: payload.fullName,
      company_name: payload.companyName,
      work_email: payload.workEmail,
      phone_number: payload.phoneNumber,
      support_type: payload.supportType,
      timeline: payload.timeline,
      project_description: payload.projectDescription,
      source: payload.source,
    }),
  })

  if (!response.ok) {
    throw new Error(`Lead submission failed with ${response.status}`)
  }

  return response.json()
}

export const requestAiReply = async (_message: string) => {
  // Future OpenAI integration entry point:
  // Replace this placeholder with a call to a backend AI route such as /api/chat.
  return {
    enabled: false,
    message: 'AI assistant is not enabled in this version yet.',
  }
}
