/**
 * Application-wide role definitions.
 * Stored in Clerk organization membership publicMetadata.
 */
export const APP_ROLES = [
    'SUPER_ADMIN',
    'TENANT_ADMIN',
    'ORGANIZER',
    'JUDGE',
    'MENTOR',
    'PARTICIPANT',
] as const;

/** Union type of all valid application roles. */
export type AppRole = (typeof APP_ROLES)[number];

/**
 * Roles that grant organizer-level access.
 * Used in procedure guards to check elevated privileges.
 */
export const ORGANIZER_ROLES: readonly AppRole[] = [
    'SUPER_ADMIN',
    'TENANT_ADMIN',
    'ORGANIZER',
] as const;

/**
 * Roles that grant judge-level access.
 */
export const JUDGE_ROLES: readonly AppRole[] = [
    'SUPER_ADMIN',
    'TENANT_ADMIN',
    'ORGANIZER',
    'JUDGE',
] as const;

/** Hackathon lifecycle statuses. */
export const HACKATHON_STATUSES = [
    'DRAFT',
    'PUBLISHED',
    'REGISTRATION_OPEN',
    'IN_PROGRESS',
    'JUDGING',
    'COMPLETED',
    'ARCHIVED',
] as const;

export type HackathonStatus = (typeof HACKATHON_STATUSES)[number];

/** Registration statuses for participants. */
export const REGISTRATION_STATUSES = [
    'PENDING',
    'APPROVED',
    'REJECTED',
    'WAITLISTED',
    'CANCELLED',
] as const;

export type RegistrationStatus = (typeof REGISTRATION_STATUSES)[number];

/** Submission statuses. */
export const SUBMISSION_STATUSES = [
    'DRAFT',
    'SUBMITTED',
    'UNDER_REVIEW',
    'SCORED',
    'DISQUALIFIED',
] as const;

export type SubmissionStatus = (typeof SUBMISSION_STATUSES)[number];

/** Tenant plan tiers. */
export const PLAN_TIERS = ['FREE', 'PRO', 'ENTERPRISE'] as const;

export type PlanTier = (typeof PLAN_TIERS)[number];

/** Notification types. */
export const NOTIFICATION_TYPES = [
    'HACKATHON_UPDATE',
    'TEAM_INVITE',
    'SUBMISSION_SCORED',
    'REGISTRATION_STATUS',
    'SYSTEM',
] as const;

export type NotificationType = (typeof NOTIFICATION_TYPES)[number];

/** Email delivery statuses. */
export const EMAIL_STATUSES = ['PENDING', 'SENT', 'DELIVERED', 'BOUNCED', 'FAILED'] as const;

export type EmailStatus = (typeof EMAIL_STATUSES)[number];

/** Team member roles within a team. */
export const TEAM_ROLES = ['LEADER', 'MEMBER'] as const;

export type TeamRole = (typeof TEAM_ROLES)[number];
