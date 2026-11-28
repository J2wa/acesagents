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
          saveSelection(state.providerId, state.modelId);
          render();
          if (onChange) onChange(getActiveConfig(state));
        });
      });

      const modelSelect = document.getElementById(`${containerId}_model`);
      if (modelSelect) {
        modelSelect.addEventListener('change', () => {
          state.modelId = modelSelect.value;
          saveSelection(state.providerId, state.modelId);
          render();
          if (onChange) onChange(getActiveConfig(state));
        });
      }
    }

    render();
    return {
      getConfig: () => getActiveConfig(state)
    };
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

  function initLanding() {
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

    if (document.getElementById('landingProviderDock')) {
      mountProviderDock('landingProviderDock');
    }
  }

  window.AcesAgents = {
    PROVIDERS,
    mountProviderDock,
    renderTraceList,
    escapeHtml,
    initLanding
  };
})(window);
