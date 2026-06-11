import db from '../config/database';
import { Message } from '@chatbot/shared';

export class ChatService {
    public getAllMessages(): Message[] {
        const stmt = db.prepare('SELECT * FROM messages ORDER BY createdAt ASC');
        return stmt.all() as Message[];
    }

    public saveMessage(message: Message): void {
        const stmt = db.prepare(`
      INSERT INTO messages (id, content, role, createdAt) 
      VALUES (?, ?, ?, ?)
    `);
        stmt.run(message.id, message.content, message.role, message.createdAt);
    }

    public generateBotResponse(userContent: string): string {
        const normalized = userContent.toLowerCase().trim();

        const stmt = db.prepare('SELECT keywords, response FROM bot_responses');
        const rows = stmt.all() as { keywords: string; response: string }[];

        for (const row of rows) {
            const keywordsArray: string[] = JSON.parse(row.keywords);

            const match = keywordsArray.some(keyword => normalized.includes(keyword.toLowerCase()));

            if (match) {
                return row.response;
            }
        }

        return "I'm sorry, I couldn't find a match for that. Please try using other keywords ";
    }
}