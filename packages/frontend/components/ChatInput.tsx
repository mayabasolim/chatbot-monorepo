"use client";

import { useState, FormEvent } from 'react';
import styles from './Chat.module.css';

interface ChatInputProps {
    onSendMessage: (text: string) => void;
    isSending: boolean;
}

export function ChatInput({ onSendMessage, isSending }: ChatInputProps) {
    const [text, setText] = useState('');

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!text.trim() || isSending) return;
        onSendMessage(text);
        setText('');
    };

    return (
        <form onSubmit={handleSubmit} className={styles.inputArea}>
            <input
                type="text"
                className={styles.input}
                placeholder={isSending ? "Bot is thinking..." : "Type a message ..."}
                value={text}
                onChange={(e) => setText(e.target.value)}
                disabled={isSending}
            />
            <button
                type="submit"
                className={styles.button}
                disabled={isSending || !text.trim()}
            >
                {isSending ? '...' : 'Send'}
            </button>
        </form>
    );
}