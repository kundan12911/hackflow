import { prisma } from '../client';
import type { Prisma } from '@prisma/client';

export async function getHackathonsByTenant(tenantId: string) {
    return prisma.hackathon.findMany({
        where: { tenantId },
        orderBy: { startDate: 'desc' },
        include: {
            _count: {
                select: {
                    registrations: true,
                    teams: true,
                    submissions: true,
                },
            },
        },
    });
}

export async function getHackathonById(tenantId: string, id: string) {
    return prisma.hackathon.findUnique({
        where: { id },
        include: {
            tracks: true,
        },
    });
}

export async function createHackathon(
    tenantId: string,
    data: Omit<Prisma.HackathonCreateInput, 'tenant' | 'id' | 'createdAt' | 'updatedAt' | 'tracks' | 'registrations' | 'teams' | 'submissions' | 'rubrics' | 'emailCampaigns' | 'labConfigs'>
) {
    return prisma.hackathon.create({
        data: {
            ...data,
            tenant: { connect: { id: tenantId } },
        },
    });
}

export async function updateHackathon(
    tenantId: string,
    id: string,
    data: Prisma.HackathonUpdateInput
) {
    return prisma.hackathon.update({
        where: { id, tenantId },
        data,
    });
}

export async function deleteHackathon(tenantId: string, id: string) {
    return prisma.hackathon.delete({
        where: { id, tenantId },
    });
}
