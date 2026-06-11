import { Request, Response } from 'express';
import { ChatService } from '../services/chatService';
import { Message } from '@chatbot/shared';
import { v4 as uuidv4 } from 'uuid';
import db from '../config/database';

const chatService = new ChatService();

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

async function simulateDatabaseCrashIfRequested(messageContent: string): Promise<void> {
    if (messageContent.trim().toLowerCase() === 'crash') {
        await delay(1000);
        throw new Error("💥 [SIMULATION ERROR] Database connection lost during transaction execution.");
    }
}

export const getMessages = (req: Request, res: Response) => {
    try {
        const messages = chatService.getAllMessages();
        return res.status(200).json(messages);
    } catch (error) {
        return res.status(500).json({ error: 'Erreur lors de la récupération des messages' });
    }
};

export const createMessage = async (req: Request, res: Response) => {
    const { content } = req.body;

    if (!content || typeof content !== 'string' || content.trim() === '') {
        return res.status(400).json({ error: 'Le contenu du message est requis' });
    }

    const runChatFlowInTransaction = db.transaction((userMsg: Message, botMsg: Message) => {
        chatService.saveMessage(userMsg);
        chatService.saveMessage(botMsg);
    });

    try {
        const userMessage: Message = {
            id: uuidv4(),
            content: content.trim(),
            role: 'user',
            createdAt: new Date().toISOString()
        };

        // 💡 SIMULATION LAYER: Trigger a deliberate failure if the keyword is "crash"
        await simulateDatabaseCrashIfRequested(userMessage.content);

        const botContent = chatService.generateBotResponse(userMessage.content);

        await delay(1500);

        const botMessage: Message = {
            id: uuidv4(),
            content: botContent,
            role: 'bot',
            createdAt: new Date().toISOString()
        };

        runChatFlowInTransaction(userMessage, botMessage);

        return res.status(201).json({ message: botMessage });

    } catch (error) {
        console.error("[BACKEND EXPECTED ERROR] :", error);
        return res.status(500).json({ error: 'Technical error processing message.' });
    }
};