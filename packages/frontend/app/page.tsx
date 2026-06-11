import { ChatWindow } from '../components/ChatWindow';
import styles from './page.module.css';

export default function Home() {
    return (
        <main className={styles.main}>
            <header className={styles.header}>
                <h1>Support Chatbot <span className={styles.badge}>MVP</span></h1>
                <p>Built with Next.js 15, React 19 & Express</p>
            </header>

            <ChatWindow />

            <footer className={styles.footer}>
                Fullstack Technical Demo • Monorepo Architecture
            </footer>
        </main>
    );
}