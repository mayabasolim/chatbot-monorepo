"use client";

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef } from 'react';
import { fetchMessages, sendMessage } from '../services/api';
import { Message } from '@chatbot/shared';

// ==========================================
// TYPES & CONSTANTES (Isolés de la logique)
// ==========================================
interface MutationContext {
    previousMessages: Message[] | undefined;
    optimisticId: string;
}

const WELCOME_MESSAGE: Message = {
    id: 'welcome-message',
    role: 'bot',
    content: "👋 Hi! I'm your AI assistant. How can I help you today? ",
    createdAt: new Date().toISOString()
};

// ==========================================
// HOOK PRINCIPAL
// ==========================================
export function useChat() {
    const scrollRef = useRef<HTMLDivElement>(null);
    const queryClient = useQueryClient();

    // 1. Récupération de l'historique depuis le serveur
    const { data: serverMessages = [], isLoading, isError } = useQuery<Message[]>({
        queryKey: ['messages'],
        queryFn: fetchMessages,
    });

    // 2. Gestion de l'envoi de message (Mutation)
    const chatMutation = useMutation<{ message: Message }, Error, string, MutationContext>({
        mutationFn: sendMessage,

        // Déclenché au clic sur envoyer
        onMutate: async (newText) => {
            await queryClient.cancelQueries({ queryKey: ['messages'] });
            const previousMessages = queryClient.getQueryData<Message[]>(['messages']);
            const optimisticId = `optimistic-${Date.now()}`;

            // Injection du message utilisateur temporaire dans le cache
            queryClient.setQueryData<Message[]>(['messages'], (old) => [
                ...(old || []),
                { id: optimisticId, content: newText.trim(), role: 'user', createdAt: new Date().toISOString() }
            ]);

            return { previousMessages, optimisticId };
        },

        // En cas de succès, on synchronise avec la BDD
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['messages'] });
        },

        // En cas d'erreur (ex: mot-clé 'crash'), on modifie le message localement
        onError: (err, newText, context) => {
            if (!context?.optimisticId) return;
            queryClient.setQueryData<Message[]>(['messages'], (old) =>
                old?.map((msg) => msg.id === context.optimisticId ? { ...msg, content: `⚠️ ${msg.content}` } : msg)
            );
        },
    });

    // 3. Effet de Scroll Automatique
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [serverMessages, chatMutation.isPending]);

    // 4. Construction des données finales pour l'UI
    const messages = serverMessages.length === 0
        ? [WELCOME_MESSAGE]
        : [WELCOME_MESSAGE, ...serverMessages];

    return {
        messages,
        isLoading,
        isError: isError || chatMutation.isError,
        isBotTyping: chatMutation.isPending,
        sendMessage: chatMutation.mutate,
        scrollRef,
    };
}