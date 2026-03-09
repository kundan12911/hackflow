import { createClerkClient } from '@clerk/backend';
import type { AppRole } from '@hackflow/types';
import { appRoleSchema } from '@hackflow/types';

const clerkClient = createClerkClient({
    secretKey: process.env['CLERK_SECRET_KEY'] ?? '',
});

/**
 * Resolves the user's application role from their Clerk organization membership.
 *
 * The role is stored in the organization membership's `publicMetadata.role` field.
 * If no role is found or the value is invalid, defaults to `'PARTICIPANT'`.
 *
 * @param userId - The Clerk user ID.
 * @param orgId - The Clerk organization ID.
 * @returns The resolved application role.
 */
export async function resolveUserRole(userId: string, orgId: string): Promise<AppRole> {
    try {
        const memberships =
            await clerkClient.organizations.getOrganizationMembershipList({
                organizationId: orgId,
            });

        const membership = memberships.data.find(
            (m) => m.publicUserData?.userId === userId,
        );

        if (!membership) {
            return 'PARTICIPANT';
        }

        const rawRole = (membership.publicMetadata as Record<string, unknown>)?.['role'];
        const parsed = appRoleSchema.safeParse(rawRole);

        return parsed.success ? parsed.data : 'PARTICIPANT';
    } catch {
        return 'PARTICIPANT';
    }
}

/**
 * Checks whether a given role has at least the required privilege level.
 *
 * @param userRole - The user's current role.
 * @param requiredRoles - Array of roles that grant access.
 * @returns `true` if the user's role is in the required roles array.
 */
export function hasRole(userRole: AppRole | null, requiredRoles: readonly AppRole[]): boolean {
    if (!userRole) return false;
    return requiredRoles.includes(userRole);
}
