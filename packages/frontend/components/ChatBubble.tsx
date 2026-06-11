import { Message } from '@chatbot/shared';
import styles from './Chat.module.css';

interface ChatBubbleProps {
    message: Message;
}

export function ChatBubble({ message }: ChatBubbleProps) {
    const isBot = message.role === 'bot';

    return (
        <div className={`${styles.bubble} ${isBot ? styles.bot : styles.user}`}>
            {message.content}
            <div style={{ fontSize: '0.7rem', marginTop: '4px', opacity: 0.7 }}>
                {new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
        </div>
    );
}