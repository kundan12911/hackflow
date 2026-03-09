'use client';

import { useParams } from 'next/navigation';
import { trpcReact } from '@/lib/trpc-provider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Calendar, Users, Rocket, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
    const { slug } = useParams();
    const s = slug as string;

    // 1. Get current tenant/hackathon
    const { data: hackathons, isLoading: loadingHackathons } = trpcReact.hackathon.list.useQuery({
        limit: 1,
        status: 'PUBLISHED'
    });

    const activeHackathon = hackathons?.hackathons[0];

    // 2. Get registration status
    const { data: registration, isLoading: loadingReg } = trpcReact.registration.mine.useQuery(
        { hackathonId: activeHackathon?.id ?? '' },
        { enabled: !!activeHackathon }
    );

    if (loadingHackathons || (activeHackathon && loadingReg)) {
        return (
            <div className="space-y-6">
                <Skeleton className="h-12 w-1/3" />
                <div className="grid md:grid-cols-2 gap-6">
                    <Skeleton className="h-40 w-full" />
                    <Skeleton className="h-40 w-full" />
                </div>
            </div>
        );
    }

    if (!activeHackathon) {
        return (
            <div className="text-center py-20">
                <AlertCircle className="mx-auto h-12 w-12 text-muted-foreground" />
                <h2 className="mt-4 text-2xl font-bold">No active hackathon found</h2>
                <p className="text-muted-foreground mt-2">Check back later for upcoming events.</p>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Participant Dashboard</h1>
                    <p className="text-muted-foreground">Welcome to {activeHackathon.title}</p>
                </div>
                {!registration && (
                    <Button asChild size="lg">
                        <Link href={`/${s}/register`}>Complete Registration</Link>
                    </Button>
                )}
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {/* Registration Status */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium italic">Status</CardTitle>
                        <Badge variant={registration ? "outline" : "destructive"}>
                            {registration ? registration.status : "NOT REGISTERED"}
                        </Badge>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {registration ? "Ready to ship!" : "Action Required"}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                            {registration
                                ? "You are officially part of the event."
                                : "Please register to participate."}
                        </p>
                    </CardContent>
                </Card>

                {/* Team Info */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium italic">Team</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">No Team Yet</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            Find a team or build solo.
                        </p>
                        <Button variant="link" className="px-0 h-auto text-xs mt-2" asChild>
                            <Link href={`/${s}/teams`}>Browse Teams →</Link>
                        </Button>
                    </CardContent>
                </Card>

                {/* Deadline Info */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium italic">Next Milestone</CardTitle>
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">Submission Opens</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            {activeHackathon.startDate.toLocaleDateString()}
                        </p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Announcements / Next Steps */}
                <Card className="md:col-span-1">
                    <CardHeader>
                        <CardTitle>Next Steps</CardTitle>
                        <CardDescription>Get started with the hackathon flow.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-start gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                            <p className="text-sm">Join the official Discord / Slack channel.</p>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                            <p className="text-sm">Explore tracks and picking a problem statement.</p>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                            <p className="text-sm">Form or join a team in the "Teams" tab.</p>
                        </div>
                    </CardContent>
                </Card>

                {/* Quick Start Card */}
                <Card className="bg-primary text-primary-foreground border-none">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Rocket className="h-6 w-6" />
                            Ready to Build?
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="mb-6 opacity-90">
                            Check out the resources and documentation provided by the organizers to kickstart your project.
                        </p>
                        <Button variant="secondary" className="w-full">
                            View Resources
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
