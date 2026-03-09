'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { trpcReact } from '@/lib/trpc-provider';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ShieldCheck, Star, Users } from 'lucide-react';

export default function JudgingPage() {
    const { slug } = useParams();
    const tenantSlug = typeof slug === 'string' ? slug : '';

    const { data: hackathons } = trpcReact.hackathon.list.useQuery({ limit: 1 });
    const activeHackathon = hackathons?.hackathons[0];

    const { data: submissions, isLoading: submissionsLoading } = trpcReact.submission.list.useQuery(
        { hackathonId: activeHackathon?.id ?? '' },
        { enabled: !!activeHackathon }
    );

    const { data: rankings, isLoading: rankingsLoading } = trpcReact.judge.getRankings.useQuery(
        { hackathonId: activeHackathon?.id ?? '' },
        { enabled: !!activeHackathon }
    );

    if (submissionsLoading || rankingsLoading) {
        return <Skeleton className="h-[400px] w-full" />;
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Judging Portal</h1>
                    <p className="text-muted-foreground">Manage rubrics, evaluate projects, and view live rankings.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="gap-2">
                        <Users className="h-4 w-4" />
                        Manage Judges
                    </Button>
                    <Button className="gap-2">
                        <Star className="h-4 w-4" />
                        Finalize Results
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle>Evaluation Queue</CardTitle>
                        <CardDescription>Select a project to begin scoring based on the hackathon rubric.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Project</TableHead>
                                    <TableHead>Team</TableHead>
                                    <TableHead>Scores</TableHead>
                                    <TableHead className="text-right">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {submissions?.map((sub) => (
                                    <TableRow key={sub.id}>
                                        <TableCell className="font-medium">{sub.title}</TableCell>
                                        <TableCell>{sub.team.name}</TableCell>
                                        <TableCell>
                                            <Badge variant="outline" className="text-[10px]">
                                                {sub._count?.judgeScores ?? 0} Criteria Scored
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="sm" asChild>
                                                <Link href={`/${tenantSlug}/admin/judging/${sub.id}`}>
                                                    Evaluate
                                                </Link>
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {submissions?.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={4} className="text-center py-10 text-muted-foreground">
                                            No projects ready for judging yet.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <ShieldCheck className="h-5 w-5 text-primary" />
                            Live Rankings
                        </CardTitle>
                        <CardDescription>Top projects by weighted average.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {rankings?.slice(0, 5).map((rank, index) => (
                                <div key={rank.id} className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <span className="text-xs font-bold text-muted-foreground w-4">
                                            {index + 1}.
                                        </span>
                                        <div className="text-sm font-medium">{rank.title}</div>
                                    </div>
                                    <div className="text-sm font-bold text-primary">
                                        {rank.totalScore.toFixed(1)}
                                    </div>
                                </div>
                            ))}
                            {(!rankings || rankings.length === 0) && (
                                <p className="text-sm text-muted-foreground text-center py-4">
                                    Scoring has not started.
                                </p>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
