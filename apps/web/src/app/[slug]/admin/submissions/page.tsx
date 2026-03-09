'use client';

import { useParams } from 'next/navigation';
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
import { ExternalLink, Github, CheckCircle } from 'lucide-react';

export default function AdminSubmissionsPage() {
    const { slug: _slug } = useParams();

    const { data: hackathons } = trpcReact.hackathon.list.useQuery({ limit: 1 });
    const activeHackathon = hackathons?.hackathons[0];

    const { data: submissions, isLoading } = trpcReact.submission.list.useQuery(
        { hackathonId: activeHackathon?.id ?? '' },
        { enabled: !!activeHackathon }
    );

    if (isLoading) {
        return <Skeleton className="h-[400px] w-full" />;
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Project Submissions</h1>
                    <p className="text-muted-foreground">Review and evaluate projects submitted by teams.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline">Assign Judges</Button>
                    <Button className="gap-2">
                        <CheckCircle className="h-4 w-4" />
                        Finalize Scores
                    </Button>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Submissions</CardTitle>
                    <CardDescription>A complete list of projects built during the event.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Project / Team</TableHead>
                                <TableHead>Track</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Links</TableHead>
                                <TableHead className="text-right">Evaluation</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {submissions?.map((sub) => (
                                <TableRow key={sub.id}>
                                    <TableCell>
                                        <div className="space-y-1">
                                            <div className="font-bold text-sm tracking-tight">{sub.title}</div>
                                            <div className="text-xs text-muted-foreground">{sub.team.name}</div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-sm">
                                        {sub.track?.name || 'General'}
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="secondary" className="text-[10px]">
                                            SUBMITTED
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex gap-2">
                                            {sub.repoUrl && (
                                                <a href={sub.repoUrl} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary">
                                                    <Github className="h-4 w-4" />
                                                </a>
                                            )}
                                            {sub.demoUrl && (
                                                <a href={sub.demoUrl} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary">
                                                    <ExternalLink className="h-4 w-4" />
                                                </a>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="outline" size="sm" className="h-8">
                                            Start Evaluation
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                            {submissions?.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center py-10 text-muted-foreground">
                                        No submissions recorded yet.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
