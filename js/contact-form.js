/* ==========================================================================
   ACES INTELLIGENCE | AGENTS — AI Agent Inquiry Contact Form Handler
   Progressive-disclosure automation fields, inline validation, idempotency.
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
  const extraBox = document.getElementById('agentAutomationFields');
  const industryInput = document.getElementById('inqIndustry');

  const isAutomationAgent = () => agentSelect && /sales & lead|social media & marketing/i.test(agentSelect.value);

  function syncAutomationFields() {
    if (!extraBox) return;
    const show = isAutomationAgent();
    extraBox.hidden = !show;
    if (industryInput) industryInput.required = show;
  }

  // Pre-fill AI agent selection via ?agent=... or ?specialist=sales|social
  const params = new URLSearchParams(window.location.search);
  const preselectAgent = params.get('agent') || params.get('specialist');
  if (preselectAgent && agentSelect) {
    const q = preselectAgent.toLowerCase();
    const alias = q === 'sales' || q === 'sales-specialist'
      ? 'ai sales & lead generation specialist'
      : (q === 'social' || q === 'social-specialist' ? 'ai social media & marketing specialist' : q);
    const match = Array.from(agentSelect.options).find((opt) =>
      opt.value.toLowerCase().includes(alias)
    );
    if (match) agentSelect.value = match.value;
  }
  syncAutomationFields();
  if (agentSelect) agentSelect.addEventListener('change', syncAutomationFields);

  // Sync preferred provider dropdown with saved selection from the Provider Dock
  const PROVIDER_LABEL_MAP = {
    openai: 'OpenAI · Flagship / Mini',
    anthropic: 'Anthropic Claude · Sonnet / Opus',
    gemini: 'Google Gemini · Pro / Flash',
    deepseek: 'DeepSeek',
    custom: 'Custom / Private API (Azure / Bedrock / VPC)'
  };

  function syncProviderFromStorage() {
    if (!providerSelect) return;
    try {
      const saved = localStorage.getItem('aces_agents_provider_v3') || localStorage.getItem('aces_agents_provider_v2');
      if (saved && PROVIDER_LABEL_MAP[saved]) {
        providerSelect.value = PROVIDER_LABEL_MAP[saved];
      }
    } catch {
      /* ignore */
    }
  }
  syncProviderFromStorage();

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
  let submissionId;
  let isSubmitting = false;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function clearFieldErrors() {
    form.querySelectorAll('.field-error').forEach((el) => {
      el.hidden = true;
      el.textContent = '';
    });
  }

  function setFieldError(name, msg) {
    const el = form.querySelector(`[data-err-for="${name}"]`);
    if (el) {
      el.textContent = msg;
      el.hidden = false;
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (isSubmitting || sendButton.disabled) return;
    if (errorBox) errorBox.hidden = true;
    clearFieldErrors();

    const nameEl = form.elements.namedItem('name');
    const bizEl = form.elements.namedItem('business');
    const emailEl = form.elements.namedItem('email');
    const wfEl = form.elements.namedItem('workflow');

    const name = (nameEl.value = nameEl.value.trim());
    const business = (bizEl.value = bizEl.value.trim());
    const email = (emailEl.value = emailEl.value.trim());
    const workflow = (wfEl.value = wfEl.value.trim());
    const agentType = agentSelect ? agentSelect.value : '';
    const provider = providerSelect ? providerSelect.value : '';
    const channels = form.elements.namedItem('channels') ? form.elements.namedItem('channels').value : '';

    let firstInvalid = null;
    if (!name) { setFieldError('name', 'Please enter your name.'); firstInvalid ||= nameEl; }
    if (!business) { setFieldError('business', 'Please enter your company or business name.'); firstInvalid ||= bizEl; }
    if (!email || !/^[^\s<>@,;:]+@[^\s<>@,;:]+\.[^\s<>@,;:]+$/.test(email)) {
      setFieldError('email', 'Please enter a valid contact email address.');
      firstInvalid ||= emailEl;
    }

    const checkedServices = Array.from(form.querySelectorAll('input[name="requestedServices"]:checked')).map((i) => i.value);
    let industry = '';
    if (isAutomationAgent()) {
      industry = (industryInput.value = industryInput.value.trim());
      if (!industry) { setFieldError('industry', 'Please tell us your industry.'); firstInvalid ||= industryInput; }
      if (!checkedServices.length) {
        setFieldError('requestedServices', 'Select at least one automation service.');
        firstInvalid ||= form.querySelector('input[name="requestedServices"]');
      }
    }
    if (!workflow) { setFieldError('workflow', 'Please describe the daily workflow you want automated.'); firstInvalid ||= wfEl; }

    const consent = form.elements.namedItem('consent');
    if (!consent.checked) {
      setFieldError('consent', 'Please agree before sending your inquiry.');
      firstInvalid ||= consent;
    }
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const rawData = new FormData(form);
    const payloadObj = {
      consent: consent.checked,
      name,
      business,
      email,
      agentType,
      provider,
      channels,
      workflow,
      website: String(rawData.get('website') || ''),
      timeZone: visitorTz
    };
    if (isAutomationAgent()) {
      payloadObj.industry = industry;
      payloadObj.requestedServices = checkedServices.join(', ');
      payloadObj.facebookPage = String(rawData.get('facebookPage') || '').trim();
      payloadObj.instagramProfile = String(rawData.get('instagramProfile') || '').trim();
      payloadObj.inquiryVolume = String(rawData.get('inquiryVolume') || '').trim();
      payloadObj.currentTools = String(rawData.get('currentTools') || '').trim();
      payloadObj.budgetRange = String(rawData.get('budgetRange') || '').trim();
      payloadObj.additionalRequirements = String(rawData.get('additionalRequirements') || '').trim();
    }

    const body = JSON.stringify(payloadObj);
    if (!submissionId) {
      submissionId = typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
            const r = (Math.random() * 16) | 0;
            return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
          });
    }

    isSubmitting = true;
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
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.ok !== true || result.submissionId !== submissionId || !result.opportunityId) {
        errorMessage.textContent = result.error || 'We couldn’t send your AI agent inquiry. Please try again.';
        errorBox.hidden = false;
        return;
      }
    } catch {
      errorMessage.textContent = 'We couldn’t send your AI agent inquiry. Please try again.';
      errorBox.hidden = false;
      return;
    } finally {
      isSubmitting = false;
      sendButton.disabled = false;
      sendButton.textContent = buttonLabel;
    }

    const rows = [
      ['Contact', `${name} · ${business}`],
      ['Email', email],
      ['AI Agent', agentType],
      ['AI Provider', provider],
      ['Channels', channels]
    ];
    if (payloadObj.industry) rows.push(['Industry', payloadObj.industry]);
    if (payloadObj.requestedServices) rows.push(['Services', payloadObj.requestedServices]);
    rows.push(['Time zone', visitorTz], ['Workflow notes', workflow]);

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
      syncAutomationFields();
      syncProviderFromStorage();
      clearFieldErrors();
      submissionId = undefined;
      if (errorBox) errorBox.hidden = true;
      confirmation.classList.remove('is-visible');
      form.style.display = '';
      form.elements.namedItem('name').focus();
    });
  }
})();
