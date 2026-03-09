import {
    Body,
    Container,
    Head,
    Heading,
    Hr,
    Html,
    Link,
    Preview,
    Section,
    Text,
} from '@react-email/components';
import * as React from 'react';

interface WelcomeEmailProps {
    /** The user's display name. */
    userName: string;
    /** The tenant/organization name. */
    tenantName: string;
    /** URL to the tenant's dashboard. */
    dashboardUrl: string;
}

/**
 * Welcome email sent to new users when they first join a HackFlow tenant.
 *
 * @param props - Email template properties.
 * @returns React Email component.
 */
export const WelcomeEmail: React.FC<WelcomeEmailProps> = ({
    userName,
    tenantName,
    dashboardUrl,
}) => {
    return (
        <Html>
            <Head />
            <Preview>Welcome to {tenantName} on HackFlow!</Preview>
            <Body style={main}>
                <Container style={container}>
                    <Heading style={heading}>Welcome to HackFlow! 🚀</Heading>
                    <Text style={text}>Hi {userName},</Text>
                    <Text style={text}>
                        You&apos;ve been added to <strong>{tenantName}</strong> on HackFlow. You can now
                        browse hackathons, join teams, and submit your projects.
                    </Text>
                    <Section style={buttonContainer}>
                        <Link style={button} href={dashboardUrl}>
                            Go to Dashboard
                        </Link>
                    </Section>
                    <Hr style={hr} />
                    <Text style={footer}>
                        If you didn&apos;t expect this email, you can safely ignore it.
                    </Text>
                </Container>
            </Body>
        </Html>
    );
};

WelcomeEmail.defaultProps = {
    userName: 'Hacker',
    tenantName: 'Acme Corp',
    dashboardUrl: 'https://acme.hackflow.dev/dashboard',
};

export default WelcomeEmail;

// ─── Styles ──────────────────────────────────────────────────────────

const main: React.CSSProperties = {
    backgroundColor: '#f6f9fc',
    fontFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, sans-serif',
};

const container: React.CSSProperties = {
    backgroundColor: '#ffffff',
    margin: '0 auto',
    padding: '40px 20px',
    maxWidth: '560px',
    borderRadius: '8px',
};

const heading: React.CSSProperties = {
    fontSize: '24px',
    fontWeight: '700',
    color: '#1a1a2e',
    textAlign: 'center' as const,
    margin: '0 0 24px',
};

const text: React.CSSProperties = {
    fontSize: '16px',
    lineHeight: '26px',
    color: '#484848',
};

const buttonContainer: React.CSSProperties = {
    textAlign: 'center' as const,
    margin: '32px 0',
};

const button: React.CSSProperties = {
    backgroundColor: '#6c5ce7',
    borderRadius: '6px',
    color: '#ffffff',
    fontSize: '16px',
    fontWeight: '600',
    textDecoration: 'none',
    textAlign: 'center' as const,
    display: 'inline-block',
    padding: '12px 32px',
};

const hr: React.CSSProperties = {
    borderColor: '#e6ebf1',
    margin: '32px 0',
};

const footer: React.CSSProperties = {
    color: '#8898aa',
    fontSize: '12px',
    lineHeight: '16px',
};
