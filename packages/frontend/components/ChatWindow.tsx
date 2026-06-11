// packages/frontend/components/ChatWindow.tsx
"use client";

import { useChat } from '../hooks/useChat';
import { ChatBubble } from './ChatBubble';
import { ChatInput } from './ChatInput';
import styles from './Chat.module.css';

export function ChatWindow() {

    const { messages, isLoading, isError, isBotTyping, sendMessage, scrollRef } = useChat();

    return (
        <div className={styles.chatContainer}>
            {isError && <div className={styles.errorBanner}>⚠️ Connection error with the server.</div>}

            <div className={styles.window} ref={scrollRef}>
                {isLoading ? (
                    <p style={{ textAlign: 'center', color: '#666' }}>Loading history...</p>
                ) : (
                    messages.map((msg) => <ChatBubble key={msg.id} message={msg} />)
                )}

                {isBotTyping && (
                    <div className={`${styles.bubble} ${styles.bot} ${styles.typingLoader}`}>
                        <span>.</span><span>.</span><span>.</span>
                    </div>
                )}
            </div>

            <ChatInput onSendMessage={sendMessage} isSending={isBotTyping} />
        </div>
    );
}