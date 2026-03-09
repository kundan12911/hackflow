import { AdminSidebar } from '@/components/layout/admin-sidebar';
import { currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function AdminLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: { slug: string };
}) {
    const user = await currentUser();

    // Secondary check: user role
    // In a real app, we'd check ctx or metadata for ORGANIZER role
    const isOrganizer = user?.publicMetadata?.role === 'ORGANIZER';

    if (!isOrganizer && process.env.NODE_ENV !== 'development') {
        return redirect(`/${params.slug}`);
    }

    return (
        <div className="flex h-screen bg-background">
            <AdminSidebar slug={params.slug} />
            <main className="flex-1 overflow-y-auto p-8">
                {children}
            </main>
        </div>
    );
}
