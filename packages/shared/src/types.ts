export type Role = 'user' | 'bot';

export interface Message {
    id: string;
    content: string;
    role: Role;
    createdAt: string;
}

export interface ChatResponse {
    message: Message;
}

export interface CreateMessageInput {
    content: string;
}