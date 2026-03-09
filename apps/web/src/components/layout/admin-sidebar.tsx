'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
    LayoutDashboard,
    Settings,
    Users,
    Trophy,
    Mail,
    BarChart3,
    ShieldCheck,
    ChevronLeft
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SidebarItem {
    label: string;
    href: string;
    icon: React.ElementType;
}

export function AdminSidebar({ slug }: { slug: string }) {
    const pathname = usePathname();

    const sidebarItems: SidebarItem[] = [
        { label: 'Overview', href: `/${slug}/admin`, icon: LayoutDashboard },
        { label: 'Hackathon Settings', href: `/${slug}/admin/settings`, icon: Settings },
        { label: 'Participants', href: `/${slug}/admin/participants`, icon: Users },
        { label: 'Submissions', href: `/${slug}/admin/submissions`, icon: Trophy },
        { label: 'Judging', href: `/${slug}/admin/judging`, icon: ShieldCheck },
        { label: 'Email Campaigns', href: `/${slug}/admin/emails`, icon: Mail },
        { label: 'Analytics', href: `/${slug}/admin/analytics`, icon: BarChart3 },
    ];

    return (
        <div className="flex h-screen w-64 flex-col border-r bg-card">
            <div className="flex h-16 items-center border-b px-6 gap-2">
                <ShieldCheck className="h-6 w-6 text-primary" />
                <span className="font-bold text-lg">Admin Center</span>
            </div>

            <div className="flex-1 overflow-y-auto py-4">
                <nav className="space-y-1 px-3">
                    {sidebarItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                                pathname === item.href
                                    ? "bg-primary text-primary-foreground"
                                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                            )}
                        >
                            <item.icon className="h-4 w-4" />
                            {item.label}
                        </Link>
                    ))}
                </nav>
            </div>

            <div className="border-t p-4">
                <Button variant="ghost" size="sm" className="w-full justify-start gap-2" asChild>
                    <Link href={`/${slug}`}>
                        <ChevronLeft className="h-4 w-4" />
                        Back to Participant View
                    </Link>
                </Button>
            </div>
        </div>
    );
}
