
import { useCallback, useEffect, useState } from 'react'
import { getMessages } from '../../../services/chat/chatService.js'
import { sendMessage } from '../../../services/chat/chatService.js'

export function useChat() {
    const [messages, setMessages] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const loadMessages = useCallback(async () => {
        setLoading(true)
        setError(null)

        try {
            const result = await getMessages()
            setMessages(result)
        } catch (err) {
            setError(err)
        } finally {
            setLoading(false)
        }
    }, [])

    const send = useCallback(async (content) => {
        const cleanContent = content.trim()

        if (!cleanContent) return

        setError(null)

        try {
            await sendMessage({ content: cleanContent })
            await loadMessages()
        } catch (err) {
            setError(err)
            throw err
        }
    }, [loadMessages])

    useEffect(() => {
        loadMessages()
    }, [loadMessages])

    return {
        messages,
        loading,
        error,
        refreshMessages: loadMessages,
        send,
    }
}
