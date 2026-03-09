import * as dotenv from 'dotenv';
import path from 'path';

// Force load .env from root
dotenv.config({ path: path.join(__dirname, '../../../.env') });

import { createHTTPServer } from '@trpc/server/adapters/standalone';
import cors from 'cors';
import { appRouter } from './routers';
import { createContext } from './context';

const PORT = parseInt(process.env['API_PORT'] ?? '4000', 10);

/**
 * Standalone tRPC HTTP server.
 * Handles CORS for cross-origin requests from the Next.js frontend.
 */
const server = createHTTPServer({
    router: appRouter,
    createContext,
    middleware: cors({
        origin: process.env['NODE_ENV'] === 'production'
            ? [`https://*.${process.env['APP_DOMAIN'] ?? 'hackflow.dev'}`]
            : ['http://localhost:3000'],
        credentials: true,
    }),
});

server.listen(PORT);
console.log(`🚀 tRPC API server listening on http://localhost:${PORT}`);

export type { AppRouter } from './routers';
export type { Context } from './context';
