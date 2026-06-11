"use client";

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState, ReactNode } from 'react';

export function QueryProvider({ children }: { children: ReactNode }) {
    const [queryClient] = useState(() => new QueryClient(
        //     {
        //     defaultOptions: {
        //         queries: {
        //             refetchOnWindowFocus: false, // Évite de re-fetcher dès qu'on change d'onglet
        //             retry: 1, // En cas d'échec, on ne réessaye qu'une seule fois
        //         },
        //     },
        // }
    ));

    return (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    );
}