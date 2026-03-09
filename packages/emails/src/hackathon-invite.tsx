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

interface HackathonInviteEmailProps {
    /** The invitee's display name. */
    userName: string;
    /** The hackathon title. */
    hackathonTitle: string;
    /** The tenant/organization name. */
    tenantName: string;
    /** Start date formatted as a readable string. */
    startDate: string;
    /** End date formatted as a readable string. */
    endDate: string;
    /** Registration URL. */
    registrationUrl: string;
}

/**
 * Invitation email sent when a participant is invited to a hackathon.
 *
 * @param props - Email template properties.
 * @returns React Email component.
 */
export const HackathonInviteEmail: React.FC<HackathonInviteEmailProps> = ({
    userName,
    hackathonTitle,
    tenantName,
    startDate,
    endDate,
    registrationUrl,
}) => {
    return (
        <Html>
            <Head />
            <Preview>You&apos;re invited to {hackathonTitle}!</Preview>
            <Body style={main}>
                <Container style={container}>
                    <Heading style={heading}>You&apos;re Invited! 🎉</Heading>
                    <Text style={text}>Hi {userName},</Text>
                    <Text style={text}>
                        <strong>{tenantName}</strong> has invited you to participate in{' '}
                        <strong>{hackathonTitle}</strong>.
                    </Text>
                    <Section style={detailsBox}>
                        <Text style={detailLabel}>📅 Start Date</Text>
                        <Text style={detailValue}>{startDate}</Text>
                        <Text style={detailLabel}>📅 End Date</Text>
                        <Text style={detailValue}>{endDate}</Text>
                    </Section>
                    <Section style={buttonContainer}>
                        <Link style={button} href={registrationUrl}>
                            Register Now
                        </Link>
                    </Section>
                    <Hr style={hr} />
                    <Text style={footer}>
                        If you didn&apos;t expect this invitation, you can safely ignore this email.
                    </Text>
                </Container>
            </Body>
        </Html>
    );
};

HackathonInviteEmail.defaultProps = {
    userName: 'Hacker',
    hackathonTitle: 'Build the Future 2025',
    tenantName: 'Acme Corp',
    startDate: 'March 15, 2025',
    endDate: 'March 17, 2025',
    registrationUrl: 'https://acme.hackflow.dev/hackathons/abc123/register',
};

export default HackathonInviteEmail;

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

const detailsBox: React.CSSProperties = {
    backgroundColor: '#f8f9fa',
    borderRadius: '6px',
    padding: '16px 20px',
    margin: '24px 0',
};

const detailLabel: React.CSSProperties = {
    fontSize: '12px',
    fontWeight: '600',
    color: '#6c757d',
    textTransform: 'uppercase' as const,
    margin: '0 0 4px',
};

const detailValue: React.CSSProperties = {
    fontSize: '16px',
    fontWeight: '500',
    color: '#1a1a2e',
    margin: '0 0 12px',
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
