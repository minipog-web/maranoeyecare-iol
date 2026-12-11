import { ConsultationBooking } from './validation';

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

export async function sendConsultationNotification(booking: ConsultationBooking) {
  // We log the booking attempt for server-side monitoring
  const fullName = [booking.firstName.trim(), booking.lastName.trim()].filter(Boolean).join(' ');
  console.info(`Booking attempt received for: ${fullName} (${booking.email || 'No email'})`);

  // Return success to the API route; Netlify's frontend POST handled the real lead capture
  return { success: true, messageId: 'netlify-captured' };
}
