import * as dotenv from 'dotenv';
import path from 'path';

// Force load .env from root
dotenv.config({ path: path.join(__dirname, '../../.env') });

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Seeding database...');

    // 1. Create Demo Tenant
    const tenant = await prisma.tenant.upsert({
        where: { slug: 'demo' },
        update: {},
        create: {
            name: 'HackFlow Demo',
            slug: 'demo',
            clerkOrgId: 'org_demo_123', // Placeholder
        },
    });

    console.log(`✅ Tenant created: ${tenant.name} (${tenant.slug})`);

    // 2. Create Demo Hackathon
    const hackathon = await prisma.hackathon.upsert({
        where: { id: 'demo-hackathon-id' }, // We use a hardcoded id for idempotency
        update: {},
        create: {
            id: 'demo-hackathon-id',
            tenantId: tenant.id,
            title: 'HackFlow Global 2026',
            description: 'The premier global hackathon for building AI-powered SaaS platforms. Join thousands of builders worldwide!',
            startDate: new Date('2026-06-01'),
            endDate: new Date('2026-06-03'),
            registrationDeadline: new Date('2026-05-25'),
            status: 'PUBLISHED',
        },
    });

    console.log(`✅ Hackathon created: ${hackathon.title}`);

    // 3. Create a Rubric for Judging
    const rubric = await prisma.rubric.create({
        data: {
            tenantId: tenant.id,
            hackathonId: hackathon.id,
            name: 'Standard Evaluation Rubric',
            criteria: {
                create: [
                    { label: 'Innovation', description: 'How unique and creative is the idea?', maxScore: 10, weight: 1.0, tenantId: tenant.id },
                    { label: 'Technical Execution', description: 'How well is the project built?', maxScore: 10, weight: 1.5, tenantId: tenant.id },
                    { label: 'Design & UX', description: 'Is the interface intuitive and beautiful?', maxScore: 10, weight: 0.8, tenantId: tenant.id },
                    { label: 'Business Value', description: 'Does this solve a real market problem?', maxScore: 10, weight: 1.2, tenantId: tenant.id },
                ]
            }
        }
    });

    console.log(`✅ Rubric created: ${rubric.name}`);

    console.log('🚀 Seeding complete!');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
