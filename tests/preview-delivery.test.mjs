import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handleAgentInquiry as handle } from '../api/inquiry.mjs';

const id = '00000000-1111-2222-3333-444444444444';
const configured = {
  VERCEL_URL: 'preview.invalid', connect_RESEND_API_KEY: 'test', connect_RESEND_EMAIL_DOMAIN: 'example.invalid',
  ACES_LEADS_WEBHOOK_URL: 'https://leads.invalid/inquiry', ACES_INBOUND_LEAD_SECRET: 'test'
};

function request(valid = true) {
  return new Request('https://preview.invalid/api/inquiry', {
    method: 'POST', headers: { 'content-type': 'application/json', 'idempotency-key': id },
    body: JSON.stringify({ name: 'Fixture', business: 'Sample', email: valid ? 'test@example.invalid' : '',
      workflow: 'Synthetic preview inquiry', ALLOW_PREVIEW_LIVE_DELIVERY: '1' })
  });
}

test('preview validates, then returns a synthetic receipt without any fetch', async t => {
  const network = t.mock.method(globalThis, 'fetch', async () => { throw Error('Unexpected delivery'); });
  for (const settings of [configured, { ...configured, ALLOW_PREVIEW_LIVE_DELIVERY: 'true' }, { VERCEL_URL: 'preview.invalid' }]) {
    const env = { ...settings, VERCEL_ENV: 'preview' };
    assert.equal((await handle(request(false), { env })).status, 400);
    for (const req of [request()]) {
      const response = await handle(req, { env });
      assert.equal(response.status, 200);
      const receipt = await response.json();
      assert.equal(receipt.submissionId, id);
      assert.ok(receipt.ok && receipt.synthetic && receipt.preview);
      assert.equal(receipt.leadsSynced, false);
      assert.equal(receipt.emailSent, false);
    }
  }
  assert.equal(network.mock.callCount(), 0);
});

test('production and explicit preview opt-in retain both delivery paths with mocked endpoints', async () => {
  for (const mode of [{ VERCEL_ENV: 'production' }, { VERCEL_ENV: 'preview', ALLOW_PREVIEW_LIVE_DELIVERY: '1' }]) {
    const calls = [];
    const send = async url => { calls.push(url); return Response.json({ id: 'fixture' }); };
    const response = await handle(request(), { env: { ...configured, ...mode }, send });
    assert.equal(response.status, 200);
    assert.deepEqual(calls, ['https://api.resend.com/emails', configured.ACES_LEADS_WEBHOOK_URL]);
  }
});
