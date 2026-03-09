import { createTRPCClient, httpBatchLink } from '@trpc/client';
import superjson from 'superjson';
import type { AppRouter } from '@hackflow/api';

/**
 * Vanilla tRPC client for server-side usage and non-React contexts.
 * Points at the standalone tRPC API server.
 */
export const trpc = createTRPCClient<AppRouter>({
    links: [
        httpBatchLink({
            url: process.env['NEXT_PUBLIC_API_URL'] ?? 'http://localhost:4000',
            transformer: superjson,
            headers() {
                return {
                    // Auth headers are injected by Clerk's session middleware
                };
            },
        }),
    ],
});
