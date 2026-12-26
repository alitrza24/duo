
import { useState } from 'react'
import { useChat } from './hooks/useChat.js'

function ChatPage() {
  const { messages, loading, error, refreshMessages, send } = useChat()
  const [content, setContent] = useState('')
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState('')

  async function handleSend(event) {
    event.preventDefault()

    if (!content.trim() || sending) return

    setSending(true)
    setSendError('')

    try {
      await send(content)
      setContent('')
    } catch {
      setSendError('ارسال پیام انجام نشد. دوباره تلاش کن.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="welcome-section">
      <h1>گفت‌وگوی دونفره 💬</h1>

      {loading && <p>در حال دریافت پیام‌ها...</p>}

      {error && (
        <div>
          <p>دریافت پیام‌ها با مشکل مواجه شد.</p>
          <button onClick={refreshMessages}>تلاش دوباره</button>
        </div>
      )}

      {!loading && !error && (
        <div>
          {messages.length === 0 ? (
            <p>هنوز پیامی وجود ندارد. اولین پیام را بفرستید!</p>
          ) : (
            <div>
              {messages.map((message) => (
                <article key={message.id}>
                  <strong>{message.sender_name || 'کاربر'}</strong>
                  <p>{message.content}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {sendError && <p role="alert">{sendError}</p>}

      <form onSubmit={handleSend}>
        <input
          type="text"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="پیامت رو بنویس..."
          maxLength={10000}
          disabled={sending}
        />

        <button type="submit" disabled={sending || !content.trim()}>
          {sending ? 'در حال ارسال...' : 'ارسال'}
        </button>
      </form>
    </section>
  )
}

export default ChatPage
