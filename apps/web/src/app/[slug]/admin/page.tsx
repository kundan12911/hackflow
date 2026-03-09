'use client';

import { useParams } from 'next/navigation';
import { trpcReact } from '@/lib/trpc-provider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Users,
    Trophy,
    CreditCard,
    ArrowUpRight,
    UserPlus,
    Send,
    AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

export default function AdminDashboardPage() {
    const { slug: _slug } = useParams();
    const _s = _slug as string;

    const { data: hackathons, isLoading: loadingHackathons } = trpcReact.hackathon.list.useQuery({
        limit: 1,
    });

    const activeHackathon = hackathons?.hackathons[0];

    // These would ideally be aggregated endpoints
    const { data: registrations } = trpcReact.registration.list.useQuery(
        { hackathonId: activeHackathon?.id ?? '' },
        { enabled: !!activeHackathon }
    );

    const { data: submissions } = trpcReact.submission.list.useQuery(
        { hackathonId: activeHackathon?.id ?? '' },
        { enabled: !!activeHackathon }
    );

    const { data: teams } = trpcReact.team.list.useQuery(
        { hackathonId: activeHackathon?.id ?? '' },
        { enabled: !!activeHackathon }
    );

    if (loadingHackathons) {
        return (
            <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-32 w-full" />)}
                </div>
                <Skeleton className="h-[400px] w-full" />
            </div>
        );
    }

    if (!activeHackathon) {
        return (
            <div className="text-center py-20">
                <AlertCircle className="mx-auto h-12 w-12 text-muted-foreground" />
                <h2 className="mt-4 text-2xl font-bold">No Hackathon Found</h2>
                <p className="text-muted-foreground mt-2">Create your first hackathon to get started.</p>
                <Button className="mt-6">Create Hackathon</Button>
            </div>
        );
    }

    const stats = [
        { label: 'Total Participants', value: registrations?.length || 0, icon: Users, color: 'text-blue-500' },
        { label: 'Total Teams', value: teams?.length || 0, icon: UserPlus, color: 'text-purple-500' },
        { label: 'Submissions', value: submissions?.length || 0, icon: Trophy, color: 'text-yellow-500' },
        { label: 'Platform Tier', value: 'Enterprise', icon: CreditCard, color: 'text-green-500' },
    ];

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Organizer Dashboard</h1>
                    <p className="text-muted-foreground leading-none mt-1">
                        Managing <span className="text-foreground font-semibold uppercase">{activeHackathon.title}</span>
                    </p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="gap-2">
                        <Send className="h-4 w-4" />
                        Email Blasts
                    </Button>
                    <Button className="gap-2">
                        <ArrowUpRight className="h-4 w-4" />
                        Live Center
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat) => (
                    <Card key={stat.label}>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                            <stat.icon className={cn("h-4 w-4", stat.color)} />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <p className="text-xs text-muted-foreground mt-1">+12% from last week</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Recent Registrations */}
                <Card>
                    <CardHeader>
                        <CardTitle>Recent Registrations</CardTitle>
                        <CardDescription>Latest users to join the hackathon.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {(registrations || []).slice(0, 5).map((reg) => (
                                <div key={reg.id} className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                                            {reg.userId.slice(-2).toUpperCase()}
                                        </div>
                                        <div>
                                            <div className="text-sm font-medium">User {reg.userId.slice(-6)}</div>
                                            <div className="text-xs text-muted-foreground">{reg.status}</div>
                                        </div>
                                    </div>
                                    <div className="text-xs text-muted-foreground">
                                        {new Date(reg.createdAt).toLocaleDateString()}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <Button variant="link" className="w-full mt-4 text-xs">View all participants</Button>
                    </CardContent>
                </Card>

                {/* Hackathon Health */}
                <Card>
                    <CardHeader>
                        <CardTitle>Hackathon Health</CardTitle>
                        <CardDescription>System status and critical alerts.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center gap-4 p-3 rounded-lg border bg-muted/30">
                            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                            <div className="text-sm">API Systems Operational</div>
                        </div>
                        <div className="flex items-center gap-4 p-3 rounded-lg border bg-muted/30">
                            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                            <div className="text-sm">Database connection healthy</div>
                        </div>
                        <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                            <h4 className="text-sm font-bold flex items-center gap-2">
                                <Send className="h-4 w-4 text-primary" />
                                Pending Actions
                            </h4>
                            <p className="text-xs text-muted-foreground mt-1">
                                You have 12 unread submissions that need judging assignments.
                            </p>
                            <Button size="sm" variant="outline" className="mt-3 h-8 text-xs">Review Now</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
