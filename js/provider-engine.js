/* ==========================================================================
   ACES INTELLIGENCE | AGENTS — Selectable AI / API Provider & Demo Engine
   ========================================================================== */

(function (window) {
  'use strict';

  const PROVIDERS = {
    openai: {
      id: 'openai',
      name: 'OpenAI',
      tagline: 'API / BYOK',
      endpoint: 'api.openai.com/v1/responses',
      privacy: 'Zero data training (API tier)',
      models: [
        { id: 'gpt-4.1', label: 'GPT-4.1 (Flagship Agent)', latencyMs: 680, costPer1k: '$4.20' },
        { id: 'gpt-4o-mini', label: 'GPT-4o Mini (High Volume)', latencyMs: 390, costPer1k: '$0.85' },
        { id: 'o3-mini', label: 'o3-mini (Deep Reasoning)', latencyMs: 1120, costPer1k: '$3.60' }
      ]
    },
    anthropic: {
      id: 'anthropic',
      name: 'Anthropic',
      tagline: 'Claude API',
      endpoint: 'api.anthropic.com/v1/messages',
      privacy: 'Enterprise zero-retention',
      models: [
        { id: 'claude-sonnet-4', label: 'Claude Sonnet 4 (Balanced)', latencyMs: 740, costPer1k: '$5.10' },
        { id: 'claude-3.5-haiku', label: 'Claude 3.5 Haiku (Fast Desk)', latencyMs: 360, costPer1k: '$1.20' }
      ]
    },
    gemini: {
      id: 'gemini',
      name: 'Google Gemini',
      tagline: 'Vertex / AI Studio',
      endpoint: 'generativelanguage.googleapis.com/v1beta',
      privacy: 'Google Cloud VPC / SOC2',
      models: [
        { id: 'gemini-2.5-pro', label: 'Gemini 2.5 Pro (Long Context)', latencyMs: 710, costPer1k: '$3.40' },
        { id: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash (Ultra Fast)', latencyMs: 310, costPer1k: '$0.65' }
      ]
    },
    grok: {
      id: 'grok',
      name: 'xAI Grok',
      tagline: 'xAI API',
      endpoint: 'api.x.ai/v1/chat/completions',
      privacy: 'Private API Key (BYOK)',
      models: [
        { id: 'grok-3', label: 'Grok-3 (Live Research)', latencyMs: 650, costPer1k: '$4.80' },
        { id: 'grok-3-mini', label: 'Grok-3 Mini (Fast Triage)', latencyMs: 340, costPer1k: '$0.95' }
      ]
    },
    deepseek: {
      id: 'deepseek',
      name: 'DeepSeek / Groq',
      tagline: 'Low-Cost Fast',
      endpoint: 'api.groq.com/openai/v1/chat',
      privacy: 'Dedicated inference cluster',
      models: [
        { id: 'deepseek-v3', label: 'DeepSeek-V3 (Cost Efficient)', latencyMs: 520, costPer1k: '$0.45' },
        { id: 'llama-3.3-70b-groq', label: 'Llama 3.3 70B on Groq (Instant)', latencyMs: 210, costPer1k: '$0.55' }
      ]
    },
    custom: {
      id: 'custom',
      name: 'Custom / Self-Hosted',
      tagline: 'OpenRouter / VPC',
      endpoint: 'vpc.yourcompany.internal/v1/chat',
      privacy: '100% On-Prem / Private Cloud',
      models: [
        { id: 'openrouter-auto', label: 'OpenRouter Multi-Model Router', latencyMs: 580, costPer1k: 'Dynamic' },
        { id: 'azure-openai-vpc', label: 'Azure OpenAI Private Endpoint', latencyMs: 690, costPer1k: 'Enterprise' },
        { id: 'ollama-qwen-72b', label: 'Private Ollama / vLLM Cluster', latencyMs: 490, costPer1k: 'Fixed Infra' }
      ]
    }
  };

  const PROVIDER_LIST = Object.values(PROVIDERS);

  function loadSelection() {
    let providerId = 'openai';
    let modelId = 'gpt-4.1';
    try {
      const savedP = localStorage.getItem('aces_agents_provider');
      const savedM = localStorage.getItem('aces_agents_model');
      if (savedP && PROVIDERS[savedP]) {
        providerId = savedP;
        const p = PROVIDERS[savedP];
        modelId = p.models.some((m) => m.id === savedM) ? savedM : p.models[0].id;
      }
    } catch {
      /* ignore storage restrictions */
    }
    return { providerId, modelId };
  }

  function saveSelection(providerId, modelId) {
    try {
      localStorage.setItem('aces_agents_provider', providerId);
      localStorage.setItem('aces_agents_model', modelId);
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

  /* ---------- Reusable Provider Dock Renderer ---------- */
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
            <div class="provider-dock__sub">Switch models anytime—no vendor lock-in. Connect your own API key (BYOK) or managed billing.</div>
          </div>
          <span style="font-family:var(--font-mono); font-size:11px; font-weight:700; color:var(--ag-green); background:var(--ag-green-soft); padding:4px 10px; border-radius:999px;">
            CONNECTED: ${escapeHtml(provider.name)} · ${escapeHtml(model.id)}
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
            <small>Avg Agent Latency</small>
            <strong>${model.latencyMs} ms</strong>
          </div>
          <div class="provider-stat">
            <small>Est. Cost / 1,000 Tasks</small>
            <strong>${escapeHtml(model.costPer1k)}</strong>
          </div>
          <div class="provider-stat">
            <small>Data &amp; Endpoint</small>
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

  /* ---------- Dedicated Company AI Agent Website Engine ---------- */
  function initCompanyAgentDemo(cfg) {
    const agents = cfg.agents.map((a) => ({ ...a }));
    const traces = [
      {
        agent: `${agents[0].name} (${agents[0].role})`,
        action: cfg.initialTrace,
        provider: 'OpenAI',
        model: 'gpt-4.1',
        latency: '680 ms',
        tokens: '842 tok',
        time: '2m ago'
      }
    ];

    let activeScenarioIdx = 0;
    let approvedCount = cfg.initialApproved || 14;
    let lastOutputApproved = false;

    const kpiEl = document.getElementById('companyKpis');
    const rosterEl = document.getElementById('agentRosterGrid');
    const scenarioChipsEl = document.getElementById('scenarioChips');
    const outputCardEl = document.getElementById('agentOutputCard');
    const traceListEl = document.getElementById('apiTraceList');
    const customCmdForm = document.getElementById('customCmdForm');
    const customCmdInput = document.getElementById('customCmdInput');

    const dock = mountProviderDock('providerDock', (selected) => {
      traces.unshift({
        agent: 'Model Router',
        action: `Switched active AI backend to ${selected.provider.name} (${selected.model.id}) via ${selected.provider.endpoint}`,
        provider: selected.provider.name,
        model: selected.model.id,
        latency: `${selected.model.latencyMs} ms`,
        tokens: 'config sync',
        time: 'Just now'
      });
      renderKpis();
      renderOutput(cfg.scenarios[activeScenarioIdx], false);
      renderTraces();
    });

    function currentAI() {
      return dock ? dock.getConfig() : { provider: PROVIDERS.openai, model: PROVIDERS.openai.models[0] };
    }

    function renderKpis() {
      if (!kpiEl) return;
      const { provider, model } = currentAI();
      const activeAgents = agents.filter((a) => a.active).length;
      const totalTasks = agents.reduce((s, a) => s + a.completed, 0);

      kpiEl.innerHTML = `
        <div class="kpi-card">
          <span>Active AI Employees</span>
          <strong>${activeAgents} / ${agents.length}</strong>
          <small>24/7 company coverage</small>
        </div>
        <div class="kpi-card">
          <span>Tasks Handled This Week</span>
          <strong>${totalTasks}</strong>
          <small>${approvedCount} manager-approved</small>
        </div>
        <div class="kpi-card">
          <span>Active AI Provider</span>
          <strong style="font-size:19px;">${escapeHtml(provider.name)}</strong>
          <small>${escapeHtml(model.id)} · ${model.latencyMs}ms</small>
        </div>
        <div class="kpi-card">
          <span>Est. API Cost / 1k Tasks</span>
          <strong>${escapeHtml(model.costPer1k)}</strong>
          <small>${escapeHtml(provider.privacy)}</small>
        </div>
      `;
    }

    function renderRoster() {
      if (!rosterEl) return;
      rosterEl.innerHTML = agents.map((a) => `
        <article class="roster-card ${a.active ? '' : 'is-paused'}">
          <div class="roster-card__top">
            <span class="roster-avatar">${escapeHtml(a.initials)}</span>
            <span class="roster-pill ${a.active ? '' : 'roster-pill--paused'}">${a.active ? 'ONLINE' : 'PAUSED'}</span>
          </div>
          <h3>${escapeHtml(a.name)}</h3>
          <div class="roster-role">${escapeHtml(a.role)}</div>
          <p>${escapeHtml(a.desc)}</p>
          <div class="roster-tools">
            ${a.tools.map((t) => `<span>${escapeHtml(t)}</span>`).join('')}
          </div>
          <div class="roster-foot">
            <span>${a.completed} tasks done</span>
            <button type="button" class="btn btn--secondary btn--sm" data-toggle-agent="${a.id}">
              ${a.active ? 'Pause' : 'Activate'}
            </button>
          </div>
        </article>
      `).join('');

      rosterEl.querySelectorAll('[data-toggle-agent]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const ag = agents.find((x) => x.id === btn.getAttribute('data-toggle-agent'));
          if (!ag) return;
          ag.active = !ag.active;
          const { provider, model } = currentAI();
          traces.unshift({
            agent: `${ag.name} (${ag.role})`,
            action: ag.active ? 'Resumed automated queue.' : 'Paused by company manager.',
            provider: provider.name,
            model: model.id,
            latency: '—',
            tokens: 'status',
            time: 'Just now'
          });
          renderKpis();
          renderRoster();
          renderTraces();
        });
      });
    }

    function renderScenarioChips() {
      if (!scenarioChipsEl) return;
      scenarioChipsEl.innerHTML = cfg.scenarios.map((sc, idx) => `
        <button type="button" class="scenario-chip ${idx === activeScenarioIdx ? 'is-active' : ''}" data-sc-idx="${idx}">
          ${escapeHtml(sc.label)}
        </button>
      `).join('');

      scenarioChipsEl.querySelectorAll('[data-sc-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeScenarioIdx = Number(btn.getAttribute('data-sc-idx'));
          lastOutputApproved = false;
          const sc = cfg.scenarios[activeScenarioIdx];
          const { provider, model } = currentAI();
          const ag = agents.find((a) => a.id === sc.agentId) || agents[0];
          ag.completed += 1;

          traces.unshift({
            agent: `${ag.name} (${ag.role})`,
            action: `Executed "${sc.label}" — ${sc.traceSummary}`,
            provider: provider.name,
            model: model.id,
            latency: `${model.latencyMs + Math.floor(Math.random() * 90)} ms`,
            tokens: `${sc.tokens || 760} tok`,
            time: 'Just now'
          });

          renderScenarioChips();
          renderKpis();
          renderRoster();
          renderOutput(sc, false);
          renderTraces();
        });
      });
    }

    function renderOutput(sc, isCustom) {
      if (!outputCardEl) return;
      const { provider, model } = currentAI();
      const ag = agents.find((a) => a.id === sc.agentId) || agents[0];

      outputCardEl.innerHTML = `
        <div class="agent-output-meta">
          <span><strong>Handled by:</strong> ${escapeHtml(ag.name)} · ${escapeHtml(ag.role)}</span>
          <span><strong>Model:</strong> ${escapeHtml(provider.name)} / ${escapeHtml(model.id)}</span>
        </div>
        <div style="font-size:12.5px; color:var(--ag-body);">
          <strong>${isCustom ? 'Manager Instruction:' : 'Incoming Trigger:'}</strong> ${escapeHtml(sc.trigger)}
        </div>
        <div class="agent-output-body">${escapeHtml(sc.response)}</div>
        <div class="agent-output-actions">
          <span style="font-size:12px; color:var(--ag-muted);">Tool actions: <strong>${escapeHtml(sc.toolAction)}</strong></span>
          <button type="button" class="btn ${lastOutputApproved ? 'btn--secondary' : 'btn--primary'} btn--sm" id="approveAgentActionBtn">
            ${lastOutputApproved ? '✓ Approved & Executed' : `${escapeHtml(sc.approveLabel || 'Approve & Execute Action →')}`}
          </button>
        </div>
      `;

      const approveBtn = document.getElementById('approveAgentActionBtn');
      if (approveBtn) {
        approveBtn.addEventListener('click', () => {
          if (lastOutputApproved) return;
          lastOutputApproved = true;
          approvedCount += 1;
          traces.unshift({
            agent: 'Manager Approval',
            action: `Approved ${ag.name}'s action: ${sc.toolAction}`,
            provider: provider.name,
            model: model.id,
            latency: 'Instant',
            tokens: 'webhook ok',
            time: 'Just now'
          });
          renderKpis();
          renderOutput(sc, isCustom);
          renderTraces();
        });
      }
    }

    function renderTraces() {
      if (!traceListEl) return;
      traceListEl.innerHTML = traces.slice(0, 10).map((t) => `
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

    if (customCmdForm && customCmdInput) {
      customCmdForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const prompt = customCmdInput.value.trim();
        if (!prompt) return;
        const { provider, model } = currentAI();
        const activeAgent = agents.find((a) => a.active) || agents[0];
        activeAgent.completed += 1;
        lastOutputApproved = false;

        const customScenario = {
          agentId: activeAgent.id,
          trigger: prompt,
          toolAction: `Prepared live execution plan via ${provider.endpoint}`,
          approveLabel: 'Approve & Dispatch →',
          response:
`[${provider.name} · ${model.id} — Task Ready]

I analyzed your request for ${cfg.companyName}: "${prompt}"

1. Checked live company records and connected tools (${activeAgent.tools.join(', ')}).
2. Drafted the customer/internal message in ${cfg.companyName}'s approved brand tone.
3. Queued follow-up logging and audit trail with zero manual copy-pasting.

Click "Approve & Dispatch" below to execute immediately or switch AI providers above to compare latency and cost.`
        };

        traces.unshift({
          agent: `${activeAgent.name} (${activeAgent.role})`,
          action: `Processed custom instruction: "${prompt}"`,
          provider: provider.name,
          model: model.id,
          latency: `${model.latencyMs} ms`,
          tokens: '694 tok',
          time: 'Just now'
        });

        customCmdInput.value = '';
        renderKpis();
        renderRoster();
        renderOutput(customScenario, true);
        renderTraces();
      });
    }

    renderKpis();
    renderRoster();
    renderScenarioChips();
    renderOutput(cfg.scenarios[0], false);
    renderTraces();
  }

  /* ---------- Landing Page Boot (mobile nav + scroll progress + provider dock) ---------- */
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
    initCompanyAgentDemo,
    initLanding
  };
})(window);
