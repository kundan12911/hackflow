import { headers } from 'next/headers';
import { prisma } from '@hackflow/db';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, MapPin, Users, Trophy } from 'lucide-react';
import { redirect } from 'next/navigation';

export default async function TenantPage({ params }: { params: { slug: string } }) {
    const headersList = headers();
    const headersSlug = headersList.get('x-tenant-slug');
    const slug = params.slug || headersSlug;

    if (!slug) {
        // If no slug, we might be on the main corporate landing page
        // But the middleware should have redirected if it was a subdomain
        // For now, let's just show an error or redirect to main
        return redirect('/');
    }

    const tenant = await prisma.tenant.findUnique({
        where: { slug },
        include: {
            hackathons: {
                where: { status: 'PUBLISHED' },
                orderBy: { startDate: 'asc' },
                take: 1,
            }
        }
    });

    if (!tenant) {
        return (
            <div className="flex flex-col items-center justify-center py-20">
                <h1 className="text-4xl font-bold">404 - Tenant Not Found</h1>
                <p className="text-muted-foreground mt-2">The hackathon you are looking for does not exist.</p>
            </div>
        );
    }

    const hackathon = tenant.hackathons[0];

    if (!hackathon) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center">
                <h1 className="text-4xl font-bold">No Active Hackathon</h1>
                <p className="text-muted-foreground mt-2">
                    {tenant.name} doesn't have any published hackathons right now.
                </p>
                <p className="mt-4">Check back later!</p>
            </div>
        );
    }

    return (
        <div className="space-y-12">
            {/* Hero Section */}
            <section className="relative rounded-3xl overflow-hidden bg-slate-900 text-white p-8 md:p-16">
                <div className="relative z-10 max-w-3xl space-y-6">
                    <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/30">
                        {hackathon.status}
                    </Badge>
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
                        {hackathon.title}
                    </h1>
                    <p className="text-lg md:text-xl text-slate-300">
                        {hackathon.description}
                    </p>
                    <div className="flex flex-wrap gap-6 pt-4">
                        <div className="flex items-center gap-2">
                            <Calendar className="h-5 w-5 text-primary" />
                            <span>{hackathon.startDate.toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin className="h-5 w-5 text-primary" />
                            <span>Online / Global</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Users className="h-5 w-5 text-primary" />
                            <span>{hackathon.maxParticipants || 'Unlimited'} Spots</span>
                        </div>
                    </div>
                    <div className="pt-8">
                        <Button size="lg" className="h-14 px-8 text-lg font-bold">
                            Register Now
                        </Button>
                    </div>
                </div>
                {/* Background Decor */}
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/20 to-transparent hidden md:block" />
            </section>

            {/* Info Cards */}
            <section className="grid md:grid-cols-3 gap-8">
                <Card className="bg-secondary/30 border-none shadow-none">
                    <CardHeader>
                        <Trophy className="h-8 w-8 text-primary mb-2" />
                        <CardTitle>Prizes</CardTitle>
                        <CardDescription>Win amazing awards and recognition.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm">Total prize pool worth over $10,000 in credits and cash prizes.</p>
                    </CardContent>
                </Card>
                <Card className="bg-secondary/30 border-none shadow-none">
                    <CardHeader>
                        <Users className="h-8 w-8 text-primary mb-2" />
                        <CardTitle>Teams</CardTitle>
                        <CardDescription>Collaborate with up to 4 people.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm">Found individual teammates or bring your own crew to build together.</p>
                    </CardContent>
                </Card>
                <Card className="bg-secondary/30 border-none shadow-none">
                    <CardHeader>
                        <Calendar className="h-8 w-8 text-primary mb-2" />
                        <CardTitle>Timeline</CardTitle>
                        <CardDescription>Important dates and deadlines.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ul className="text-sm space-y-2">
                            <li className="flex justify-between">
                                <span className="text-muted-foreground">Starts:</span>
                                <span>{hackathon.startDate.toLocaleDateString()}</span>
                            </li>
                            <li className="flex justify-between">
                                <span className="text-muted-foreground">Ends:</span>
                                <span>{hackathon.endDate.toLocaleDateString()}</span>
                            </li>
                        </ul>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}
