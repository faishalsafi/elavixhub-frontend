import { useState, useRef, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

const API_URL  = import.meta.env.VITE_CHATBOT_API_URL || 'http://localhost:8001/chat'
const BOT_NAME = 'HiElavix'
const GRADIENT = 'linear-gradient(135deg, #2563eb 0%, #7c3aed 50%, #dc2626 100%)'

function TypingDots() {
  return (
    <div className="flex items-end gap-1.5 ml-8">
      <div className="flex gap-1 bg-white border border-slate-200 rounded-xl rounded-bl-sm px-3 py-2.5">
        {[0, 1, 2].map(i => (
          <span key={i} className="w-1.5 h-1.5 rounded-full bg-slate-300 animate-bounce"
            style={{ animationDelay: `${i * 0.15}s`, animationDuration: '0.9s' }} />
        ))}
      </div>
    </div>
  )
}

function BotMessage({ text }) {
  // Render **bold** and newlines
  const lines = text.split('\n')
  return (
    <div className="flex items-end gap-2">
      <div className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold text-white"
        style={{ background: GRADIENT }}>H</div>
      <div className="max-w-[85%] bg-white border border-slate-200 rounded-xl rounded-bl-sm px-3 py-2.5 text-xs text-slate-800 leading-relaxed">
        {lines.map((line, i) => (
          <span key={i}>
            {line.split(/(\*\*[^*]+\*\*)/g).map((part, j) =>
              part.startsWith('**') && part.endsWith('**')
                ? <strong key={j} className="font-semibold">{part.slice(2, -2)}</strong>
                : part
            )}
            {i < lines.length - 1 && <br />}
          </span>
        ))}
      </div>
    </div>
  )
}

function UserMessage({ text }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[85%] text-white rounded-xl rounded-br-sm px-3 py-2.5 text-xs leading-relaxed"
        style={{ background: GRADIENT }}>{text}</div>
    </div>
  )
}

export default function HiElavixChat() {
  const { user }                  = useAuth()
  const [open, setOpen]           = useState(false)
  const [input, setInput]         = useState('')
  const [loading, setLoading]     = useState(false)
  const [messages, setMessages]   = useState([
    { role: 'bot', text: `Hi ${user?.name?.split(' ')[0] || 'there'}! I'm **${BOT_NAME}** 👋\nI can help you with any feature in elavixHub. What would you like to know?` }
  ])
  const messagesEndRef = useRef(null)
  const inputRef       = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 100)
  }, [open])

  async function sendMessage() {
    const msg = input.trim()
    if (!msg || loading) return

    setInput('')
    setMessages(prev => [...prev, { role: 'user', text: msg }])
    setLoading(true)

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg }),
      })
      if (!res.ok) throw new Error()
      const data = await res.json()
      setMessages(prev => [...prev, { role: 'bot', text: data.reply }])
    } catch {
      setMessages(prev => [...prev, {
        role: 'bot',
        text: "Sorry, I'm having trouble connecting right now. Please try again in a moment."
      }])
    } finally {
      setLoading(false)
    }
  }

  const QUICK_QUESTIONS = [
    'How do I create a project?',
    'How do I assign a task?',
    'How does Kanban work?',
  ]

  return (
    <>
      {/* Trigger */}
      <button
        onClick={() => setOpen(o => !o)}
        title={`Chat with ${BOT_NAME}`}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110"
        style={{ background: GRADIENT }}
      >
        {open
          ? <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
          : <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/></svg>
        }
      </button>

      {/* Chat window */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-80 h-[480px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200"
          style={{ animation: 'slideUp .2s ease' }}>
          <style>{`@keyframes slideUp { from { opacity:0; transform:translateY(12px) scale(.97) } to { opacity:1; transform:translateY(0) scale(1) } }`}</style>

          {/* Header */}
          <div className="px-4 py-3 flex items-center justify-between flex-shrink-0" style={{ background: GRADIENT }}>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/25 flex items-center justify-center text-white font-bold text-sm">H</div>
              <div>
                <p className="text-sm font-semibold text-white">{BOT_NAME}</p>
                <p className="text-xs text-white/75">elavixHub guide · online</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/80 hover:text-white text-lg leading-none">✕</button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-slate-50">
            {messages.map((m, i) =>
              m.role === 'bot'
                ? <BotMessage key={i} text={m.text} />
                : <UserMessage key={i} text={m.text} />
            )}
            {loading && <TypingDots />}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick questions — shown only when 1 message (welcome) */}
          {messages.length === 1 && (
            <div className="px-3 pb-2 bg-slate-50 flex gap-1.5 flex-wrap">
              {QUICK_QUESTIONS.map(q => (
                <button key={q} onClick={() => { setInput(q); setTimeout(() => inputRef.current?.focus(), 50) }}
                  className="text-xs bg-white border border-slate-200 text-slate-600 px-2.5 py-1 rounded-full hover:border-blue-400 hover:text-blue-600 transition-colors">
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="flex gap-2 p-3 bg-white border-t border-slate-100 flex-shrink-0">
            <input
              ref={inputRef}
              className="flex-1 text-xs px-3 py-2 border border-slate-200 rounded-lg bg-slate-50 focus:outline-none focus:border-blue-500 focus:bg-white transition-colors"
              placeholder="Ask about any feature..."
              value={input}
              maxLength={500}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
              disabled={loading}
            />
            <button
              onClick={sendMessage}
              disabled={loading || !input.trim()}
              className="px-3 py-2 rounded-lg text-xs font-semibold text-white disabled:opacity-50 transition-opacity hover:opacity-90"
              style={{ background: GRADIENT }}
            >
              {loading ? '...' : 'Send'}
            </button>
          </div>
        </div>
      )}
    </>
  )
}
