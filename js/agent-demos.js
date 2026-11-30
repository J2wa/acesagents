/* ==========================================================================
   ACES INTELLIGENCE | AGENTS — 6 Dedicated Interactive Agent Workbenches
   ========================================================================== */

(function (window) {
  'use strict';

  const { mountProviderDock, renderTraceList, escapeHtml } = window.AcesAgents;

  function setupPageShell(initialTraces, onProviderChange) {
    const traces = [...initialTraces];
    const dock = mountProviderDock('providerDock', (cfg) => {
      traces.unshift({
        agent: 'AI Provider Router',
        action: `Switched active provider to ${cfg.provider.name} (${cfg.model.id})`,
        provider: cfg.provider.name,
        model: cfg.model.id,
        latency: `${cfg.model.latencyMs} ms`,
        tokens: 'config',
        time: 'Just now'
      });
      renderTraceList('apiTraceList', traces);
      if (onProviderChange) onProviderChange(cfg);
    });

    function pushTrace(agent, action, tokens) {
      const { provider, model } = dock.getConfig();
      traces.unshift({
        agent,
        action,
        provider: provider.name,
        model: model.id,
        latency: `${model.latencyMs + Math.floor(Math.random() * 65)} ms`,
        tokens: tokens || '640 tok',
        time: 'Just now'
      });
      renderTraceList('apiTraceList', traces);
    }

    renderTraceList('apiTraceList', traces);
    return { dock, pushTrace };
  }

  /* ========================================================================
     1. BOOKING CONCIERGE (Salons, spas, and service shops)
     ======================================================================== */
  function bootAgent1() {
    const slots = [
      { time: '3:00 PM', maris: 'Elena V. (Scalp Spa)', rico: 'Open' },
      { time: '3:45 PM', maris: 'Open', rico: 'Marco T. (Trim)' },
      { time: '4:00 PM', maris: 'Open', rico: 'Paolo R. (Fade)' },
      { time: '4:30 PM', maris: 'Open', rico: 'Open', match: true },
      { time: '5:15 PM', maris: 'Sofia L. (Gloss)', rico: 'Open' },
      { time: '6:00 PM', maris: 'Open', rico: 'Open', match: true }
    ];

    let step = 'idle'; // idle | proposed | booked
    let selectedSlot = '4:30 PM';
    let guest1 = 'Camille';
    let guest2 = 'Camille’s Sister (Bea)';

    const shell = setupPageShell(
      [{ agent: 'Booking Concierge', action: 'Synced Saturday calendars for Maris Santos & Rico Dizon.', provider: 'OpenAI', model: 'gpt-6.2-astra', latency: '620 ms', tokens: '410 tok', time: '1m ago' }],
      () => render()
    );

    const mount = document.getElementById('agentWorkspace');

    function render() {
      const { provider, model } = shell.dock.getConfig();
      mount.innerHTML = `
        <div class="live-data-box">
          <div class="live-data-box__head">
            <h3>Saturday Stylist Calendars (Live)</h3>
            <span class="tag-blue">${step === 'booked' ? '2 Paired Appointments Confirmed' : 'Checking Maris & Rico after 4:00 PM'}</span>
          </div>
          <div class="live-table-hint" aria-hidden="true"><span>← Swipe to view all columns →</span></div>
          <div class="live-table-wrap">
            <table class="live-table">
              <thead>
                <tr><th>Saturday Time</th><th>Maris Santos (Director)</th><th>Rico Dizon (Senior)</th><th>Paired Status</th></tr>
              </thead>
              <tbody>
                ${slots.map((s) => {
                  const isBookedHere = step === 'booked' && s.time === selectedSlot;
                  const mCell = isBookedHere ? `<span class="tag-ok">Booked: ${escapeHtml(guest1)}</span>` : s.maris === 'Open' ? '<span class="tag-blue">Open</span>' : escapeHtml(s.maris);
                  const rCell = isBookedHere ? `<span class="tag-ok">Booked: ${escapeHtml(guest2)}</span>` : s.rico === 'Open' ? '<span class="tag-blue">Open</span>' : escapeHtml(s.rico);
                  const status = isBookedHere
                    ? '<span class="tag-ok">Confirmed Together</span>'
                    : s.match
                    ? '<span class="tag-ok">Both Open (After 4 PM)</span>'
                    : '<span class="tag-no">Not Paired</span>';
                  return `<tr style="${s.time === selectedSlot && step !== 'idle' ? 'background:var(--ag-green-soft);' : ''}">
                    <td style="font-family:var(--font-mono); font-weight:700;">${s.time}</td>
                    <td>${mCell}</td>
                    <td>${rCell}</td>
                    <td>${status}</td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="panel">
          <div class="panel__head">
            <h2>Try Customer Request</h2>
            <span style="font-family:var(--font-mono); font-size:11px; color:var(--ag-muted);">${escapeHtml(provider.name)} · ${escapeHtml(model.id)}</span>
          </div>
          <div class="panel__body">
            <div class="prompt-quote">“My sister and I want haircuts after 4 on Saturday. Can we go at the same time?”</div>
            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:14px;">
              <button type="button" class="btn btn--primary" id="a1RunPrompt">Ask Booking Concierge</button>
              ${step === 'booked' ? '<button type="button" class="btn btn--secondary" id="a1Reset">Reset Calendar</button>' : ''}
            </div>

            ${step === 'idle' ? `<p style="font-size:13.5px; color:var(--ag-muted); margin:0;">Click “Ask Booking Concierge” to watch the agent check both stylists’ Saturday calendars after 4:00 PM and propose matching side-by-side times.</p>` : ''}

            ${step === 'proposed' ? `
              <div class="agent-output-card">
                <div class="agent-output-meta">
                  <span><strong>Booking Concierge</strong> checked Maris Santos &amp; Rico Dizon</span>
                  <span>2 matching slots found after 4:00 PM</span>
                </div>
                <div class="agent-output-body">Yes! I checked both Maris Santos and Rico Dizon’s Saturday calendars after 4:00 PM. 4:00 PM only has one stylist free, and 5:15 PM is partially booked—but both stylists are open at the exact same time for two haircuts (45 min · ₱950 each) at:

• Saturday 4:30 PM — Maris &amp; Rico (Side-by-side chairs)
• Saturday 6:00 PM — Maris &amp; Rico (Side-by-side chairs)

Pick your preferred paired slot and confirm to lock in both appointments at once:</div>
                <div class="option-grid">
                  <button type="button" class="option-card ${selectedSlot === '4:30 PM' ? 'is-selected' : ''}" data-pick-time="4:30 PM">
                    <strong>Saturday 4:30 PM</strong>
                    <span>Maris Santos + Rico Dizon · Both Open</span>
                  </button>
                  <button type="button" class="option-card ${selectedSlot === '6:00 PM' ? 'is-selected' : ''}" data-pick-time="6:00 PM">
                    <strong>Saturday 6:00 PM</strong>
                    <span>Maris Santos + Rico Dizon · Both Open</span>
                  </button>
                </div>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(190px, 1fr)); gap:8px;">
                  <input id="a1Guest1" class="ag-input" value="${escapeHtml(guest1)}" aria-label="Guest 1 name">
                  <input id="a1Guest2" class="ag-input" value="${escapeHtml(guest2)}" aria-label="Guest 2 name">
                </div>
                <div class="agent-output-actions">
                  <span style="font-size:12px; color:var(--ag-muted);">Total: ₱1,900 (2 haircuts · 45 min)</span>
                  <button type="button" class="btn btn--primary" id="a1ConfirmBoth">Confirm Both Appointments</button>
                </div>
              </div>
            ` : ''}

            ${step === 'booked' ? `
              <div class="agent-output-card" style="background:var(--ag-green-soft); border-color:#B2E0CC;">
                <div class="agent-output-meta">
                  <span style="color:var(--ag-green); font-weight:700;">BOTH APPOINTMENTS CONFIRMED</span>
                  <span>Refs: #BC-441A &amp; #BC-441B</span>
                </div>
                <div class="agent-output-body">All set! Both Saturday ${selectedSlot} haircuts are booked together:

1. ${escapeHtml(guest1)} — Haircut &amp; Blowout with Maris Santos · Sat ${selectedSlot}
2. ${escapeHtml(guest2)} — Haircut &amp; Blowout with Rico Dizon · Sat ${selectedSlot}

SMS confirmations and a 24-hour reminder have been scheduled automatically, and the front-desk calendar above is updated.</div>
              </div>
            ` : ''}
          </div>
        </div>
      `;

      const runBtn = document.getElementById('a1RunPrompt');
      if (runBtn) {
        runBtn.addEventListener('click', () => {
          step = 'proposed';
          shell.pushTrace('Booking Concierge', 'Checked Maris & Rico Saturday calendars after 4 PM; found 4:30 PM & 6:00 PM paired openings.', '710 tok');
          render();
        });
      }

      mount.querySelectorAll('[data-pick-time]').forEach((b) => {
        b.addEventListener('click', () => {
          selectedSlot = b.getAttribute('data-pick-time');
          render();
        });
      });

      const confirmBtn = document.getElementById('a1ConfirmBoth');
      if (confirmBtn) {
        confirmBtn.addEventListener('click', () => {
          const g1 = document.getElementById('a1Guest1');
          const g2 = document.getElementById('a1Guest2');
          if (g1) guest1 = g1.value.trim() || guest1;
          if (g2) guest2 = g2.value.trim() || guest2;
          step = 'booked';
          shell.pushTrace('Booking Concierge', `Booked paired appointments at Sat ${selectedSlot} for ${guest1} (Maris) & ${guest2} (Rico).`, '540 tok');
          render();
        });
      }

      const resetBtn = document.getElementById('a1Reset');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          step = 'idle';
          render();
        });
      }
    }

    render();
  }

  /* ========================================================================
     2. LEAD & QUOTE ASSISTANT (Cleaners, contractors, event suppliers)
     ======================================================================== */
  function bootAgent2() {
    let step = 'idle'; // idle | ask | quoted
    let baths = 2;
    let sizeTier = 'medium'; // small (<60) | medium (60-90) | large (90+)
    let addAppliances = true;
    let addBalcony = false;
    let clientName = 'Hannah Morales';
    let clientEmail = 'hannah.morales@gmail.com';
    let leads = [
      { id: 'LD-4091', client: 'David Sy', job: 'Post-renovation 3BR House', total: '₱9,400', status: 'Follow-up Thu' }
    ];

    const RATE = {
      base2br: 4200,
      extraBath: 650,
      sizeAdj: { small: 0, medium: 450, large: 1100 },
      appliances: 900,
      balcony: 450,
      fridayRush: 300
    };

    const shell = setupPageShell(
      [{ agent: 'Lead & Quote Assistant', action: 'Loaded ClearSpace Cleaning 2026 Move-Out Rate Card.', provider: 'OpenAI', model: 'gpt-6.2-astra', latency: '620 ms', tokens: '380 tok', time: '2m ago' }],
      () => render()
    );

    const mount = document.getElementById('agentWorkspace');

    function calcQuote() {
      const items = [
        ['2-Bedroom Condo Move-Out Base', RATE.base2br],
        [`Size Adjustment (${sizeTier === 'small' ? 'Under 60 sqm' : sizeTier === 'medium' ? '60–90 sqm' : '90+ sqm'})`, RATE.sizeAdj[sizeTier]]
      ];
      if (baths > 1) items.push([`Extra Bathroom Deep Sanitize (${baths - 1})`, (baths - 1) * RATE.extraBath]);
      if (addAppliances) items.push(['Inside Fridge & Oven Degreasing', RATE.appliances]);
      if (addBalcony) items.push(['Balcony Glass & Floor Wash', RATE.balcony]);
      items.push(['Friday Priority Crew Slot', RATE.fridayRush]);
      const total = items.reduce((s, [, v]) => s + v, 0);
      return { items, total };
    }

    function render() {
      const { provider, model } = shell.dock.getConfig();
      const q = calcQuote();

      mount.innerHTML = `
        <div class="live-data-box">
          <div class="live-data-box__head">
            <h3>Company Rate Card &amp; Live Leads</h3>
            <span class="tag-blue">${leads.length} Active CRM Lead${leads.length === 1 ? '' : 's'}</span>
          </div>
          <div class="dual-drafts">
            <div class="live-table-hint" aria-hidden="true"><span>← Swipe to view all columns →</span></div>
          <div class="live-table-wrap">
              <table class="live-table">
                <thead><tr><th>Rate Card Item</th><th>Rate</th></tr></thead>
                <tbody>
                  <tr><td>2BR Condo Move-Out Base (1 bath)</td><td style="font-family:var(--font-mono);">₱4,200</td></tr>
                  <tr><td>Additional Bathroom Deep Clean</td><td style="font-family:var(--font-mono);">+₱650</td></tr>
                  <tr><td>Inside Oven &amp; Fridge Add-On</td><td style="font-family:var(--font-mono);">+₱900</td></tr>
                  <tr><td>Balcony Glass &amp; Wash</td><td style="font-family:var(--font-mono);">+₱450</td></tr>
                </tbody>
              </table>
            </div>
            <div class="live-table-hint" aria-hidden="true"><span>← Swipe to view all columns →</span></div>
          <div class="live-table-wrap">
              <table class="live-table">
                <thead><tr><th>Lead #</th><th>Client &amp; Job</th><th>Estimate</th><th>Status</th></tr></thead>
                <tbody>
                  ${leads.map((l) => `<tr>
                    <td style="font-family:var(--font-mono); font-weight:700;">${l.id}</td>
                    <td><strong>${escapeHtml(l.client)}</strong><br><span style="font-size:11.5px; color:var(--ag-muted);">${escapeHtml(l.job)}</span></td>
                    <td style="font-family:var(--font-mono); font-weight:700;">${l.total}</td>
                    <td><span class="tag-ok">${l.status}</span></td>
                  </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="panel">
          <div class="panel__head">
            <h2>Try Customer Inquiry</h2>
            <span style="font-family:var(--font-mono); font-size:11px; color:var(--ag-muted);">${escapeHtml(provider.name)} · ${escapeHtml(model.id)}</span>
          </div>
          <div class="panel__body">
            <div class="prompt-quote">“I need a move-out clean for a two-bedroom condo on Friday. Can you send me an estimate?”</div>
            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:14px;">
              <button type="button" class="btn btn--primary" id="a2Start">Ask Lead &amp; Quote Assistant</button>
            </div>

            ${step === 'idle' ? `<p style="font-size:13.5px; color:var(--ag-muted); margin:0;">Click above to see the assistant ask for the missing scope details before calculating an exact estimate from the rate card.</p>` : ''}

            ${step === 'ask' ? `
              <div class="agent-output-card">
                <div class="agent-output-meta">
                  <span><strong>Lead &amp; Quote Assistant</strong> · Step 1: Collect Missing Details</span>
                  <span>Rate card verified</span>
                </div>
                <div class="agent-output-body">Happy to send a Friday move-out estimate for your two-bedroom condo! Before I calculate the exact total from our rate card, could you confirm 3 quick details?</div>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:10px;">
                  <div>
                    <label style="display:block; font-size:12px; font-weight:700; margin-bottom:4px;">How many bathrooms?</label>
                    <select id="a2Baths" class="provider-select">
                      <option value="1" ${baths === 1 ? 'selected' : ''}>1 Bathroom</option>
                      <option value="2" ${baths === 2 ? 'selected' : ''}>2 Bathrooms (+₱650)</option>
                      <option value="3" ${baths === 3 ? 'selected' : ''}>3 Bathrooms (+₱1,300)</option>
                    </select>
                  </div>
                  <div>
                    <label style="display:block; font-size:12px; font-weight:700; margin-bottom:4px;">Approx. condo size</label>
                    <select id="a2Size" class="provider-select">
                      <option value="small" ${sizeTier === 'small' ? 'selected' : ''}>Under 60 sqm (Included)</option>
                      <option value="medium" ${sizeTier === 'medium' ? 'selected' : ''}>60–90 sqm (+₱450)</option>
                      <option value="large" ${sizeTier === 'large' ? 'selected' : ''}>90+ sqm (+₱1,100)</option>
                    </select>
                  </div>
                  <label style="font-size:13px; display:flex; align-items:center; gap:7px;"><input type="checkbox" id="a2App" ${addAppliances ? 'checked' : ''}> Include inside oven &amp; fridge (+₱900)</label>
                  <label style="font-size:13px; display:flex; align-items:center; gap:7px;"><input type="checkbox" id="a2Bal" ${addBalcony ? 'checked' : ''}> Include balcony glass wash (+₱450)</label>
                  <input id="a2Name" class="ag-input" value="${escapeHtml(clientName)}" placeholder="Your name">
                  <input id="a2Email" class="ag-input" value="${escapeHtml(clientEmail)}" placeholder="Email for estimate">
                </div>
                <div class="agent-output-actions">
                  <span style="font-size:12.5px; color:var(--ag-muted);">Live estimate preview: <strong>₱${q.total.toLocaleString()}</strong></span>
                  <button type="button" class="btn btn--primary" id="a2Generate">Calculate Estimate &amp; Save Lead</button>
                </div>
              </div>
            ` : ''}

            ${step === 'quoted' ? `
              <div class="agent-output-card" style="background:var(--ag-green-soft); border-color:#B2E0CC;">
                <div class="agent-output-meta">
                  <span style="color:var(--ag-green); font-weight:700;">ITEMIZED ESTIMATE SENT &amp; CRM LEAD CREATED</span>
                  <span>Lead #LD-4092 · Follow-up set for Thu 10 AM</span>
                </div>
                <div class="agent-output-body">Hi ${escapeHtml(clientName)}, here is your itemized Friday move-out cleaning estimate:\n\n${q.items.map(([k, v]) => `• ${k}: ₱${v.toLocaleString()}`).join('\n')}\n\nEstimated Total: ₱${q.total.toLocaleString()} (3-person crew · 4 hours · eco supplies included)\n\nWe saved your inquiry as Lead #LD-4092 and scheduled an automatic Thursday morning follow-up if you haven’t locked your Friday arrival window yet.</div>
                <div class="agent-output-actions">
                  <span style="font-size:12px; color:var(--ag-green);">Added to CRM Lead Table above</span>
                  <button type="button" class="btn btn--secondary btn--sm" id="a2Edit">Adjust Details</button>
                </div>
              </div>
            ` : ''}
          </div>
        </div>
      `;

      const startBtn = document.getElementById('a2Start');
      if (startBtn) {
        startBtn.addEventListener('click', () => {
          step = 'ask';
          shell.pushTrace('Lead & Quote Assistant', 'Detected missing scope variables (bathrooms, floor area, appliance add-ons); prompted buyer.', '580 tok');
          render();
        });
      }

      const bEl = document.getElementById('a2Baths');
      const sEl = document.getElementById('a2Size');
      const aEl = document.getElementById('a2App');
      const balEl = document.getElementById('a2Bal');
      if (bEl) bEl.addEventListener('change', () => { baths = Number(bEl.value); render(); });
      if (sEl) sEl.addEventListener('change', () => { sizeTier = sEl.value; render(); });
      if (aEl) aEl.addEventListener('change', () => { addAppliances = aEl.checked; render(); });
      if (balEl) balEl.addEventListener('change', () => { addBalcony = balEl.checked; render(); });

      const genBtn = document.getElementById('a2Generate');
      if (genBtn) {
        genBtn.addEventListener('click', () => {
          clientName = (document.getElementById('a2Name')?.value || clientName).trim();
          clientEmail = (document.getElementById('a2Email')?.value || clientEmail).trim();
          const finalQ = calcQuote();
          leads = [
            { id: 'LD-4092', client: clientName, job: `2BR/${baths}BA Condo Move-Out (Fri)`, total: `₱${finalQ.total.toLocaleString()}`, status: 'Quote Sent' },
            ...leads.filter((l) => l.id !== 'LD-4092')
          ];
          step = 'quoted';
          shell.pushTrace('Lead & Quote Assistant', `Calculated ₱${finalQ.total.toLocaleString()} itemized estimate from rate card & logged CRM Lead #LD-4092.`, '760 tok');
          render();
        });
      }

      const editBtn = document.getElementById('a2Edit');
      if (editBtn) editBtn.addEventListener('click', () => { step = 'ask'; render(); });
    }

    render();
  }

  /* ========================================================================
     3. ORDER RESOLUTION AGENT (Online shops and retailers)
     ======================================================================== */
  function bootAgent3() {
    let stock = [
      { sku: 'LMP-TERR', color: 'Terracotta (Original)', qty: 0, status: 'Sold Out' },
      { sku: 'LMP-SAND', color: 'Warm Sand', qty: 7, status: 'In Stock' },
      { sku: 'LMP-OLIV', color: 'Matte Olive', qty: 4, status: 'In Stock' }
    ];
    let step = 'idle'; // idle | remedies | confirmed
    let remedy = 'swap-sand'; // swap-sand | swap-olive | refund | credit

    const shell = setupPageShell(
      [{ agent: 'Order Resolution Agent', action: 'Loaded Order #ORD-7412, live SKU inventory, and 30-day Damaged-on-Arrival policy.', provider: 'OpenAI', model: 'gpt-6.2-astra', latency: '620 ms', tokens: '450 tok', time: '1m ago' }],
      () => render()
    );

    const mount = document.getElementById('agentWorkspace');

    const REMEDIES = {
      'swap-sand': { title: 'Free Replacement in Warm Sand', detail: 'Ships tomorrow · Keep/dispose broken lamp · ₱0 charge', summary: 'Replacement order #ORD-7412-R created for 1x Ceramic Table Lamp (Warm Sand). Warm Sand stock updated from 7 to 6.' },
      'swap-olive': { title: 'Free Replacement in Matte Olive', detail: 'Ships tomorrow · Keep/dispose broken lamp · ₱0 charge', summary: 'Replacement order #ORD-7412-R created for 1x Ceramic Table Lamp (Matte Olive). Matte Olive stock updated from 4 to 3.' },
      refund: { title: 'Partial Refund for 1 Lamp (₱2,450)', detail: 'Returned to Visa •••• 8821 in 2–4 business days', summary: 'Partial refund of ₱2,450 initiated to Visa •••• 8821 for 1 damaged Ceramic Table Lamp (Terracotta).' },
      credit: { title: '115% Instant Store Credit (₱2,818)', detail: 'Usable immediately on any item or Terracotta restock', summary: 'Instant store credit voucher of ₱2,818 issued to customer account and emailed immediately.' }
    };

    function render() {
      const { provider, model } = shell.dock.getConfig();
      mount.innerHTML = `
        <div class="live-data-box">
          <div class="live-data-box__head">
            <h3>Order #ORD-7412 &amp; Live Lamp Inventory</h3>
            <span class="tag-ok">Policy: 30-Day Damaged-on-Arrival Eligible</span>
          </div>
          <div class="dual-drafts">
            <div style="background:var(--ag-bg); border:1px solid var(--ag-line); border-radius:10px; padding:12px; font-size:13px;">
              <strong>Order #ORD-7412</strong> · Delivered Yesterday<br>
              Item: 2x Ceramic Table Lamp — Terracotta<br>
              Paid: ₱4,900 (₱2,450 each) via Visa •••• 8821<br>
              Return Rule: No return shipping needed for broken ceramic items.
            </div>
            <div class="live-table-hint" aria-hidden="true"><span>← Swipe to view all columns →</span></div>
          <div class="live-table-wrap">
              <table class="live-table">
                <thead><tr><th>SKU</th><th>Colorway</th><th>Stock</th></tr></thead>
                <tbody>
                  ${stock.map((s) => `<tr>
                    <td style="font-family:var(--font-mono);">${s.sku}</td>
                    <td>${escapeHtml(s.color)}</td>
                    <td>${s.qty === 0 ? '<span class="tag-no">0 · Sold Out</span>' : `<span class="tag-ok">${s.qty} In Stock</span>`}</td>
                  </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="panel">
          <div class="panel__head">
            <h2>Try Customer Message</h2>
            <span style="font-family:var(--font-mono); font-size:11px; color:var(--ag-muted);">${escapeHtml(provider.name)} · ${escapeHtml(model.id)}</span>
          </div>
          <div class="panel__body">
            <div class="prompt-quote">“I ordered two lamps. One arrived broken, and the color I bought is sold out. What can you do?”</div>
            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:14px;">
              <button type="button" class="btn btn--primary" id="a3Run">Ask Order Resolution Agent</button>
              ${step === 'confirmed' ? '<button type="button" class="btn btn--secondary" id="a3Reset">Reset Demo</button>' : ''}
            </div>

            ${step === 'idle' ? `<p style="font-size:13.5px; color:var(--ag-muted); margin:0;">Click above to watch the agent check Order #ORD-7412, verify Terracotta is sold out, inspect policy eligibility, and present approved resolutions.</p>` : ''}

            ${step === 'remedies' ? `
              <div class="agent-output-card">
                <div class="agent-output-meta">
                  <span><strong>Order Resolution Agent</strong> · Policy &amp; Stock Checked</span>
                  <span>4 eligible remedies ready</span>
                </div>
                <div class="agent-output-body">I’m really sorry one of your Ceramic Table Lamps arrived broken! I checked Order #ORD-7412 (delivered yesterday, fully covered under our 30-day Damaged-on-Arrival guarantee—no need to ship the broken lamp back).

Because Terracotta is currently sold out, you can choose any of these instant options:</div>
                <div class="option-grid">
                  ${Object.entries(REMEDIES).map(([k, r]) => `
                    <button type="button" class="option-card ${remedy === k ? 'is-selected' : ''}" data-pick-rem="${k}">
                      <strong>${r.title}</strong>
                      <span>${r.detail}</span>
                    </button>
                  `).join('')}
                </div>
                <div class="agent-output-actions">
                  <span style="font-size:12px; color:var(--ag-muted);">Selected: <strong>${REMEDIES[remedy].title}</strong></span>
                  <button type="button" class="btn btn--primary" id="a3Confirm">Confirm Chosen Resolution</button>
                </div>
              </div>
            ` : ''}

            ${step === 'confirmed' ? `
              <div class="agent-output-card" style="background:var(--ag-green-soft); border-color:#B2E0CC;">
                <div class="agent-output-meta">
                  <span style="color:var(--ag-green); font-weight:700;">RESOLUTION CONFIRMED &amp; LOGGED</span>
                  <span>Order #ORD-7412 Updated</span>
                </div>
                <div class="agent-output-body">${REMEDIES[remedy].summary}\n\nA confirmation email with your resolution reference has been queued automatically.</div>
              </div>
            ` : ''}
          </div>
        </div>
      `;

      const runBtn = document.getElementById('a3Run');
      if (runBtn) {
        runBtn.addEventListener('click', () => {
          step = 'remedies';
          shell.pushTrace('Order Resolution Agent', 'Verified #ORD-7412, confirmed Terracotta=0 stock, generated 4 policy-compliant remedies.', '740 tok');
          render();
        });
      }

      mount.querySelectorAll('[data-pick-rem]').forEach((b) => {
        b.addEventListener('click', () => { remedy = b.getAttribute('data-pick-rem'); render(); });
      });

      const confBtn = document.getElementById('a3Confirm');
      if (confBtn) {
        confBtn.addEventListener('click', () => {
          if (remedy === 'swap-sand') stock[1].qty = Math.max(0, stock[1].qty - 1);
          if (remedy === 'swap-olive') stock[2].qty = Math.max(0, stock[2].qty - 1);
          step = 'confirmed';
          shell.pushTrace('Order Resolution Agent', `Executed customer resolution: ${REMEDIES[remedy].title}.`, '510 tok');
          render();
        });
      }

      const resetBtn = document.getElementById('a3Reset');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          stock[1].qty = 7;
          stock[2].qty = 4;
          step = 'idle';
          render();
        });
      }
    }

    render();
  }

  /* ========================================================================
     4. STOCK REORDER ASSISTANT (Cafés, restaurants, small retailers)
     ======================================================================== */
  function bootAgent4() {
    let step = 'idle'; // idle | forecast | approved
    let poCases = 2; // 12 cartons per case = 24 cartons
    const currentStock = 14;
    const incomingSat = 12;
    const demandFriSatSun = 38; // Fri 10 + Sat 16 + Sun 12

    const shell = setupPageShell(
      [{ agent: 'Stock Reorder Assistant', action: 'Synced POS drink sales from last weekend & supplier Oatside delivery schedule.', provider: 'OpenAI', model: 'gpt-6.2-astra', latency: '620 ms', tokens: '460 tok', time: '2m ago' }],
      () => render()
    );

    const mount = document.getElementById('agentWorkspace');

    function render() {
      const { provider, model } = shell.dock.getConfig();
      const extraCartons = step === 'approved' ? poCases * 12 : 0;
      const totalSupply = currentStock + incomingSat + extraCartons;
      const balance = totalSupply - demandFriSatSun;

      mount.innerHTML = `
        <div class="live-data-box">
          <div class="live-data-box__head">
            <h3>Barista Oat Milk 1L — Weekend Stock Projection</h3>
            ${balance < 0 ? `<span class="tag-no">Expected Shortfall: ${balance} Cartons</span>` : `<span class="tag-ok">Weekend Covered (+${balance} Buffer)</span>`}
          </div>
          <div class="live-table-hint" aria-hidden="true"><span>← Swipe to view all columns →</span></div>
          <div class="live-table-wrap">
            <table class="live-table">
              <thead><tr><th>Metric</th><th>Cartons (1L)</th><th>Notes</th></tr></thead>
              <tbody>
                <tr><td>Current Stock on Hand</td><td style="font-family:var(--font-mono); font-weight:700;">14</td><td>Checked POS inventory at 8:00 AM</td></tr>
                <tr><td>Scheduled Sat AM Delivery</td><td style="font-family:var(--font-mono); font-weight:700;">+12</td><td>Existing standing order (1 case)</td></tr>
                ${step === 'approved' ? `<tr style="background:var(--ag-green-soft);"><td><strong>Approved Rush PO #PO-2026-884</strong></td><td style="font-family:var(--font-mono); font-weight:700;">+${extraCartons}</td><td><span class="tag-ok">Dispatched to Pacific Dairy Supply</span></td></tr>` : ''}
                <tr><td>Projected Fri–Sun Usage (Last Weekend Pace)</td><td style="font-family:var(--font-mono); font-weight:700;">-38</td><td>Fri: 10 · Sat: 16 · Sun: 12 cartons</td></tr>
                <tr><td><strong>Projected Sunday Closing Balance</strong></td><td style="font-family:var(--font-mono); font-weight:800;">${balance >= 0 ? `+${balance}` : balance}</td><td>${balance < 0 ? '<span class="tag-warn">Runs out Saturday ~4:00 PM</span>' : '<span class="tag-ok">Healthy Monday opening buffer</span>'}</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="panel">
          <div class="panel__head">
            <h2>Try Manager Question</h2>
            <span style="font-family:var(--font-mono); font-size:11px; color:var(--ag-muted);">${escapeHtml(provider.name)} · ${escapeHtml(model.id)}</span>
          </div>
          <div class="panel__body">
            <div class="prompt-quote">“Will we have enough oat milk for the weekend if sales look like last Saturday?”</div>
            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:14px;">
              <button type="button" class="btn btn--primary" id="a4Run">Ask Stock Reorder Assistant</button>
              ${step === 'approved' ? '<button type="button" class="btn btn--secondary" id="a4Reset">Reset Forecast</button>' : ''}
            </div>

            ${step === 'idle' ? `<p style="font-size:13.5px; color:var(--ag-muted); margin:0;">Click above to compare live stock, recent weekend POS sales, and incoming deliveries—and draft an emergency purchase order.</p>` : ''}

            ${step === 'forecast' ? `
              <div class="agent-output-card">
                <div class="agent-output-meta">
                  <span><strong>Stock Reorder Assistant</strong> · Shortfall Detected</span>
                  <span>Supplier cutoff: Today 3:00 PM</span>
                </div>
                <div class="agent-output-body">No—at last weekend’s pace (38 cartons across Fri–Sun), we will run short by 12 cartons around Saturday 4:00 PM.

• On hand: 14 cartons + Sat AM standing delivery: 12 cartons = 26 cartons available
• Expected weekend demand: 38 cartons (Shortfall: -12 cartons)

I drafted Purchase Order #PO-2026-884 for Pacific Dairy Supply (Oatside Barista 1L · ₱1,980/case of 12). Choose case count and approve to send before the 3:00 PM cutoff:</div>
                <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
                  <label for="a4Cases" style="font-size:12.5px; font-weight:700;">Reorder quantity:</label>
                  <select id="a4Cases" class="provider-select" style="width:auto; max-width:100%;">
                    <option value="1" ${poCases === 1 ? 'selected' : ''}>1 Case (12 cartons · ₱1,980 — exact cover)</option>
                    <option value="2" ${poCases === 2 ? 'selected' : ''}>2 Cases (24 cartons · ₱3,960 — recommended buffer)</option>
                    <option value="3" ${poCases === 3 ? 'selected' : ''}>3 Cases (36 cartons · ₱5,940 — full week)</option>
                  </select>
                </div>
                <div class="agent-output-actions">
                  <span style="font-size:12px; color:var(--ag-muted);">Draft PO Total: <strong>₱${(poCases * 1980).toLocaleString()}</strong></span>
                  <button type="button" class="btn btn--primary" id="a4Approve">Approve &amp; Send Purchase Order</button>
                </div>
              </div>
            ` : ''}

            ${step === 'approved' ? `
              <div class="agent-output-card" style="background:var(--ag-green-soft); border-color:#B2E0CC;">
                <div class="agent-output-meta">
                  <span style="color:var(--ag-green); font-weight:700;">PURCHASE ORDER #PO-2026-884 APPROVED &amp; SENT</span>
                  <span>+${poCases * 12} Cartons Added to Friday Delivery</span>
                </div>
                <div class="agent-output-body">Sent PO #PO-2026-884 (${poCases} cases / ${poCases * 12} cartons · ₱${(poCases * 1980).toLocaleString()}) to orders@pacificdairy.ph for Friday 2:00 PM delivery. Your weekend projection above is now fully covered with a +${balance} carton buffer.</div>
              </div>
            ` : ''}
          </div>
        </div>
      `;

      const runBtn = document.getElementById('a4Run');
      if (runBtn) {
        runBtn.addEventListener('click', () => {
          step = 'forecast';
          shell.pushTrace('Stock Reorder Assistant', 'Calculated -12 carton weekend oat milk shortfall; drafted PO #PO-2026-884.', '720 tok');
          render();
        });
      }

      const casesSel = document.getElementById('a4Cases');
      if (casesSel) casesSel.addEventListener('change', () => { poCases = Number(casesSel.value); render(); });

      const appBtn = document.getElementById('a4Approve');
      if (appBtn) {
        appBtn.addEventListener('click', () => {
          step = 'approved';
          shell.pushTrace('Stock Reorder Assistant', `Manager approved PO #PO-2026-884 (${poCases * 12} cartons) sent to Pacific Dairy Supply.`, '490 tok');
          render();
        });
      }

      const resetBtn = document.getElementById('a4Reset');
      if (resetBtn) resetBtn.addEventListener('click', () => { step = 'idle'; render(); });
    }

    render();
  }

  /* ========================================================================
     5. SHIFT COVERAGE AGENT (Restaurants, stores, service teams)
     ======================================================================== */
  function bootAgent5() {
    const staff = [
      { id: 's1', name: 'Mina Dizon', hrs: 28, opener: true, satFree: true, eligible: true, reason: '28h + 8h = 36h (Under 40h OT cap) · Opening key certified · Available Sat' },
      { id: 's2', name: 'Jayson Tan', hrs: 30, opener: true, satFree: true, eligible: true, reason: '30h + 8h = 38h (Under 40h OT cap) · Opening key certified · Available Sat' },
      { id: 's3', name: 'Paolo Reyes', hrs: 35, opener: true, satFree: true, eligible: false, reason: 'Blocked: 35h + 8h = 43h (Triggers 3h overtime)' },
      { id: 's4', name: 'Bianca Lim', hrs: 24, opener: false, satFree: true, eligible: false, reason: 'Blocked: Not yet certified for 6 AM opening key / POS open' },
      { id: 's5', name: 'Rico Cruz', hrs: 26, opener: true, satFree: false, eligible: false, reason: 'Blocked: Marked unavailable on Saturday morning' }
    ];

    let step = 'idle'; // idle | ranked | sent
    let chosenId = 's1';

    const shell = setupPageShell(
      [{ agent: 'Shift Coverage Agent', action: 'Loaded weekly timesheets (40h OT limit) and Opening-Key permissions.', provider: 'OpenAI', model: 'gpt-6.2-astra', latency: '620 ms', tokens: '420 tok', time: '1m ago' }],
      () => render()
    );

    const mount = document.getElementById('agentWorkspace');

    function render() {
      const { provider, model } = shell.dock.getConfig();
      const chosen = staff.find((s) => s.id === chosenId) || staff[0];

      mount.innerHTML = `
        <div class="live-data-box">
          <div class="live-data-box__head">
            <h3>Team Availability &amp; Overtime Check (Sat 6:00 AM – 2:00 PM · 8h Shift)</h3>
            <span class="tag-blue">${step === 'sent' ? `Request Sent to ${escapeHtml(chosen.name)}` : '40-Hour Overtime Limit Enforced'}</span>
          </div>
          <div class="live-table-hint" aria-hidden="true"><span>← Swipe to view all columns →</span></div>
          <div class="live-table-wrap">
            <table class="live-table">
              <thead><tr><th>Team Member</th><th>Weekly Hrs</th><th>Opening Duties</th><th>Sat AM</th><th>Agent Evaluation</th></tr></thead>
              <tbody>
                ${staff.map((st) => `
                  <tr style="${step !== 'idle' && st.id === chosenId ? 'background:var(--ag-green-soft);' : ''}">
                    <td><strong>${escapeHtml(st.name)}</strong></td>
                    <td style="font-family:var(--font-mono);">${st.hrs}h / 40h</td>
                    <td>${st.opener ? '<span class="tag-ok">Certified</span>' : '<span class="tag-no">No Key</span>'}</td>
                    <td>${st.satFree ? '<span class="tag-ok">Free</span>' : '<span class="tag-no">Off</span>'}</td>
                    <td style="font-size:12px;">${st.eligible ? `<span class="tag-ok">Eligible</span> ${escapeHtml(st.reason)}` : `<span class="tag-no">Ineligible</span> ${escapeHtml(st.reason)}`}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="panel">
          <div class="panel__head">
            <h2>Try Manager Request</h2>
            <span style="font-family:var(--font-mono); font-size:11px; color:var(--ag-muted);">${escapeHtml(provider.name)} · ${escapeHtml(model.id)}</span>
          </div>
          <div class="panel__body">
            <div class="prompt-quote">“Our Saturday opener called in sick. Who can cover without going into overtime?”</div>
            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:14px;">
              <button type="button" class="btn btn--primary" id="a5Run">Ask Shift Coverage Agent</button>
              ${step === 'sent' ? '<button type="button" class="btn btn--secondary" id="a5Reset">Reset Roster</button>' : ''}
            </div>

            ${step === 'idle' ? `<p style="font-size:13.5px; color:var(--ag-muted); margin:0;">Click above to filter staff by opening-duty permissions, Saturday availability, and the 40-hour overtime threshold.</p>` : ''}

            ${step === 'ranked' ? `
              <div class="agent-output-card">
                <div class="agent-output-meta">
                  <span><strong>Shift Coverage Agent</strong> · 2 Overtime-Safe Replacements Found</span>
                  <span>3 staff excluded (OT / permissions / unavailable)</span>
                </div>
                <div class="option-grid">
                  ${staff.filter((s) => s.eligible).map((s) => `
                    <button type="button" class="option-card ${chosenId === s.id ? 'is-selected' : ''}" data-pick-staff="${s.id}">
                      <strong>${escapeHtml(s.name)} (${s.hrs}h + 8h = ${s.hrs + 8}h)</strong>
                      <span>Opening certified · Free Saturday · Zero overtime</span>
                    </button>
                  `).join('')}
                </div>
                <div class="agent-output-body">Draft Coverage Request SMS to ${escapeHtml(chosen.name)}:

“Hi ${escapeHtml(chosen.name.split(' ')[0])}! Our Saturday 6:00 AM–2:00 PM opener called in sick. Since you’re certified for opening duties and at ${chosen.hrs} hours this week (${chosen.hrs + 8}h total, no overtime), would you like to pick up Saturday’s opening shift? Reply YES to confirm on the schedule!”</div>
                <div class="agent-output-actions">
                  <span style="font-size:12px; color:var(--ag-muted);">Channel: WhatsApp &amp; SMS · Fallback: Jayson Tan if no reply in 30m</span>
                  <button type="button" class="btn btn--primary" id="a5Send">Send Coverage Request</button>
                </div>
              </div>
            ` : ''}

            ${step === 'sent' ? `
              <div class="agent-output-card" style="background:var(--ag-green-soft); border-color:#B2E0CC;">
                <div class="agent-output-meta">
                  <span style="color:var(--ag-green); font-weight:700;">COVERAGE REQUEST DISPATCHED</span>
                  <span>Sent to ${escapeHtml(chosen.name)}</span>
                </div>
                <div class="agent-output-body">Sent shift coverage request to ${escapeHtml(chosen.name)} for Saturday 6:00 AM – 2:00 PM (projected weekly total: ${chosen.hrs + 8}h · ₱0 overtime). Automatic fallback reminder queued for 30 minutes if unanswered.</div>
              </div>
            ` : ''}
          </div>
        </div>
      `;

      const runBtn = document.getElementById('a5Run');
      if (runBtn) {
        runBtn.addEventListener('click', () => {
          step = 'ranked';
          shell.pushTrace('Shift Coverage Agent', 'Evaluated 5 staff; ranked Mina Dizon (36h) & Jayson Tan (38h) as eligible without OT.', '670 tok');
          render();
        });
      }

      mount.querySelectorAll('[data-pick-staff]').forEach((b) => {
        b.addEventListener('click', () => { chosenId = b.getAttribute('data-pick-staff'); render(); });
      });

      const sendBtn = document.getElementById('a5Send');
      if (sendBtn) {
        sendBtn.addEventListener('click', () => {
          step = 'sent';
          shell.pushTrace('Shift Coverage Agent', `Sent Saturday opening shift request to ${chosen.name} via SMS/WhatsApp.`, '430 tok');
          render();
        });
      }

      const resetBtn = document.getElementById('a5Reset');
      if (resetBtn) resetBtn.addEventListener('click', () => { step = 'idle'; render(); });
    }

    render();
  }

  /* ========================================================================
     6. CAMPAIGN LAUNCH ASSISTANT (Local businesses, franchises, marketing)
     ======================================================================== */
  function bootAgent6() {
    let step = 'idle'; // idle | drafted | launched
    let discountPct = 10;
    let blockedNotice = '';

    const shell = setupPageShell(
      [{ agent: 'Campaign Launch Assistant', action: 'Loaded 8 open Tuesday slots and Atelier Maris brand rules (Max discount: 10%).', provider: 'OpenAI', model: 'gpt-6.2-astra', latency: '620 ms', tokens: '440 tok', time: '1m ago' }],
      () => render()
    );

    const mount = document.getElementById('agentWorkspace');

    function render() {
      const { provider, model } = shell.dock.getConfig();
      const promoPrice = Math.round(950 * (1 - discountPct / 100));

      mount.innerHTML = `
        <div class="live-data-box">
          <div class="live-data-box__head">
            <h3>Tuesday Open Slots (8) &amp; Brand Guardrails</h3>
            <span class="tag-ok">Guardrail Active: Max Discount 10%</span>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px;">
            <span class="tag-blue">10:00 AM · Maris</span>
            <span class="tag-blue">10:30 AM · Rico</span>
            <span class="tag-blue">11:30 AM · Maris</span>
            <span class="tag-blue">1:00 PM · Lea</span>
            <span class="tag-blue">1:30 PM · Rico</span>
            <span class="tag-blue">2:30 PM · Maris</span>
            <span class="tag-blue">3:30 PM · Rico</span>
            <span class="tag-blue">4:00 PM · Lea</span>
          </div>
          <div style="font-size:12.5px; color:var(--ag-muted);">
            Brand tone: Warm, calm, boutique (no ALL-CAPS flash-sale hype) · Hard margin cap: <strong>10% maximum discount</strong> · Booking link auto-tagged <code>?campaign=tuesday-refresh</code>
          </div>
        </div>

        <div class="panel">
          <div class="panel__head">
            <h2>Try Owner Request</h2>
            <span style="font-family:var(--font-mono); font-size:11px; color:var(--ag-muted);">${escapeHtml(provider.name)} · ${escapeHtml(model.id)}</span>
          </div>
          <div class="panel__body">
            <div class="prompt-quote">“Our salon has eight empty Tuesday slots. Build a promotion that stays within a 10% discount.”</div>
            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:14px;">
              <button type="button" class="btn btn--primary" id="a6Run">Build Tuesday Promotion</button>
              ${step === 'launched' ? '<button type="button" class="btn btn--secondary" id="a6Reset">Edit Campaign</button>' : ''}
            </div>

            ${step === 'idle' ? `<p style="font-size:13.5px; color:var(--ag-muted); margin:0;">Click above to generate both an on-brand customer email and social media post capped strictly at 10% off with a live booking link.</p>` : ''}

            ${step === 'drafted' ? `
              <div class="agent-output-card">
                <div class="agent-output-meta">
                  <span><strong>Campaign Launch Assistant</strong> · Email + Social Draft Ready</span>
                  <span>Margin check: ${discountPct}% (Within 10% cap)</span>
                </div>

                <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
                  <span style="font-size:12px; font-weight:700; color:var(--ag-muted);">Test Discount Cap:</span>
                  <button type="button" class="btn ${discountPct === 5 ? 'btn--primary' : 'btn--secondary'} btn--sm" data-disc="5">5% Off (₱903)</button>
                  <button type="button" class="btn ${discountPct === 8 ? 'btn--primary' : 'btn--secondary'} btn--sm" data-disc="8">8% Off (₱874)</button>
                  <button type="button" class="btn ${discountPct === 10 ? 'btn--primary' : 'btn--secondary'} btn--sm" data-disc="10">10% Off (₱855)</button>
                  <button type="button" class="btn btn--secondary btn--sm" data-disc="15">Try 15% Off</button>
                </div>
                ${blockedNotice ? `<div style="font-size:12.5px; color:var(--ag-red); background:var(--ag-red-soft); padding:8px 10px; border-radius:8px;">${escapeHtml(blockedNotice)}</div>` : ''}

                <div class="dual-drafts">
                  <div>
                    <div style="font-family:var(--font-mono); font-size:10.5px; font-weight:700; color:var(--ag-muted); margin-bottom:5px; text-transform:uppercase;">Customer Email Draft (180 Past Guests)</div>
                    <div class="agent-output-body">Subject: A calmer way to book your cut this Tuesday (${discountPct}% off)

Hi there,

Prefer a quiet studio over the weekend rush? We opened 8 Tuesday appointments between 10:00 AM and 4:00 PM with ${discountPct}% off our Signature Haircut &amp; Blowout (₱${promoPrice} instead of ₱950).

Pick your stylist and lock your slot in under a minute:
ateliermaris.ph/book?campaign=tuesday-refresh

Warmly,
Atelier Maris Hair Studio</div>
                  </div>
                  <div>
                    <div style="font-family:var(--font-mono); font-size:10.5px; font-weight:700; color:var(--ag-muted); margin-bottom:5px; text-transform:uppercase;">Instagram / Facebook Post Draft</div>
                    <div class="agent-output-body">Quiet Tuesday chairs, ${discountPct}% off.

8 openings available this Tuesday (10 AM – 4 PM) with Maris, Rico, and Lea—Signature Haircut &amp; Blowout for ₱${promoPrice}.

Tap the booking link in our bio to choose your stylist directly (no DMs needed):
ateliermaris.ph/book?campaign=tuesday-refresh</div>
                  </div>
                </div>

                <div class="agent-output-actions">
                  <span style="font-size:12px; color:var(--ag-muted);">Auto-pauses automatically once all 8 Tuesday slots fill</span>
                  <button type="button" class="btn btn--primary" id="a6Launch">Approve &amp; Schedule Campaign</button>
                </div>
              </div>
            ` : ''}

            ${step === 'launched' ? `
              <div class="agent-output-card" style="background:var(--ag-green-soft); border-color:#B2E0CC;">
                <div class="agent-output-meta">
                  <span style="color:var(--ag-green); font-weight:700;">TUESDAY CAMPAIGN APPROVED &amp; SCHEDULED</span>
                  <span>${discountPct}% Off · Auto-stop at 8 bookings</span>
                </div>
                <div class="agent-output-body">Approved! Your Tuesday email (180 local subscribers) and Instagram/Facebook post are queued for Monday 10:00 AM with tracking tag <strong>tuesday-refresh</strong>. The offer will automatically close once all 8 open Tuesday slots are booked.</div>
              </div>
            ` : ''}
          </div>
        </div>
      `;

      const runBtn = document.getElementById('a6Run');
      if (runBtn) {
        runBtn.addEventListener('click', () => {
          step = 'drafted';
          blockedNotice = '';
          shell.pushTrace('Campaign Launch Assistant', 'Read 8 open Tuesday slots & brand guide; drafted 10%-capped email & social post.', '790 tok');
          render();
        });
      }

      mount.querySelectorAll('[data-disc]').forEach((b) => {
        b.addEventListener('click', () => {
          const val = Number(b.getAttribute('data-disc'));
          if (val > 10) {
            blockedNotice = 'Blocked by owner guardrail: Promotions cannot exceed a 10% discount. Kept at ' + discountPct + '%.';
            shell.pushTrace('Policy Guardrail', 'Blocked 15% discount attempt (exceeds 10% maximum margin cap).', 'policy');
          } else {
            discountPct = val;
            blockedNotice = '';
            shell.pushTrace('Campaign Launch Assistant', `Recalculated Tuesday email & social copy at ${val}% off (₱${Math.round(950 * (1 - val / 100))}).`, '520 tok');
          }
          render();
        });
      });

      const launchBtn = document.getElementById('a6Launch');
      if (launchBtn) {
        launchBtn.addEventListener('click', () => {
          step = 'launched';
          shell.pushTrace('Campaign Launch Assistant', `Owner approved Tuesday ${discountPct}% promotion (email + social + auto-cap at 8 slots).`, '480 tok');
          render();
        });
      }

      const resetBtn = document.getElementById('a6Reset');
      if (resetBtn) resetBtn.addEventListener('click', () => { step = 'drafted'; render(); });
    }

    render();
  }

  window.AcesAgentDemos = {
    bootAgent1,
    bootAgent2,
    bootAgent3,
    bootAgent4,
    bootAgent5,
    bootAgent6
  };
})(window);
