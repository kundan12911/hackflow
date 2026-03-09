import { headers } from 'next/headers';
import { prisma } from '@hackflow/db';
import { TenantNavbar } from './tenant-navbar';

interface TenantLayoutProps {
    children: React.ReactNode;
    slug?: string;
}

export async function TenantLayout({ children, slug: propsSlug }: TenantLayoutProps) {
    const headersList = headers();
    const headersSlug = headersList.get('x-tenant-slug');
    const slug = propsSlug || headersSlug;

    let tenant = null;
    if (slug) {
        tenant = await prisma.tenant.findUnique({
            where: { slug },
            select: { name: true, slug: true },
        });
    }

    return (
        <div className="flex min-h-screen flex-col">
            <TenantNavbar
                tenantName={tenant?.name || 'HackFlow'}
                tenantSlug={tenant?.slug}
            />
            <main className="flex-1 container py-8">
                {children}
            </main>
            <footer className="border-t py-6 md:py-0">
                <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
                    <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
                        Built by{" "}
                        <span className="font-semibold underline underline-offset-4">
                            HackFlow
                        </span>
                        . The all-in-one hackathon platform.
                    </p>
                </div>
            </footer>
        </div>
    );
}
