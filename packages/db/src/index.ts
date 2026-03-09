export { prisma } from './client';
export type { PrismaClient } from '@prisma/client';

// Re-export all generated Prisma types for use across the monorepo
export {
    Prisma,
} from '@prisma/client';

export type {
    Tenant,
    Hackathon,
    Track,
    Registration,
    Team,
    TeamMember,
    Submission,
    JudgeScore,
    Rubric,
    RubricCriterion,
    EmailCampaign,
    EmailLog,
    Notification,
    LabConfig,
    AuditLog,
} from '@prisma/client';

export * as db from './queries';
