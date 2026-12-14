import { createHash } from 'crypto';
import { ConsultationBooking } from './validation';

function sha256Normalized(value: string): string {
  return createHash('sha256').update(value).digest('hex');
}

function normalizePhoneE164(raw: string): string | undefined {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith('1')) return `+${digits}`;
  if (raw.trim().startsWith('+') && digits.length >= 10) return `+${digits}`;
  return undefined;
}

function formatGoogleAdsConversionTime(date: Date): string {
  return date.toISOString().replace('T', ' ').slice(0, 19) + '+00:00';
}

function extractOfficeCity(location: string): string {
  const lower = location.toLowerCase();
  if (lower.includes('livingston')) return 'Livingston';
  if (lower.includes('denville')) return 'Denville';
  if (lower.includes('newark')) return 'Newark';
  return location;
}

function escapeHtml(str: string): string {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function buildConsultationEmailHtml(s: ConsultationBooking): string {
  const safe = {
    firstName: escapeHtml(s.firstName),
    lastName: escapeHtml(s.lastName),
    email: escapeHtml(s.email),
    phone: escapeHtml(s.phone),
    preferredContact: escapeHtml(s.preferredContact),
    location: escapeHtml(s.location),
    lens: escapeHtml(s.lens),
    message: escapeHtml(s.message || ''),
    quizResult: s.quizResult ? escapeHtml(String(s.quizResult)) : undefined,
    gclid: s.gclid ? escapeHtml(s.gclid) : undefined,
    wbraid: s.wbraid ? escapeHtml(s.wbraid) : undefined,
    gbraid: s.gbraid ? escapeHtml(s.gbraid) : undefined,
    utmSource: s.utmSource ? escapeHtml(s.utmSource) : undefined,
    utmMedium: s.utmMedium ? escapeHtml(s.utmMedium) : undefined,
    utmCampaign: s.utmCampaign ? escapeHtml(s.utmCampaign) : undefined,
    utmTerm: s.utmTerm ? escapeHtml(s.utmTerm) : undefined,
    utmContent: s.utmContent ? escapeHtml(s.utmContent) : undefined,
    landingPage: s.landingPage ? escapeHtml(s.landingPage) : undefined,
    referrer: s.referrer ? escapeHtml(s.referrer) : undefined,
  };

  const fullNameDisplay = [safe.firstName, safe.lastName].filter(Boolean).join(' ');

  const patientRows = `
    <p style="margin:4px 0;"><strong>Name:</strong> ${fullNameDisplay}</p>
    <p style="margin:4px 0;"><strong>Email:</strong> ${safe.email || 'Not provided (Phone/Text callback requested)'}</p>
    <p style="margin:4px 0;"><strong>Phone:</strong> ${safe.phone}</p>
    <p style="margin:4px 0;"><strong>Preferred Contact Method:</strong> ${safe.preferredContact || 'Not specified'}</p>
    <p style="margin:4px 0;"><strong>Preferred Location:</strong> ${safe.location}</p>
  `;

  const inquiryRows = `
    <p style="margin:4px 0;"><strong>Lens of Interest:</strong> ${safe.lens || 'Not specified'}</p>
    ${safe.quizResult ? `<p style="margin:4px 0;"><strong>Lens Quiz Result:</strong> ${safe.quizResult.toUpperCase()}</p>` : ''}
    <p style="margin:4px 0;"><strong>Message:</strong></p>
    <p style="color:#666;white-space:pre-wrap;">${safe.message || 'No additional notes provided.'}</p>
  `;

  const trackingRows = `
    <p style="margin:4px 0;"><strong>Google Click ID (GCLID):</strong> ${safe.gclid || safe.wbraid || safe.gbraid || 'Direct / Organic (None)'}</p>
    ${safe.utmSource ? `<p style="margin:4px 0;"><strong>UTM Source:</strong> ${safe.utmSource}</p>` : ''}
    ${safe.utmMedium ? `<p style="margin:4px 0;"><strong>UTM Medium:</strong> ${safe.utmMedium}</p>` : ''}
    ${safe.utmCampaign ? `<p style="margin:4px 0;"><strong>UTM Campaign:</strong> ${safe.utmCampaign}</p>` : ''}
    ${safe.utmTerm ? `<p style="margin:4px 0;"><strong>Search Keyword (utm_term):</strong> ${safe.utmTerm}</p>` : ''}
    ${safe.utmContent ? `<p style="margin:4px 0;"><strong>Ad Group / Content:</strong> ${safe.utmContent}</p>` : ''}
    ${safe.landingPage ? `<p style="margin:4px 0;"><strong>Landing Page:</strong> ${safe.landingPage}</p>` : ''}
    ${safe.referrer ? `<p style="margin:4px 0;"><strong>Referrer:</strong> ${safe.referrer}</p>` : ''}
  `;

  return `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#f9f9f9;padding:24px;border-radius:8px;">
      <h2 style="color:#1a1a2e;margin-top:0;">New Consultation Request</h2>
      <p style="color:#444;">A new &quot;Book a Consultation&quot; form has been submitted on the Marano Eye Care website.</p>
      <div style="background:#fff;border:1px solid #e0e0e0;border-radius:6px;padding:16px;margin:16px 0;">
        <h3 style="margin-top:0;color:#c5a059;">Patient Information</h3>
        ${patientRows}
      </div>
      <div style="background:#fff;border:1px solid #e0e0e0;border-radius:6px;padding:16px;margin:16px 0;">
        <h3 style="margin-top:0;color:#1a1a2e;">Inquiry Details</h3>
        ${inquiryRows}
      </div>
      <div style="background:#fff;border:1px solid #e0e0e0;border-radius:6px;padding:16px;margin:16px 0;">
        <h3 style="margin-top:0;color:#1a1a2e;">Marketing & Attribution</h3>
        ${trackingRows}
      </div>
      <p style="color:#888;font-size:12px;margin-top:24px;">This notification was sent automatically from the Marano Eye Care website.</p>
    </div>
  `;
}

export interface NotificationResult {
  success: boolean;
  delivered: boolean;
  messageId: string;
  channels: string[];
}

export async function sendConsultationNotification(
  booking: ConsultationBooking
): Promise<NotificationResult> {
  const fullName = [booking.firstName.trim(), booking.lastName.trim()].filter(Boolean).join(' ');
  console.info(`Booking attempt received for: ${fullName} (${booking.email || 'No email'})`);

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const notifyToRaw = process.env.CONSULTATION_NOTIFY_TO?.trim();
  const notifyFrom =
    process.env.CONSULTATION_NOTIFY_FROM?.trim() || 'Marano Eye Care <notifications@maranoeye.com>';
  const webhookUrl = process.env.CONSULTATION_WEBHOOK_URL?.trim();

  const tasks: Array<Promise<{ channel: string; ok: boolean; id?: string }>> = [];

  if (resendApiKey && notifyToRaw) {
    const recipients = notifyToRaw
      .split(',')
      .map((r) => r.trim())
      .filter(Boolean);

    if (recipients.length > 0) {
      tasks.push(
        (async () => {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 6000);
          try {
            const res = await fetch('https://api.resend.com/emails', {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${resendApiKey}`,
                'Content-Type': 'application/json',
              },
              signal: controller.signal,
              body: JSON.stringify({
                from: notifyFrom,
                to: recipients,
                ...(booking.email ? { reply_to: booking.email } : {}),
                subject: `New Cataract Consultation Request: ${fullName} (${booking.location})`,
                html: buildConsultationEmailHtml(booking),
              }),
            });
            clearTimeout(timer);
            if (!res.ok) {
              console.error('Resend notification failed with status:', res.status);
              return { channel: 'resend', ok: false };
            }
            const json = (await res.json().catch(() => ({}))) as { id?: string };
            return { channel: 'resend', ok: true, id: json.id };
          } catch (err) {
            clearTimeout(timer);
            console.error('Resend notification error:', err);
            return { channel: 'resend', ok: false };
          }
        })()
      );
    }
  }

  if (webhookUrl) {
    const now = new Date();
    const phoneE164 = normalizePhoneE164(booking.phone);
    const normalizedEmail = booking.email ? booking.email.trim().toLowerCase() : '';
    const clickId = booking.gclid || booking.wbraid || booking.gbraid || null;
    const clickIdType = booking.gclid
      ? 'gclid'
      : booking.wbraid
        ? 'wbraid'
        : booking.gbraid
          ? 'gbraid'
          : null;

    tasks.push(
      (async () => {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 6000);
        try {
          const res = await fetch(webhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: controller.signal,
            body: JSON.stringify({
              event: 'consultation_booking',
              submittedAt: now.toISOString(),
              fullName,
              officeCity: extractOfficeCity(booking.location),
              phoneE164: phoneE164 || null,
              clickId,
              clickIdType,
              googleAdsOci: {
                conversionName: 'Qualified Cataract Lead',
                conversionTime: formatGoogleAdsConversionTime(now),
                gclid: booking.gclid || null,
                wbraid: booking.wbraid || null,
                gbraid: booking.gbraid || null,
                hashedEmail: normalizedEmail ? sha256Normalized(normalizedEmail) : null,
                hashedPhoneNumber: phoneE164 ? sha256Normalized(phoneE164) : null,
                currencyCode: 'USD',
              },
              ...booking,
            }),
          });
          clearTimeout(timer);
          if (!res.ok) {
            console.error('Webhook notification failed with status:', res.status);
            return { channel: 'webhook', ok: false };
          }
          return { channel: 'webhook', ok: true };
        } catch (err) {
          clearTimeout(timer);
          console.error('Webhook notification error:', err);
          return { channel: 'webhook', ok: false };
        }
      })()
    );
  }

  if (tasks.length === 0) {
    return {
      success: true,
      delivered: false,
      messageId: 'netlify-captured',
      channels: [],
    };
  }

  const settled = await Promise.allSettled(tasks);
  const succeeded = settled
    .filter(
      (r): r is PromiseFulfilledResult<{ channel: string; ok: boolean; id?: string }> =>
        r.status === 'fulfilled' && r.value.ok
    )
    .map((r) => r.value);

  const delivered = succeeded.length > 0;
  const resendId = succeeded.find((s) => s.id)?.id;

  return {
    success: true,
    delivered,
    messageId:
      resendId ||
      (delivered ? `delivered-${succeeded.map((s) => s.channel).join('-')}` : 'netlify-captured'),
    channels: succeeded.map((s) => s.channel),
  };
}
