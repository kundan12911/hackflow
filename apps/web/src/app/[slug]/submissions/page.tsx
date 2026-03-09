'use client';

import { useParams } from 'next/navigation';
import { trpcReact } from '@/lib/trpc-provider';
import { Card, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Trophy, Github, PlayCircle, ExternalLink, Plus } from 'lucide-react';

export default function SubmissionsPage() {
    const { slug: _slug } = useParams();

    // 1. Get active hackathon
    const { data: hackathons, isLoading: loadingHackathons } = trpcReact.hackathon.list.useQuery({
        limit: 1,
        status: 'PUBLISHED'
    });
    const activeHackathon = hackathons?.hackathons[0];

    // 2. Get submissions for this hackathon
    const { data: submissions, isLoading: loadingSubmissions } = trpcReact.submission.list.useQuery(
        { hackathonId: activeHackathon?.id ?? '' },
        { enabled: !!activeHackathon }
    );

    if (loadingHackathons || (activeHackathon && loadingSubmissions)) {
        return (
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <Skeleton className="h-10 w-1/4" />
                    <Skeleton className="h-10 w-40" />
                </div>
                <div className="grid gap-6">
                    {[1, 2].map(i => <Skeleton key={i} className="h-64 w-full" />)}
                </div>
            </div>
        );
    }

    if (!activeHackathon) {
        return <div className="text-center py-20 text-muted-foreground">No active hackathon found.</div>;
    }

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Project Submissions</h1>
                    <p className="text-muted-foreground">Showcase what you've built to the world.</p>
                </div>
                <Button className="gap-2" size="lg">
                    <Plus className="h-5 w-5" />
                    Submit Project
                </Button>
            </div>

            <div className="grid gap-8">
                {submissions?.length === 0 ? (
                    <Card className="border-dashed flex flex-col items-center justify-center py-24 text-center">
                        <Trophy className="h-16 w-16 text-muted-foreground/30 mb-6" />
                        <CardTitle className="text-2xl">No submissions yet</CardTitle>
                        <CardDescription className="max-w-md mx-auto mt-2">
                            The arena is empty. Be the first team to submit your masterpiece and set the bar!
                        </CardDescription>
                        <Button className="mt-8 gap-2" size="lg">
                            <Rocket className="h-5 w-5" />
                            Kickstart Submission
                        </Button>
                    </Card>
                ) : (
                    submissions?.map((submission) => (
                        <Card key={submission.id} className="overflow-hidden">
                            <div className="grid md:grid-cols-3">
                                <div className="md:col-span-1 bg-secondary/20 p-8 flex items-center justify-center aspect-video md:aspect-auto">
                                    <div className="text-center">
                                        <Trophy className="h-12 w-12 text-primary mx-auto mb-2 opacity-50" />
                                        <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                                            {submission.track?.name || 'General Track'}
                                        </div>
                                    </div>
                                </div>
                                <div className="md:col-span-2 p-8 space-y-4">
                                    <div className="flex justify-between items-start">
                                        <div className="space-y-1">
                                            <h2 className="text-2xl font-bold">{submission.title}</h2>
                                            <p className="text-sm text-muted-foreground">
                                                by <span className="font-semibold text-foreground">{submission.team.name}</span>
                                            </p>
                                        </div>
                                        <Badge>Submitted</Badge>
                                    </div>

                                    <p className="text-muted-foreground line-clamp-3 leading-relaxed">
                                        {submission.description || 'No description provided.'}
                                    </p>

                                    <div className="flex flex-wrap gap-3 pt-2">
                                        {submission.repoUrl && (
                                            <Button variant="outline" size="sm" className="gap-2" asChild>
                                                <a href={submission.repoUrl} target="_blank" rel="noreferrer">
                                                    <Github className="h-4 w-4" />
                                                    GitHub
                                                </a>
                                            </Button>
                                        )}
                                        {submission.demoUrl && (
                                            <Button variant="outline" size="sm" className="gap-2" asChild>
                                                <a href={submission.demoUrl} target="_blank" rel="noreferrer">
                                                    <ExternalLink className="h-4 w-4" />
                                                    Live Demo
                                                </a>
                                            </Button>
                                        )}
                                        {submission.videoUrl && (
                                            <Button variant="outline" size="sm" className="gap-2" asChild>
                                                <a href={submission.videoUrl} target="_blank" rel="noreferrer">
                                                    <PlayCircle className="h-4 w-4" />
                                                    Demo Video
                                                </a>
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
}

function Rocket(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
            <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
            <path d="M9 12H4s.55-3.03 2-5c1.62-2.2 5-3 5-3" />
            <path d="M12 15v5s3.03-.55 5-2c2.2-1.62 3-5 3-5" />
        </svg>
    )
}
