import { useEffect, useState } from 'react'

interface TypingTextProps {
  text: string
  speed?: number
}

export function TypingText({ text, speed = 8 }: TypingTextProps) {
  const [visibleText, setVisibleText] = useState('')

  useEffect(() => {
    let frame = 0
    setVisibleText('')

    const interval = window.setInterval(() => {
      frame += 1
      setVisibleText(text.slice(0, frame))
      if (frame >= text.length) {
        window.clearInterval(interval)
      }
    }, speed)

    return () => window.clearInterval(interval)
  }, [text, speed])

  return <span className="whitespace-pre-line">{visibleText}</span>
}
