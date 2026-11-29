const recipient = process.env.INQUIRY_RECIPIENT_EMAIL?.trim() || 'partners@acesintelligence.xyz';
const notificationCopyEmail = 'acesintelligenceph@gmail.com';
const fieldLimits = {
  name: 120,
  business: 160,
  email: 254,
  agentType: 160,
  provider: 160,
  channels: 160,
  workflow: 4000,
  timeZone: 100
};
const invalid = 'Please check your contact details and AI agent workflow notes, then try again.';
const unavailable = 'We couldn’t send your AI agent inquiry. Please try again later.';

function errorResponse(error, status) {
  return Response.json({ error }, { status });
}

export async function POST(request) {
  if (request.headers.get('sec-fetch-site') === 'cross-site') {
    return errorResponse('Please send your inquiry from the ACES Agents website.', 403);
  }
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    return errorResponse('Please send your inquiry from the ACES Agents website.', 415);
  }

  const submissionId = request.headers.get('idempotency-key');
  if (!/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(submissionId ?? '')) {
    return errorResponse(invalid, 400);
  }

  let body;
  try {
    const raw = await request.text();
    if (raw.length > 30_000) return errorResponse(invalid, 413);
    body = JSON.parse(raw);
  } catch {
    return errorResponse(invalid, 400);
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return errorResponse(invalid, 400);
  }
  if (body.website) return errorResponse(invalid, 400);

  const inquiry = {};
  for (const [field, limit] of Object.entries(fieldLimits)) {
    const value = body[field] ?? '';
    if (typeof value !== 'string' || value.trim().length > limit) {
      return errorResponse(invalid, 400);
    }
    inquiry[field] = value.trim();
  }

  const { name, business, email, agentType, provider, channels, workflow, timeZone } = inquiry;
  if (!name || !business || !workflow || !/^[^\s<>@,;:]+@[^\s<>@,;:]+\.[^\s<>@,;:]+$/.test(email)) {
    return errorResponse(invalid, 400);
  }

  const apiKey = process.env.RESEND_API_KEY?.trim() || process.env.connect_RESEND_API_KEY?.trim();
  const domain = process.env.RESEND_EMAIL_DOMAIN?.trim() || process.env.connect_RESEND_EMAIL_DOMAIN?.trim();
  const from = process.env.RESEND_FROM_EMAIL?.trim() || (domain && `ACES Intelligence Agents <inquiries@${domain}>`);
  if (!apiKey || !from) {
    console.error('AI agent inquiry email configuration is incomplete.');
    return errorResponse(unavailable, 503);
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `agents-inquiry/${submissionId}`
      },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        from,
        to: [recipient],
        ...(recipient.toLowerCase() === notificationCopyEmail ? {} : { bcc: [notificationCopyEmail] }),
        reply_to: email,
        subject: `New ACES AI Agents inquiry — ${agentType || 'Custom AI Agent'}`,
        text: [
          `Name: ${name}`,
          `Company / Business: ${business}`,
          `Email: ${email}`,
          `AI Agent Role: ${agentType || 'Not specified'}`,
          `Preferred AI / API Provider: ${provider || 'Not specified'}`,
          `Deployment Channels: ${channels || 'Not specified'}`,
          `Time zone: ${timeZone || 'Not specified'}`,
          '',
          'Workflow & Automation Goals',
          workflow
        ].join('\n')
      })
    });
    if (!response.ok) {
      console.error('Resend rejected an AI agent inquiry email.', { status: response.status });
      return errorResponse(unavailable, 502);
    }
    const delivery = await response.json();
    if (!delivery?.id) {
      console.error('Resend did not return an inquiry email ID.');
      return errorResponse(unavailable, 502);
    }
    return Response.json({ ok: true });
  } catch {
    console.error('AI agent inquiry email request failed.');
    return errorResponse(unavailable, 502);
  }
}
