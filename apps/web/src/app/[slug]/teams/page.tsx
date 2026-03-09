'use client';

import { useParams } from 'next/navigation';
import { trpcReact } from '@/lib/trpc-provider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Users, Plus, UserPlus, Shield } from 'lucide-react';


export default function TeamsPage() {
    const { slug: _slug } = useParams();

    // 1. Get active hackathon
    const { data: hackathons, isLoading: loadingHackathons } = trpcReact.hackathon.list.useQuery({
        limit: 1,
        status: 'PUBLISHED'
    });
    const activeHackathon = hackathons?.hackathons[0];

    // 2. Get teams for this hackathon
    const { data: teams, isLoading: loadingTeams } = trpcReact.team.list.useQuery(
        { hackathonId: activeHackathon?.id ?? '' },
        { enabled: !!activeHackathon }
    );

    if (loadingHackathons || (activeHackathon && loadingTeams)) {
        return (
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <Skeleton className="h-10 w-1/4" />
                    <Skeleton className="h-10 w-32" />
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3].map(i => <Skeleton key={i} className="h-48 w-full" />)}
                </div>
            </div>
        );
    }

    if (!activeHackathon) {
        return <div className="text-center py-20 text-muted-foreground">No active hackathon.</div>;
    }

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Teams</h1>
                    <p className="text-muted-foreground">Find a tribe or start your own journey.</p>
                </div>
                <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    Create Team
                </Button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teams?.length === 0 ? (
                    <Card className="md:col-span-full border-dashed flex flex-col items-center justify-center py-20 text-center">
                        <Users className="h-12 w-12 text-muted-foreground mb-4" />
                        <CardTitle>No teams yet</CardTitle>
                        <CardDescription>Be the first one to start a movement in this hackathon!</CardDescription>
                        <Button variant="outline" className="mt-6 gap-2">
                            <Plus className="h-4 w-4" />
                            Create Your Team
                        </Button>
                    </Card>
                ) : (
                    teams?.map((team) => (
                        <Card key={team.id} className="hover:border-primary/50 transition-colors group">
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <CardTitle>{team.name}</CardTitle>
                                    <Badge variant="secondary" className="group-hover:bg-primary/10 group-hover:text-primary">
                                        {team.members.length} / 4
                                    </Badge>
                                </div>
                                <CardDescription>Building something great</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    <div className="text-xs font-semibold text-muted-foreground uppercase flex items-center gap-1">
                                        <Users className="h-3 w-3" />
                                        Members
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {team.members.map((member) => (
                                            <Badge key={member.id} variant="outline" className="text-[10px] gap-1 py-0 px-2 h-5">
                                                {member.role === 'LEADER' && <Shield className="h-2 w-2 text-primary" />}
                                                User {member.userId.slice(-4)}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            </CardContent>
                            <CardFooter className="border-t pt-4 bg-muted/30">
                                <Button variant="ghost" className="w-full gap-2 hover:bg-primary hover:text-primary-foreground group-hover:text-primary">
                                    <UserPlus className="h-4 w-4" />
                                    Join Team
                                </Button>
                            </CardFooter>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
}
