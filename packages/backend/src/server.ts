import express from 'express';
import cors from 'cors';
import chatRoutes from './routes/chatRoutes';
import { seedDatabase } from './data/seed';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

seedDatabase();

app.use('/api', chatRoutes);

app.listen(PORT, () => {
    console.log(`Backend d'architecture Sénior démarré sur http://localhost:${PORT}`);
});