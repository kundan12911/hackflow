'use client';

import { useParams } from 'next/navigation';
import { trpcReact } from '@/lib/trpc-provider';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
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
import { Download, Search, Filter, MoreHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function ParticipantsListPage() {
    const { slug: _slug } = useParams();

    const { data: hackathons } = trpcReact.hackathon.list.useQuery({ limit: 1 });
    const activeHackathon = hackathons?.hackathons[0];

    const { data: registrations, isLoading } = trpcReact.registration.list.useQuery(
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
                    <h1 className="text-3xl font-bold tracking-tight">Participants</h1>
                    <p className="text-muted-foreground">Manage all registered builders for this event.</p>
                </div>
                <Button variant="outline" className="gap-2">
                    <Download className="h-4 w-4" />
                    Export CSV
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="relative w-full md:w-96">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input className="pl-9" placeholder="Search by name or ID..." />
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm" className="gap-2 text-xs">
                                <Filter className="h-3 w-3" />
                                Filter
                            </Button>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Participant</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Registration Date</TableHead>
                                <TableHead>Track</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {registrations?.map((reg) => (
                                <TableRow key={reg.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold">
                                                ID
                                            </div>
                                            <div>
                                                <div className="font-medium text-sm">User {reg.userId.slice(-6)}</div>
                                                <div className="text-xs text-muted-foreground">reg_{reg.id.slice(-4)}</div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={reg.status === 'APPROVED' ? 'default' : 'outline'} className="text-[10px]">
                                            {reg.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-sm">
                                        {new Date(reg.createdAt).toLocaleDateString()}
                                    </TableCell>
                                    <TableCell className="text-sm">
                                        General
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon">
                                            <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
