import db from '../config/database';
import initialResponses from '../data/responses.json';

export function seedDatabase() {
    db.exec('DELETE FROM bot_responses');

    const insertResponse = db.prepare(`
    INSERT INTO bot_responses (keywords, response) 
    VALUES (?, ?)
  `);

    const runTransaction = db.transaction((data) => {
        for (const item of data) {
            insertResponse.run(
                JSON.stringify(item.keywords),
                item.response
            );
        }
    });

    runTransaction(initialResponses);
}