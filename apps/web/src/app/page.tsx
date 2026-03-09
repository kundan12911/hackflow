/**
 * HackFlow landing page.
 * Displayed when no tenant subdomain is detected.
 */
export default function HomePage() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-background to-secondary">
            <div className="text-center space-y-6 px-4">
                <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-7xl">
                    Hack<span className="text-primary">Flow</span>
                </h1>
                <p className="max-w-2xl text-lg text-muted-foreground">
                    The all-in-one platform for organizing, managing, and scaling hackathons.
                    Built for teams that ship.
                </p>
                <div className="flex gap-4 justify-center">
                    <a
                        href="/sign-up"
                        className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
                    >
                        Get Started
                    </a>
                    <a
                        href="/sign-in"
                        className="inline-flex h-11 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                    >
                        Sign In
                    </a>
                </div>
            </div>
        </main>
    );
}
