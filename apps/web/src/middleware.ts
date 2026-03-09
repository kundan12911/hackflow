import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { clerkMiddleware } from '@clerk/nextjs/server';

/**
 * The base domain for tenant resolution.
 * Subdomains like `acme.hackflow.dev` resolve to the `acme` tenant.
 */
const APP_DOMAIN = process.env['APP_DOMAIN'] ?? 'hackflow.dev';

/**
 * Reserved subdomains that should not be treated as tenant slugs.
 */
const RESERVED_SUBDOMAINS = new Set(['www', 'api', 'app', 'admin', 'mail', 'status']);

/**
 * Extracts the tenant slug from the hostname.
 * For example, `acme.hackflow.dev` → `acme`.
 *
 * @param hostname - The full hostname from the request.
 * @returns The tenant slug, or `null` if not a subdomain request.
 */
function extractTenantSlug(hostname: string): string | null {
    // Remove port for local development
    const host = hostname.split(':')[0] ?? hostname;

    // Handle localhost development
    if (host === 'localhost' || host === '127.0.0.1') {
        return null;
    }

    // Check if this is a subdomain of the app domain
    if (!host.endsWith(`.${APP_DOMAIN}`)) {
        return null;
    }

    const slug = host.replace(`.${APP_DOMAIN}`, '');

    // Ignore reserved subdomains
    if (!slug || RESERVED_SUBDOMAINS.has(slug)) {
        return null;
    }

    return slug;
}

/**
 * Next.js middleware for subdomain-based tenant resolution.
 *
 * 1. Extracts the tenant slug from the hostname subdomain
 * 2. Injects `x-tenant-slug` into request headers for downstream usage
 * 3. Chains with Clerk's auth middleware for session management
 *
 * @param request - The incoming Next.js request.
 * @returns Modified response with tenant headers injected.
 */
export default clerkMiddleware(async (auth, request: NextRequest) => {
    const hostname = request.headers.get('host') ?? '';
    const slug = extractTenantSlug(hostname);
    const { pathname, search } = request.nextUrl;

    // Create a new headers object with tenant info
    const requestHeaders = new Headers(request.headers);

    if (slug) {
        requestHeaders.set('x-tenant-slug', slug);

        // Rewrite to the tenant route group if a slug is present
        // We'll use a specific path prefix for tenant routes to avoid conflicts
        // but for now let's try a simple rewrite to handle the root tenant page
        return NextResponse.rewrite(new URL(`/${slug}${pathname}${search}`, request.url), {
            request: {
                headers: requestHeaders,
            },
        });
    }

    return NextResponse.next({
        request: {
            headers: requestHeaders,
        },
    });
});

export const config = {
    matcher: [
        /*
         * Match all request paths except for:
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * - public files (public directory)
         */
        '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
    ],
};
