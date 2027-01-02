export interface OptionalAlertPayload {
  kind: 'grievance' | 'enquiry';
  subject: string;
  text: string;
  to?: string;
}

export interface OptionalAlertResult {
  sent: boolean;
  reason?: 'unconfigured' | 'failed';
}

/**
 * Optional email notification helper powered by Resend HTTP API.
 * Gracefully no-ops when RESEND_API_KEY or target email is unset so form APIs
 * never fail on zero-cost deployments without email configured.
 */
export async function sendOptionalAlert(
  payload: OptionalAlertPayload,
): Promise<OptionalAlertResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const defaultTarget =
    payload.kind === 'grievance'
      ? process.env.GRIEVANCE_NOTIFY_EMAIL?.trim()
      : process.env.ENQUIRY_NOTIFY_EMAIL?.trim();
  const to = payload.to?.trim() || defaultTarget;

  if (!apiKey || !to) {
    return { sent: false, reason: 'unconfigured' };
  }

  const from =
    process.env.RESEND_FROM_EMAIL?.trim() || 'JAIN College Hubballi <onboarding@resend.dev>';

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: payload.subject,
        text: payload.text,
      }),
    });

    if (!response.ok) {
      console.warn(`[email] Resend alert failed with status ${response.status}`);
      return { sent: false, reason: 'failed' };
    }

    return { sent: true };
  } catch (error) {
    console.warn('[email] Resend alert error:', error instanceof Error ? error.message : error);
    return { sent: false, reason: 'failed' };
  }
}
