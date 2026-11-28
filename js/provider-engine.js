/* ==========================================================================
   ACES INTELLIGENCE | AGENTS — Up-to-Date 2026 AI / API Provider Engine
   ========================================================================== */

(function (window) {
  'use strict';

  const PROVIDERS = {
    openai: {
      id: 'openai',
      name: 'OpenAI',
      tagline: 'GPT-6.2 & GPT-5.5',
      endpoint: 'api.openai.com/v1/responses',
      privacy: 'Zero data training (API tier)',
      models: [
        { id: 'gpt-6.2-astra', label: 'GPT-6.2 Astra (Flagship Agent)', latencyMs: 620, costPer1k: '$4.40' },
        { id: 'gpt-6.2-sol', label: 'GPT-6.2 Sol (Balanced Production)', latencyMs: 440, costPer1k: '$2.10' },
        { id: 'gpt-6-luna', label: 'GPT-6 Luna (High-Volume Low Cost)', latencyMs: 280, costPer1k: '$0.75' },
        { id: 'gpt-5.5', label: 'GPT-5.5 (Everyday Operations)', latencyMs: 390, costPer1k: '$1.40' }
      ]
    },
    anthropic: {
      id: 'anthropic',
      name: 'Anthropic',
      tagline: 'Claude 5.5 & 4.6',
      endpoint: 'api.anthropic.com/v1/messages',
      privacy: 'Enterprise zero-retention',
      models: [
        { id: 'claude-sonnet-5.5', label: 'Claude Sonnet 5.5 (Flagship Agents)', latencyMs: 640, costPer1k: '$4.60' },
        { id: 'claude-sonnet-5', label: 'Claude Sonnet 5 (Fast Workflows)', latencyMs: 490, costPer1k: '$2.80' },
        { id: 'claude-opus-4.6', label: 'Claude Opus 4.6 (Deep Reasoning)', latencyMs: 920, costPer1k: '$8.50' },
        { id: 'claude-haiku-5.5', label: 'Claude Haiku 5.5 (Instant Desk)', latencyMs: 260, costPer1k: '$0.90' }
      ]
    },
    gemini: {
      id: 'gemini',
      name: 'Google Gemini',
      tagline: 'Gemini 4 & 3.8',
      endpoint: 'generativelanguage.googleapis.com/v1beta',
      privacy: 'Google Cloud VPC / SOC2',
      models: [
        { id: 'gemini-4-argon', label: 'Gemini 4 Argon (Frontier Reasoning)', latencyMs: 660, costPer1k: '$3.80' },
        { id: 'gemini-3.8-flash', label: 'Gemini 3.8 Flash (Production Default)', latencyMs: 290, costPer1k: '$0.80' },
        { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash-Lite (Ultra Low Cost)', latencyMs: 190, costPer1k: '$0.35' }
      ]
    },
    grok: {
      id: 'grok',
      name: 'xAI Grok',
      tagline: 'Grok 4.7 & 4.6',
      endpoint: 'api.x.ai/v1/chat/completions',
      privacy: 'Private API Key (BYOK)',
      models: [
        { id: 'grok-4.7', label: 'Grok 4.7 (Flagship Knowledge)', latencyMs: 590, costPer1k: '$4.10' },
        { id: 'grok-4.6-fast', label: 'Grok 4.6 Fast (Low-Latency Desk)', latencyMs: 270, costPer1k: '$1.10' }
      ]
    },
    deepseek: {
      id: 'deepseek',
      name: 'DeepSeek',
      tagline: 'DeepSeek V4',
      endpoint: 'api.deepseek.com/v1/chat/completions',
      privacy: 'Dedicated API cluster',
      models: [
        { id: 'deepseek-v4-pro', label: 'DeepSeek V4 Pro (High-Efficiency)', latencyMs: 480, costPer1k: '$0.65' },
        { id: 'deepseek-v4.1-flash', label: 'DeepSeek V4.1 Flash (Ultra Fast)', latencyMs: 240, costPer1k: '$0.28' }
      ]
    },
    custom: {
      id: 'custom',
      name: 'Custom / Private API',
      tagline: 'Foundry / Bedrock / VPC',
      endpoint: 'vpc.yourcompany.internal/v1/chat',
      privacy: '100% Private Cloud / On-Prem',
      models: [
        { id: 'openrouter-auto', label: 'OpenRouter Multi-Model Router', latencyMs: 520, costPer1k: 'Dynamic' },
        { id: 'azure-ai-foundry', label: 'Microsoft Azure AI Foundry (VPC)', latencyMs: 610, costPer1k: 'Enterprise' },
        { id: 'aws-bedrock', label: 'Amazon Bedrock Private Endpoint', latencyMs: 630, costPer1k: 'Enterprise' },
        { id: 'self-hosted-vllm', label: 'Self-Hosted vLLM / Ollama Cluster', latencyMs: 420, costPer1k: 'Fixed Infra' }
      ]
    }
  };

  const PROVIDER_LIST = Object.values(PROVIDERS);

  function loadSelection() {
    let providerId = 'openai';
    let modelId = 'gpt-6.2-astra';
    try {
      const savedP = localStorage.getItem('aces_agents_provider_v2');
      const savedM = localStorage.getItem('aces_agents_model_v2');
      if (savedP && PROVIDERS[savedP]) {
        providerId = savedP;
        const p = PROVIDERS[savedP];
        modelId = p.models.some((m) => m.id === savedM) ? savedM : p.models[0].id;
      }
    } catch {
      /* ignore */
    }
    return { providerId, modelId };
  }

  function saveSelection(providerId, modelId) {
    try {
      localStorage.setItem('aces_agents_provider_v2', providerId);
      localStorage.setItem('aces_agents_model_v2', modelId);
    } catch {
      /* ignore */
    }
  }

  function getActiveConfig(state) {
    const provider = PROVIDERS[state.providerId] || PROVIDERS.openai;
    const model = provider.models.find((m) => m.id === state.modelId) || provider.models[0];
    return { provider, model };
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const MARQUEE_PROVIDERS = [
    {
      key: 'openai',
      providerId: 'openai',
      modelId: 'gpt-6.2-astra',
      name: 'OpenAI',
      models: 'GPT-6.2 · GPT-5.5',
      svg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M21.4 10.2a5.4 5.4 0 0 0-.46-4.43 5.47 5.47 0 0 0-5.88-2.62A5.4 5.4 0 0 0 11 1.3a5.47 5.47 0 0 0-5.22 3.79 5.4 5.4 0 0 0-3.61 2.62 5.47 5.47 0 0 0 .67 6.41 5.4 5.4 0 0 0 .46 4.43 5.47 5.47 0 0 0 5.88 2.62A5.4 5.4 0 0 0 13.24 23a5.47 5.47 0 0 0 5.22-3.79 5.4 5.4 0 0 0 3.61-2.62 5.47 5.47 0 0 0-.67-6.39Z" stroke="#0B1324" stroke-width="1.65" stroke-linejoin="round"/>
        <path d="M12 7.2v9.6M7.8 9.6l8.4 4.8M16.2 9.6l-8.4 4.8" stroke="#0B1324" stroke-width="1.5" stroke-linecap="round"/>
      </svg>`
    },
    {
      key: 'anthropic',
      providerId: 'anthropic',
      modelId: 'claude-sonnet-5.5',
      name: 'Anthropic',
      models: 'Claude 5.5 · 4.6',
      svg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M13.8 5h2.7L21 19h-2.8l-1-3.1h-4.6l-1 3.1H8.9L13.8 5Zm.2 8.5h2.4L15.2 9.3l-1.2 4.2Z" fill="#C96442"/>
        <path d="M8.5 5H5.8L10.3 19H13L8.5 5Z" fill="#18181B"/>
      </svg>`
    },
    {
      key: 'gemini',
      providerId: 'gemini',
      modelId: 'gemini-4-argon',
      name: 'Google Gemini',
      models: 'Gemini 4 · 3.8 Flash',
      svg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="gemGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#4285F4"/>
            <stop offset="55%" stop-color="#2563EB"/>
            <stop offset="100%" stop-color="#7C3AED"/>
          </linearGradient>
        </defs>
        <path d="M12 2c.6 5.4 4.6 9.4 10 10-5.4.6-9.4 4.6-10 10-.6-5.4-4.6-9.4-10-10 5.4-.6 9.4-4.6 10-10Z" fill="url(#gemGrad)"/>
      </svg>`
    },
    {
      key: 'grok',
      providerId: 'grok',
      modelId: 'grok-4.7',
      name: 'xAI Grok',
      models: 'Grok 4.7 · 4.6 Fast',
      svg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 19L16.5 4h3.2L7.2 19H4Z" fill="#091326"/>
        <path d="M15.8 11.4 20 19h-3.1l-3-5.4 1.9-2.2Z" fill="#091326"/>
        <path d="M4.2 5h3.1l3.6 5.6-1.9 2.2L4.2 5Z" fill="#3B4A68"/>
      </svg>`
    },
    {
      key: 'deepseek',
      providerId: 'deepseek',
      modelId: 'deepseek-v4-pro',
      name: 'DeepSeek',
      models: 'DeepSeek V4 · Flash',
      svg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3.5 13.8c1.2-4.6 5.4-7.8 10.3-7.8 3.2 0 5.5 1.3 6.7 3.2-1.8.2-3.2 1.2-3.8 2.8 1.4.4 2.5 1.1 3.3 2.2-1.5 2.7-4.5 4.3-8.1 4.3-4.6 0-7.7-1.9-8.4-4.7Z" fill="#3B5BDB"/>
        <circle cx="14.5" cy="11.2" r="1.3" fill="#FFFFFF"/>
      </svg>`
    },
    {
      key: 'openrouter-auto',
      providerId: 'custom',
      modelId: 'openrouter-auto',
      name: 'OpenRouter',
      models: 'Multi-Model Router',
      svg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="5.5" cy="12" r="2.3" stroke="#4F46E5" stroke-width="2"/>
        <circle cx="18.5" cy="6.5" r="2.3" stroke="#4F46E5" stroke-width="2"/>
        <circle cx="18.5" cy="17.5" r="2.3" stroke="#4F46E5" stroke-width="2"/>
        <path d="M7.8 11.2 16.2 7.3M7.8 12.8 16.2 16.7" stroke="#4F46E5" stroke-width="2" stroke-linecap="round"/>
      </svg>`
    },
    {
      key: 'azure-ai-foundry',
      providerId: 'custom',
      modelId: 'azure-ai-foundry',
      name: 'Azure AI Foundry',
      models: 'Microsoft Enterprise VPC',
      svg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M13.2 3.5 5.4 18.8h4.2l4.8-9.5-1.2-5.8Z" fill="#0078D4"/>
        <path d="M13.2 3.5 18.9 18.8h-4.7l-1.5-3.4H8.6l4.6-11.9Z" fill="#28A8EA" opacity="0.88"/>
      </svg>`
    },
    {
      key: 'aws-bedrock',
      providerId: 'custom',
      modelId: 'aws-bedrock',
      name: 'AWS Bedrock',
      models: 'Amazon Private Endpoint',
      svg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2.8 20 7.2v9.6L12 21.2 4 16.8V7.2L12 2.8Z" stroke="#D97706" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M4 7.2 12 11.8l8-4.6M12 11.8v9.4" stroke="#D97706" stroke-width="1.8" stroke-linejoin="round"/>
      </svg>`
    },
    {
      key: 'self-hosted-vllm',
      providerId: 'custom',
      modelId: 'self-hosted-vllm',
      name: 'Self-Hosted vLLM',
      models: 'Ollama · Private Cluster',
      svg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3.5" y="4.5" width="17" height="6" rx="1.8" stroke="#0E7A56" stroke-width="1.8"/>
        <rect x="3.5" y="13.5" width="17" height="6" rx="1.8" stroke="#0E7A56" stroke-width="1.8"/>
        <circle cx="7.2" cy="7.5" r="1.1" fill="#0E7A56"/>
        <circle cx="7.2" cy="16.5" r="1.1" fill="#0E7A56"/>
        <path d="M11 7.5h6M11 16.5h6" stroke="#0E7A56" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`
    }
  ];

  const syncListeners = [];

  function notifySelectionChange(providerId, modelId) {
    saveSelection(providerId, modelId);
    syncListeners.forEach((fn) => fn(providerId, modelId));
  }

  function mountProviderDock(containerId, onChange) {
    const el = document.getElementById(containerId);
    if (!el) return null;

    const state = loadSelection();

    function render() {
      const { provider, model } = getActiveConfig(state);
      el.innerHTML = `
        <div class="provider-dock__head">
          <div>
            <div class="provider-dock__title">Selectable AI / API Service Provider</div>
            <div class="provider-dock__sub">Pick your preferred frontier model or bring your own API key (BYOK)—switch providers anytime with zero rebuild.</div>
          </div>
          <span style="font-family:var(--font-mono); font-size:11px; font-weight:700; color:var(--ag-green); background:var(--ag-green-soft); padding:4px 10px; border-radius:999px;">
            ACTIVE: ${escapeHtml(provider.name)} · ${escapeHtml(model.id)}
          </span>
        </div>

        <div class="provider-grid" role="radiogroup" aria-label="Select AI service provider">
          ${PROVIDER_LIST.map((p) => `
            <button type="button" class="provider-btn ${p.id === state.providerId ? 'is-active' : ''}" data-pick-provider="${p.id}" role="radio" aria-checked="${p.id === state.providerId}">
              <strong>${escapeHtml(p.name)}</strong>
              <span>${escapeHtml(p.tagline)}</span>
            </button>
          `).join('')}
        </div>

        <div class="provider-config-bar">
          <div>
            <label for="${containerId}_model" style="display:block; font-family:var(--font-mono); font-size:10px; text-transform:uppercase; color:var(--ag-muted); margin-bottom:4px;">Active Model</label>
            <select id="${containerId}_model" class="provider-select">
              ${provider.models.map((m) => `<option value="${m.id}" ${m.id === model.id ? 'selected' : ''}>${escapeHtml(m.label)}</option>`).join('')}
            </select>
          </div>
          <div class="provider-stat">
            <small>Avg Latency</small>
            <strong>${model.latencyMs} ms</strong>
          </div>
          <div class="provider-stat">
            <small>Est. Cost / 1,000 Tasks</small>
            <strong>${escapeHtml(model.costPer1k)}</strong>
          </div>
          <div class="provider-stat">
            <small>Privacy &amp; Compliance</small>
            <strong>${escapeHtml(provider.privacy)}</strong>
          </div>
        </div>
      `;

      el.querySelectorAll('[data-pick-provider]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextP = btn.getAttribute('data-pick-provider');
          state.providerId = nextP;
          state.modelId = PROVIDERS[nextP].models[0].id;
          notifySelectionChange(state.providerId, state.modelId);
          if (onChange) onChange(getActiveConfig(state));
        });
      });

      const modelSelect = document.getElementById(`${containerId}_model`);
      if (modelSelect) {
        modelSelect.addEventListener('change', () => {
          state.modelId = modelSelect.value;
          notifySelectionChange(state.providerId, state.modelId);
          if (onChange) onChange(getActiveConfig(state));
        });
      }
    }

    syncListeners.push((providerId, modelId) => {
      state.providerId = providerId;
      state.modelId = modelId;
      render();
    });

    render();
    return {
      getConfig: () => getActiveConfig(state)
    };
  }

  function mountProviderMarquee(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;

    function buildGroup(isDuplicate) {
      return `
        <div class="provider-marquee__group" ${isDuplicate ? 'aria-hidden="true"' : ''}>
          ${MARQUEE_PROVIDERS.map((item) => `
            <button
              type="button"
              class="provider-logo-card"
              data-marquee-key="${item.key}"
              data-provider-id="${item.providerId}"
              data-model-id="${item.modelId}"
              ${isDuplicate ? 'tabindex="-1"' : ''}
              title="Select ${escapeHtml(item.name)} (${escapeHtml(item.models)})"
            >
              <span class="provider-logo-card__icon">${item.svg}</span>
              <span class="provider-logo-card__text">
                <span class="provider-logo-card__name">${escapeHtml(item.name)}</span>
                <span class="provider-logo-card__models">${escapeHtml(item.models)}</span>
              </span>
            </button>
          `).join('')}
        </div>
      `;
    }

    el.innerHTML = `
      <div class="provider-marquee__viewport">
        <div class="provider-marquee__track">
          ${buildGroup(false)}
          ${buildGroup(true)}
        </div>
      </div>
    `;

    function highlightActive(providerId, modelId) {
      el.querySelectorAll('.provider-logo-card').forEach((card) => {
        const pId = card.getAttribute('data-provider-id');
        const mId = card.getAttribute('data-model-id');
        const active = providerId === 'custom'
          ? (pId === 'custom' && mId === modelId)
          : (pId === providerId);
        card.classList.toggle('is-active', active);
      });
    }

    el.querySelectorAll('.provider-logo-card').forEach((card) => {
      card.addEventListener('click', () => {
        const providerId = card.getAttribute('data-provider-id');
        const modelId = card.getAttribute('data-model-id');
        notifySelectionChange(providerId, modelId);
      });
    });

    syncListeners.push(highlightActive);
    const initial = loadSelection();
    highlightActive(initial.providerId, initial.modelId);

    const toggleBtn = document.getElementById('marqueeToggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const paused = el.classList.toggle('is-paused');
        toggleBtn.textContent = paused ? 'Resume slide' : 'Pause slide';
        toggleBtn.setAttribute('aria-pressed', String(paused));
      });
    }
  }

  function renderTraceList(containerId, traces) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = traces.slice(0, 10).map((t) => `
      <div class="trace-item">
        <div class="trace-item__top">
          <span>${escapeHtml(t.agent)}</span>
          <span style="color:var(--ag-muted); font-weight:500;">${escapeHtml(t.time)}</span>
        </div>
        <div>${escapeHtml(t.action)}</div>
        <div class="trace-item__meta">${escapeHtml(t.provider)} · ${escapeHtml(t.model)} · ${escapeHtml(t.latency)} · ${escapeHtml(t.tokens)}</div>
      </div>
    `).join('');
  }

  let headerBound = false;
  function initHeader() {
    if (headerBound) return;
    headerBound = true;

    const navToggle = document.getElementById('navToggle');
    const siteNav = document.getElementById('siteNav');
    if (navToggle && siteNav) {
      navToggle.addEventListener('click', () => {
        const open = siteNav.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', String(open));
      });
      siteNav.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          siteNav.classList.remove('is-open');
          navToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    const scrollProgress = document.getElementById('scrollProgress');
    if (scrollProgress) {
      let ticking = false;
      const update = () => {
        ticking = false;
        const h = document.documentElement.scrollHeight - window.innerHeight;
        const r = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
        scrollProgress.style.transform = `scaleX(${r.toFixed(4)})`;
      };
      window.addEventListener('scroll', () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      }, { passive: true });
      update();
    }
  }

  function initLanding() {
    initHeader();
    if (document.getElementById('providerLogoMarquee')) {
      mountProviderMarquee('providerLogoMarquee');
    }
    if (document.getElementById('landingProviderDock')) {
      mountProviderDock('landingProviderDock');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHeader);
  } else {
    initHeader();
  }

  window.AcesAgents = {
    PROVIDERS,
    mountProviderDock,
    mountProviderMarquee,
    renderTraceList,
    escapeHtml,
    initHeader,
    initLanding
  };
})(window);

