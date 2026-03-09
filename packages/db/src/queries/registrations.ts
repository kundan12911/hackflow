import { prisma } from '../client';

export async function getRegistration(tenantId: string, hackathonId: string, userId: string) {
    return prisma.registration.findUnique({
        where: {
            hackathonId_userId: {
                hackathonId,
                userId,
            },
        },
    });
}

export async function getRegistrationsByHackathon(tenantId: string, hackathonId: string) {
    return prisma.registration.findMany({
        where: { tenantId, hackathonId },
        orderBy: { createdAt: 'desc' },
    });
}

export async function registerParticipant(
    tenantId: string,
    hackathonId: string,
    userId: string
) {
    return prisma.registration.upsert({
        where: {
            hackathonId_userId: {
                hackathonId,
                userId,
            },
        },
        update: {},
        create: {
            userId,
            status: 'PENDING',
            hackathon: { connect: { id: hackathonId } },
            tenant: { connect: { id: tenantId } },
        },
    });
}

export async function updateRegistrationStatus(
    tenantId: string,
    registrationId: string,
    status: string
) {
    return prisma.registration.update({
        where: { id: registrationId, tenantId },
        data: { status },
    });
}
