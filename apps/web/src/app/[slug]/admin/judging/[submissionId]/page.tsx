'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { trpcReact } from '@/lib/trpc-provider';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { ChevronLeft, Save, Star, AlertCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function EvaluateSubmissionPage() {
    const { slug, submissionId } = useParams();
    const router = useRouter();
    const tenantSlug = typeof slug === 'string' ? slug : '';
    const subId = typeof submissionId === 'string' ? submissionId : '';

    const { data: submission, isLoading: subLoading } = trpcReact.submission.byId.useQuery({ id: subId });
    const { data: rubrics, isLoading: rubricsLoading } = trpcReact.judge.getRubrics.useQuery(
        { hackathonId: submission?.hackathonId ?? '' },
        { enabled: !!submission }
    );
    const { data: existingScores } = trpcReact.judge.getSubmissionScores.useQuery({ submissionId: subId });

    const submitScoreMutation = trpcReact.judge.submitScore.useMutation();

    const [scores, setScores] = useState<Record<string, { score: number; comment: string }>>({});
    const [isSaving, setIsSaving] = useState(false);

    if (subLoading || rubricsLoading) {
        return <Skeleton className="h-[600px] w-full" />;
    }

    if (!submission) return <div>Submission not found</div>;

    const handleScoreChange = (criterionId: string, value: number) => {
        setScores(prev => ({
            ...prev,
            [criterionId]: {
                ...(prev[criterionId] || { score: 0, comment: '' }),
                score: value
            }
        }));
    };

    const handleCommentChange = (criterionId: string, value: string) => {
        setScores(prev => ({
            ...prev,
            [criterionId]: {
                ...(prev[criterionId] || { score: 0, comment: '' }),
                comment: value
            }
        }));
    };

    const handleSave = async (criterionId: string) => {
        const entry = scores[criterionId];
        if (!entry) return;

        setIsSaving(true);
        try {
            await submitScoreMutation.mutateAsync({
                submissionId: subId,
                criterionId,
                score: entry.score,
                comment: entry.comment,
            });
        } finally {
            setIsSaving(false);
        }
    };

    const rubric = rubrics?.[0]; // Assume one main rubric for now

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" onClick={() => router.back()}>
                    <ChevronLeft className="h-4 w-4 mr-2" />
                    Back
                </Button>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">{submission.title}</h1>
                    <p className="text-muted-foreground">Team: {submission.team.name}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Project Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <Label className="text-xs uppercase text-muted-foreground">Description</Label>
                                <p className="mt-1 text-sm leading-relaxed">{submission.description}</p>
                            </div>
                            <div className="flex gap-4">
                                {submission.repoUrl && (
                                    <Button variant="outline" size="sm" className="gap-2" asChild>
                                        <a href={submission.repoUrl} target="_blank" rel="noreferrer">
                                            View Code
                                        </a>
                                    </Button>
                                )}
                                {submission.demoUrl && (
                                    <Button variant="outline" size="sm" className="gap-2" asChild>
                                        <a href={submission.demoUrl} target="_blank" rel="noreferrer">
                                            Live Demo
                                        </a>
                                    </Button>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    <div className="space-y-4">
                        <h2 className="text-xl font-bold flex items-center gap-2">
                            <Star className="h-5 w-5 text-yellow-500" />
                            Scoring Rubric
                        </h2>
                        {!rubric && (
                            <div className="p-8 border-2 border-dashed rounded-xl text-center text-muted-foreground">
                                <AlertCircle className="h-8 w-8 mx-auto mb-2 opacity-20" />
                                No rubric defined for this hackathon.
                            </div>
                        )}
                        {rubric?.criteria.map((criterion) => {
                            const existing = existingScores?.find(s => s.criterionId === criterion.id);
                            const current = scores[criterion.id] || {
                                score: existing?.score ?? 0,
                                comment: existing?.comment ?? ''
                            };

                            return (
                                <Card key={criterion.id}>
                                    <CardHeader className="pb-2">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <CardTitle className="text-base">{criterion.label}</CardTitle>
                                                <CardDescription className="text-xs">{criterion.description}</CardDescription>
                                            </div>
                                            <Badge variant="secondary">Max: {criterion.maxScore}</Badge>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="space-y-2">
                                            <Label htmlFor={`score-${criterion.id}`}>Score (0-{criterion.maxScore})</Label>
                                            <Input
                                                id={`score-${criterion.id}`}
                                                type="number"
                                                min={0}
                                                max={criterion.maxScore}
                                                value={current.score}
                                                onChange={(e) => handleScoreChange(criterion.id, parseInt(e.target.value))}
                                                className="w-24 font-bold text-lg h-12"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor={`comment-${criterion.id}`}>Feedback (Optional)</Label>
                                            <Textarea
                                                id={`comment-${criterion.id}`}
                                                placeholder="What did you think of this aspect?"
                                                value={current.comment}
                                                onChange={(e) => handleCommentChange(criterion.id, e.target.value)}
                                                className="resize-none h-20"
                                            />
                                        </div>
                                    </CardContent>
                                    <CardFooter className="bg-muted/30 border-t py-2 flex justify-end">
                                        <Button
                                            size="sm"
                                            className="gap-2"
                                            onClick={() => handleSave(criterion.id)}
                                            disabled={isSaving}
                                        >
                                            <Save className="h-4 w-4" />
                                            Save Criterion
                                        </Button>
                                    </CardFooter>
                                </Card>
                            );
                        })}
                    </div>
                </div>

                <div className="space-y-6">
                    <Card className="bg-primary/5 border-primary/20 sticky top-8">
                        <CardHeader>
                            <CardTitle className="text-lg">Evaluation Summary</CardTitle>
                            <CardDescription>Overall progress for this project.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex justify-between text-sm">
                                <span>Criteria Completed</span>
                                <span className="font-bold">
                                    {existingScores?.length ?? 0} / {rubric?.criteria.length ?? 0}
                                </span>
                            </div>
                            <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-primary transition-all duration-500"
                                    style={{
                                        width: `${((existingScores?.length ?? 0) / (rubric?.criteria.length ?? 1)) * 100}%`
                                    }}
                                />
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full" onClick={() => router.push(`/${tenantSlug}/admin/judging`)}>
                                Back to Queue
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </div>
    );
}
