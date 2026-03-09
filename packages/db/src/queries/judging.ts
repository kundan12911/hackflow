import { prisma } from '../client';
import type { Prisma } from '@prisma/client';

/**
 * Get rubrics for a specific hackathon.
 */
export async function getRubrics(tenantId: string, hackathonId: string) {
    return prisma.rubric.findMany({
        where: { tenantId, hackathonId },
        include: {
            criteria: {
                orderBy: { sortOrder: 'asc' },
            },
        },
    });
}

/**
 * Create or update a judge score.
 */
export async function submitScore(
    tenantId: string,
    data: {
        submissionId: string;
        criterionId: string;
        judgeUserId: string;
        score: number;
        comment?: string;
    }
) {
    const { submissionId, criterionId, judgeUserId, score, comment } = data;

    return prisma.judgeScore.upsert({
        where: {
            submissionId_criterionId_judgeUserId: {
                submissionId,
                criterionId,
                judgeUserId,
            },
        },
        update: {
            score,
            comment,
        },
        create: {
            tenantId,
            submissionId,
            criterionId,
            judgeUserId,
            score,
            comment,
        },
    });
}

/**
 * Get scores for a submission.
 */
export async function getSubmissionScores(tenantId: string, submissionId: string) {
    return prisma.judgeScore.findMany({
        where: { tenantId, submissionId },
        include: {
            criterion: true,
        },
    });
}

/**
 * Get all scores for a hackathon for rankings.
 */
export async function getHackathonRankings(tenantId: string, hackathonId: string) {
    const submissions = await prisma.submission.findMany({
        where: { tenantId, hackathonId },
        include: {
            team: true,
            judgeScores: {
                include: {
                    criterion: true,
                },
            },
        },
    });

    return submissions.map((sub) => {
        const totalScore = sub.judgeScores.reduce((acc, curr) => acc + curr.score * curr.criterion.weight, 0);
        return {
            ...sub,
            totalScore,
        };
    }).sort((a, b) => b.totalScore - a.totalScore);
}
