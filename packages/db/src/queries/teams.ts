import { prisma } from '../client';


export async function getTeamsByHackathon(tenantId: string, hackathonId: string) {
    return prisma.team.findMany({
        where: { tenantId, hackathonId },
        include: {
            members: {
                select: {
                    id: true,
                    userId: true,
                    role: true,
                    joinedAt: true,
                },
            },
            _count: {
                select: {
                    submissions: true,
                },
            },
        },
    });
}

export async function getTeamById(tenantId: string, id: string) {
    return prisma.team.findUnique({
        where: { id, tenantId },
        include: {
            members: true,
            submissions: true,
        },
    });
}

export async function createTeam(
    tenantId: string,
    hackathonId: string,
    name: string,
    creatorUserId: string
) {
    return prisma.team.create({
        data: {
            name,
            hackathon: { connect: { id: hackathonId } },
            tenant: { connect: { id: tenantId } },
            members: {
                create: {
                    userId: creatorUserId,
                    role: 'LEADER',
                    tenant: { connect: { id: tenantId } },
                },
            },
        },
        include: {
            members: true,
        },
    });
}

export async function addTeamMember(
    tenantId: string,
    teamId: string,
    userId: string,
    role: string = 'MEMBER'
) {
    return prisma.teamMember.create({
        data: {
            userId,
            role,
            team: { connect: { id: teamId } },
            tenant: { connect: { id: tenantId } },
        },
    });
}
