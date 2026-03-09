'use client';

import { useParams } from 'next/navigation';
import { trpcReact } from '@/lib/trpc-provider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Save, AlertTriangle } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function AdminSettingsPage() {
    const { slug: _slug } = useParams();

    const { data: hackathons, isLoading } = trpcReact.hackathon.list.useQuery({
        limit: 1,
    });

    const hackathon = hackathons?.hackathons[0];

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        status: '',
    });

    useEffect(() => {
        if (hackathon) {
            setFormData({
                title: hackathon.title,
                description: hackathon.description || '',
                status: hackathon.status,
            });
        }
    }, [hackathon]);

    if (isLoading) {
        return <Skeleton className="h-[600px] w-full" />;
    }

    if (!hackathon) {
        return <div>Hackathon not found.</div>;
    }

    return (
        <div className="max-w-4xl space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Hackathon Settings</h1>
                <p className="text-muted-foreground">Configure your event details and visibility.</p>
            </div>

            <div className="grid gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Basic Information</CardTitle>
                        <CardDescription>This information will be public to all participants.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="title">Event Title</Label>
                            <Input
                                id="title"
                                value={formData.title}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, title: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea
                                id="description"
                                rows={5}
                                value={formData.description}
                                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>
                    </CardContent>
                    <CardFooter className="border-t pt-6">
                        <Button className="gap-2">
                            <Save className="h-4 w-4" />
                            Save Changes
                        </Button>
                    </CardFooter>
                </Card>

                <Card className="border-destructive/50 bg-destructive/5">
                    <CardHeader>
                        <CardTitle className="text-destructive flex items-center gap-2">
                            <AlertTriangle className="h-5 w-5" />
                            Danger Zone
                        </CardTitle>
                        <CardDescription>Critical actions for your hackathon.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between p-4 rounded-lg bg-background border">
                            <div>
                                <div className="font-bold">Change Visibility</div>
                                <div className="text-sm text-muted-foreground">Current status: <Badge variant="outline">{hackathon.status}</Badge></div>
                            </div>
                            <Button variant="outline">Archive Hackathon</Button>
                        </div>
                        <div className="flex items-center justify-between p-4 rounded-lg bg-background border border-destructive/20">
                            <div>
                                <div className="font-bold">Delete Hackathon</div>
                                <div className="text-sm text-muted-foreground">This action is permanent and cannot be undone.</div>
                            </div>
                            <Button variant="destructive">Delete Project</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
