import type { Metadata } from 'next';
import { ClerkProvider } from '@clerk/nextjs';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
    title: 'HackFlow — Hackathon Management Platform',
    description:
        'The all-in-one platform for organizing, managing, and scaling hackathons. Built for teams that ship.',
};

/**
 * Root layout wrapping the entire application with Clerk auth provider
 * and the Inter font family.
 */
import { TRPCReactProvider } from '@/lib/trpc-provider';

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <ClerkProvider>
            <html lang="en" className={inter.variable}>
                <body className="min-h-screen font-sans antialiased">
                    <TRPCReactProvider>{children}</TRPCReactProvider>
                </body>
            </html>
        </ClerkProvider>
    );
}
