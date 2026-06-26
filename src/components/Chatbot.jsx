import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getResponse } from '../data/chatbot.js'
import { WHATSAPP_URL } from '../data/courses.js'

const WELCOME = {
  id: 'welcome',
  sender: 'bot',
  text:
    "👋 Hello! I'm the Gweru VTC Assistant.\n\n" +
    "I can help you with:\n• Courses & fees\n• How to apply\n• Location & contact\n• Working hours\n\nWhat would you like to know?",
}

const QUICK_REPLIES = [
  'What courses do you offer?',
  'How much are the fees?',
  'How do I apply?',
  'Where are you located?',
  'Working hours?',
]

export default function Chatbot() {
  const [open, setOpen]         = useState(false)
  const [messages, setMessages] = useState([WELCOME])
  const [input, setInput]       = useState('')
  const [typing, setTyping]     = useState(false)
  const [unread, setUnread]     = useState(1)
  const bottomRef               = useRef(null)
  const inputRef                = useRef(null)

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  // Focus input when chat opens
  useEffect(() => {
    if (open) {
      setUnread(0)
      setTimeout(() => inputRef.current?.focus(), 300)
    }
  }, [open])

  const sendMessage = (text) => {
    const userText = (text || input).trim()
    if (!userText) return

    const userMsg = { id: Date.now(), sender: 'user', text: userText }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setTyping(true)

    // Simulate typing delay (400–900 ms)
    const delay = 400 + Math.random() * 500
    setTimeout(() => {
      const botText = getResponse(userText)
      setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'bot', text: botText }])
      setTyping(false)
    }, delay)
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <>
      {/* ── Chat Window ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0,  scale: 1    }}
            exit ={{ opacity: 0, y: 20,  scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden"
            style={{ maxHeight: '520px' }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#006B3F] to-[#004d2d] px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#F4C300] flex items-center justify-center text-gray-900 font-bold text-sm">
                  VTC
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Gweru VTC Assistant</p>
                  <p className="text-green-200 text-xs flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-300 inline-block animate-pulse" />
                    Online now
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-white/70 hover:text-white text-xl leading-none transition-colors"
                aria-label="Close chat"
              >
                ✕
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50" style={{ minHeight: 0 }}>
              {messages.map(msg => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.sender === 'bot' && (
                    <div className="w-7 h-7 rounded-full bg-[#006B3F] flex items-center justify-center text-white text-xs font-bold mr-2 mt-1 flex-shrink-0">
                      V
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm whitespace-pre-line leading-relaxed shadow-sm ${
                      msg.sender === 'user'
                        ? 'bg-[#006B3F] text-white rounded-br-sm'
                        : 'bg-white text-gray-800 rounded-bl-sm border border-gray-100'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {typing && (
                <div className="flex justify-start">
                  <div className="w-7 h-7 rounded-full bg-[#006B3F] flex items-center justify-center text-white text-xs font-bold mr-2 flex-shrink-0">
                    V
                  </div>
                  <div className="bg-white border border-gray-100 px-4 py-3 rounded-2xl rounded-bl-sm shadow-sm flex items-center gap-1">
                    <span className="typing-dot w-2 h-2 rounded-full bg-gray-400" />
                    <span className="typing-dot w-2 h-2 rounded-full bg-gray-400" />
                    <span className="typing-dot w-2 h-2 rounded-full bg-gray-400" />
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick Replies */}
            <div className="px-3 py-2 bg-white border-t border-gray-100 flex gap-1.5 overflow-x-auto">
              {QUICK_REPLIES.map(qr => (
                <button
                  key={qr}
                  onClick={() => sendMessage(qr)}
                  className="flex-shrink-0 text-xs bg-green-50 text-[#006B3F] border border-green-100 px-2.5 py-1 rounded-full hover:bg-green-100 transition-colors"
                >
                  {qr}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 bg-white border-t border-gray-100 flex gap-2">
              <input
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Type your question..."
                className="flex-1 px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#006B3F] focus:border-transparent"
              />
              <button
                onClick={() => sendMessage()}
                disabled={!input.trim()}
                className="w-9 h-9 rounded-xl bg-[#006B3F] text-white flex items-center justify-center hover:bg-[#004d2d] disabled:opacity-40 disabled:cursor-not-allowed transition-all flex-shrink-0"
                aria-label="Send message"
              >
                ➤
              </button>
            </div>

            {/* WhatsApp fallback */}
            <div className="px-4 py-2.5 bg-gray-50 border-t border-gray-100 text-center">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#25D366] font-semibold hover:underline"
              >
                💬 Chat directly on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Floating Toggle Button ── */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Open chat assistant"
        className="fixed bottom-6 right-4 sm:right-6 z-50 w-14 h-14 rounded-full bg-[#006B3F] text-white shadow-2xl hover:bg-[#004d2d] transition-all flex items-center justify-center animate-chat-bounce"
      >
        {open ? (
          <span className="text-xl">✕</span>
        ) : (
          <>
            <span className="text-2xl">💬</span>
            {unread > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#CE1126] rounded-full text-xs font-bold flex items-center justify-center">
                {unread}
              </span>
            )}
          </>
        )}
      </button>
    </>
  )
}
