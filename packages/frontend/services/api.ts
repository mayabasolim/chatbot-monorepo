import { Message } from '@chatbot/shared';

const API_BASE_URL = 'http://localhost:3001/api';

export async function fetchMessages(): Promise<Message[]> {
    const response = await fetch(`${API_BASE_URL}/messages`);
    if (!response.ok) {
        throw new Error('Failed to fetch message history');
    }
    return response.json();
}

export async function sendMessage(content: string): Promise<{ message: Message }> {
    const response = await fetch(`${API_BASE_URL}/messages`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content }),
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to send message');
    }
    return response.json();
}