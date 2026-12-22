import test from 'node:test';
import assert from 'node:assert/strict';
import { handleAgentInquiry as handle } from '../api/inquiry.mjs';

const submissionId = crypto.randomUUID();
const env = { ACES_LEADS_WEBHOOK_URL: 'https://example.test', ACES_INBOUND_LEAD_SECRET: 'test' };
const form = { name: 'Test Visitor', email: 'visitor@example.test', business: 'Test Company',
  consent: true, agentType:'Booking Concierge', workflow:'Schedule appointments' };
function submit(body, send) {
  return handle(new Request('https://example.test/api/inquiry', {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': submissionId },
    body: JSON.stringify(body)
  }), { env, send });
}

test('consent and a matching Leads receipt are required', async () => {
  const captured = [];
  const send = async (url, options) => {
    assert.equal(url, env.ACES_LEADS_WEBHOOK_URL);
    captured.push(JSON.parse(options.body));
    return Response.json({ ok:true, submissionId, opportunityId:'opp', emailQueued:true });
  };
  assert.equal((await submit({ ...form, consent:false }, send)).status, 400);
  assert.equal(captured.length, 0);
  for (const fail of [async () => new Response(null,{status:500}), async () => { throw Error('timeout'); },
    async () => Response.json({ok:true, submissionId:'wrong', opportunityId:'opp', emailQueued:true}),
    async () => Response.json({ok:true, submissionId, emailQueued:true})]) {
    assert.equal((await submit(form, fail)).status, 503);
  }
  const result = await submit(form, send);
  assert.equal(result.status, 200);
  assert.equal((await result.json()).submissionId, submissionId);
  assert.equal(captured.length, 1);
  assert.equal(captured[0].submissionId, submissionId);
  assert.equal(captured[0].serviceCode, 'booking');
  assert.equal(captured[0].notifyEmail, true);
  assert.equal(captured[0].consent, true);
});
