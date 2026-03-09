import { TenantLayout } from '@/components/layout/tenant-layout';

export default async function Layout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: { slug: string };
}) {
    return <TenantLayout slug={params.slug}>{children}</TenantLayout>;
}
