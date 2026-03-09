'use client';

import { useParams, useRouter } from 'next/navigation';
import { trpcReact } from '@/lib/trpc-provider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { useState } from 'react';

export default function RegisterPage() {
    const { slug } = useParams();
    const s = slug as string;
    const router = useRouter();
    const [isRegistering, setIsRegistering] = useState(false);

    // 1. Get current tenant/hackathon
    const { data: hackathons, isLoading: loadingHackathons } = trpcReact.hackathon.list.useQuery({
        limit: 1,
        status: 'PUBLISHED'
    });

    const activeHackathon = hackathons?.hackathons[0];

    // 2. Get registration status
    const { data: registration, isLoading: loadingReg, refetch } = trpcReact.registration.mine.useQuery(
        { hackathonId: activeHackathon?.id ?? '' },
        { enabled: !!activeHackathon }
    );

    const registerMutation = trpcReact.registration.register.useMutation({
        onSuccess: () => {
            refetch();
            router.push(`/${s}/dashboard`);
        }
    });

    const handleRegister = async () => {
        if (!activeHackathon) return;
        setIsRegistering(true);
        try {
            await registerMutation.mutateAsync({ hackathonId: activeHackathon.id });
        } finally {
            setIsRegistering(false);
        }
    };

    if (loadingHackathons || (activeHackathon && loadingReg)) {
        return (
            <div className="max-w-2xl mx-auto py-12 space-y-6">
                <Skeleton className="h-10 w-1/2" />
                <Skeleton className="h-64 w-full" />
            </div>
        );
    }

    if (!activeHackathon) {
        return (
            <div className="text-center py-20">
                <AlertCircle className="mx-auto h-12 w-12 text-muted-foreground" />
                <h2 className="mt-4 text-2xl font-bold">Registration Closed</h2>
                <p className="text-muted-foreground mt-2">There is no active event to register for right now.</p>
            </div>
        );
    }

    if (registration) {
        return (
            <div className="max-w-2xl mx-auto py-12 text-center space-y-6">
                <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto text-primary">
                    <CheckCircle2 className="h-10 w-10" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold">You are registered!</h1>
                    <p className="text-muted-foreground mt-2">
                        You have successfully registered for {activeHackathon.title}.
                    </p>
                </div>
                <Button asChild size="lg">
                    <a href={`/${s}/dashboard`}>Go to Dashboard</a>
                </Button>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto py-12 space-y-8">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-foreground">Complete Your Participation</h1>
                <p className="text-muted-foreground">Join thousands of builders in {activeHackathon.title}.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Info className="h-5 w-5 text-primary" />
                        Participation Rules
                    </CardTitle>
                    <CardDescription>Please review the following before joining.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-sm leading-relaxed">
                    <p>By registering, you agree to the following:</p>
                    <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                        <li>You will follow the code of conduct and treat all participants with respect.</li>
                        <li>Teams can consist of 1 to 4 members.</li>
                        <li>All work must be original and built during the hackathon period.</li>
                        <li>Decisions made by the judges are final and binding.</li>
                    </ul>
                </CardContent>
                <CardFooter className="flex flex-col gap-4 border-t pt-6">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Badge variant="outline" className="rounded-sm px-1">Tip</Badge>
                        You can form teams after completing the registration.
                    </div>
                    <Button
                        className="w-full h-12 text-lg font-bold"
                        onClick={handleRegister}
                        disabled={isRegistering}
                    >
                        {isRegistering ? 'Registering...' : 'Join the Hackathon'}
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
