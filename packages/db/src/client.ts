import { PrismaClient } from '@prisma/client';

/**
 * Creates a singleton Prisma client instance with connection pooling
 * configured for serverless environments (Supabase pgbouncer).
 *
 * In development, the client is cached on `globalThis` to survive
 * hot module reloads without exhausting database connections.
 *
 * @returns The shared PrismaClient instance.
 */
const createPrismaClient = (): PrismaClient => {
    return new PrismaClient({
        log:
            process.env['NODE_ENV'] === 'development'
                ? ['query', 'error', 'warn']
                : ['error'],
    });
};

/** Global type augmentation for the cached Prisma client. */
const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClient | undefined;
};

/** Singleton Prisma client instance. */
export const prisma: PrismaClient = globalForPrisma.prisma ?? createPrismaClient();

if (process.env['NODE_ENV'] !== 'production') {
    globalForPrisma.prisma = prisma;
}
