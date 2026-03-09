import { prisma } from '../client';
import type { Prisma } from '@prisma/client';

export async function getSubmissionById(tenantId: string, id: string) {
    return prisma.submission.findUnique({
        where: { id, tenantId },
        include: {
            team: {
                include: { members: true },
            },
            track: true,
            judgeScores: true,
        },
    });
}

export async function getSubmissionsByHackathon(tenantId: string, hackathonId: string) {
    return prisma.submission.findMany({
        where: { tenantId, hackathonId },
        orderBy: { submittedAt: 'desc' },
        include: {
            team: true,
            track: true,
            _count: {
                select: { judgeScores: true },
            },
        },
    });
}

export async function createSubmission(
    tenantId: string,
    hackathonId: string,
    teamId: string,
    data: Omit<Pick<Prisma.SubmissionCreateInput, 'title' | 'description' | 'repoUrl' | 'demoUrl' | 'videoUrl'>, 'trackId'> & { trackId?: string }
) {
    const { trackId, ...rest } = data;
    return prisma.submission.create({
        data: {
            ...rest,
            team: { connect: { id: teamId } },
            hackathon: { connect: { id: hackathonId } },
            tenant: { connect: { id: tenantId } },
            ...(trackId && { track: { connect: { id: trackId } } }),
        },
    });
}

export async function updateSubmission(
    tenantId: string,
    id: string,
    data: Prisma.SubmissionUpdateInput
) {
    return prisma.submission.update({
        where: { id, tenantId },
        data,
    });
}
