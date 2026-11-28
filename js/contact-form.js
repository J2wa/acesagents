/* ==========================================================================
   ACES INTELLIGENCE | AGENTS — AI Agent Inquiry Contact Form Handler
   Matches the Resend /api/inquiry flow on the business site, tailored for AI agents.
   ========================================================================== */

(function () {
  'use strict';

  const visitorTz = (() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Manila';
    } catch {
      return 'Asia/Manila';
    }
  })();

  const tzNote = document.getElementById('visitorTzNote');
  if (tzNote) {
    tzNote.textContent = `Scheduling & replies matched to your time zone (${visitorTz}).`;
  }

  const form = document.getElementById('agentInquiryForm');
  const confirmation = document.getElementById('inquiryConfirmation');
  const summaryEl = document.getElementById('inquirySummary');
  const resetBtn = document.getElementById('resetInquiryBtn');
  if (!form || !confirmation || !summaryEl) return;

  const agentSelect = document.getElementById('inqAgentType');
  const providerSelect = document.getElementById('inqProvider');

  // Pre-fill AI agent selection if linked from studio.html or agent1..6 via ?agent=...
  const params = new URLSearchParams(window.location.search);
  const preselectAgent = params.get('agent');
  if (preselectAgent && agentSelect) {
    const match = Array.from(agentSelect.options).find((opt) =>
      opt.value.toLowerCase().includes(preselectAgent.toLowerCase())
    );
    if (match) agentSelect.value = match.value;
  }

  // Sync preferred provider dropdown with saved selection from the Provider Dock
  const PROVIDER_LABEL_MAP = {
    openai: 'OpenAI (GPT-6.2 / GPT-5.5)',
    anthropic: 'Anthropic (Claude 5.5 / 4.6)',
    gemini: 'Google Gemini (Gemini 4 / 3.8 Flash)',
    grok: 'xAI Grok (Grok 4.7)',
    deepseek: 'DeepSeek (DeepSeek V4)',
    custom: 'Custom / Private API (Azure / Bedrock / VPC)'
  };

  function syncProviderFromStorage() {
    if (!providerSelect) return;
    try {
      const saved = localStorage.getItem('aces_agents_provider_v2');
      if (saved && PROVIDER_LABEL_MAP[saved]) {
        providerSelect.value = PROVIDER_LABEL_MAP[saved];
      }
    } catch {
      /* ignore */
    }
  }
  syncProviderFromStorage();

  // Keep synced when the user clicks provider buttons in the dock on the same page
  const dock = document.getElementById('landingProviderDock');
  if (dock) {
    dock.addEventListener('click', (ev) => {
      const btn = ev.target.closest ? ev.target.closest('[data-pick-provider]') : null;
      if (btn) setTimeout(syncProviderFromStorage, 0);
    });
  }

  const sendButton = form.querySelector('button[type="submit"]');
  const buttonLabel = sendButton.textContent;
  const errorBox = document.getElementById('inquiryError');
  const errorMessage = document.getElementById('inquiryErrorMessage');
  let lastRequestBody;
  let submissionId;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (sendButton.disabled) return;
    if (errorBox) errorBox.hidden = true;

    for (const field of form.querySelectorAll('[required]')) {
      field.value = field.value.trim();
    }
    if (!form.reportValidity()) return;

    const fields = Object.fromEntries(new FormData(form));
    const { name, business, email, agentType, provider, channels, workflow } = fields;
    const body = JSON.stringify({ ...fields, timeZone: visitorTz });
    if (body !== lastRequestBody) {
      submissionId = typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
            const r = (Math.random() * 16) | 0;
            return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
          });
      lastRequestBody = body;
    }

    sendButton.disabled = true;
    sendButton.textContent = 'Sending…';
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': submissionId
        },
        body
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) {
        errorMessage.textContent = result.error || 'We couldn’t send your AI agent inquiry. Please try again.';
        errorBox.hidden = false;
        return;
      }
    } catch {
      errorMessage.textContent = 'We couldn’t send your AI agent inquiry. Please try again.';
      errorBox.hidden = false;
      return;
    } finally {
      sendButton.disabled = false;
      sendButton.textContent = buttonLabel;
    }

    const rows = [
      ['Contact', `${name} · ${business}`],
      ['Email', email],
      ['AI Agent', agentType],
      ['AI Provider', provider],
      ['Channels', channels],
      ['Time zone', visitorTz],
      ['Workflow notes', workflow]
    ];

    summaryEl.innerHTML = rows
      .map(([k, v]) => `<div><span style="color:var(--ag-muted);">${escapeHtml(k)}</span><strong style="text-align:right;">${escapeHtml(v)}</strong></div>`)
      .join('');

    form.style.display = 'none';
    confirmation.classList.add('is-visible');
    confirmation.focus();
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      syncProviderFromStorage();
      lastRequestBody = undefined;
      if (errorBox) errorBox.hidden = true;
      confirmation.classList.remove('is-visible');
      form.style.display = '';
      form.elements.namedItem('name').focus();
    });
  }
})();
