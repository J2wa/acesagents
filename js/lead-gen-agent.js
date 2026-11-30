/* ==========================================================================
   ACES Agents — AI Sales & Social Media Specialists Runtime
   Powers /lead-generation-agent (#sales-specialist & #social-specialist)
   All 8 required scenarios with follow-up choices & compact activity panel.
   ========================================================================== */

(function () {
  'use strict';

  const SPECIALISTS = {
    'sales-specialist': {
      id: 'sales-specialist',
      name: 'Camille',
      role: 'AI Sales & Lead Generation Specialist',
      shortRole: 'Sales & Lead Gen',
      avatar: 'studio/portraits/camille-face.webp',
      summary: 'Answers pricing & service inquiries, qualifies leads with clear reasons, arranges bookings or quotes, logs simulated CRM records, and hands complex requests to your sales team.',
      inquiryUrl: '/?agent=AI+Sales+%26+Lead+Generation+Specialist#contact',
      businessUrl: 'https://business.acesintelligence.xyz/social-media-automation',
      scenarios: [
        {
          id: 'condo-pricing',
          title: 'Condo buyer asking about pricing',
          channel: 'Facebook Messenger',
          openingUser: 'Hi, how much are your 2-bedroom Makati condos?',
          openingAgent: 'Hi! Our 2BR Makati units start at ₱9.4M (approx. 58–64 sqm, bank financing available). To match the right unit, what budget range are you targeting and when do you prefer to view?',
          initialActivity: {
            collected: { Customer: 'Marco Tan (Sample)', Channel: 'Facebook Messenger', 'Target budget': '', 'Viewing preference': '', 'Contact consent': '' },
            actions: ['Identified condo pricing inquiry intent', 'Shared sample 2BR starting price range (₱9.4M+)'],
            records: 'No CRM record created yet (awaiting qualification details)',
            outcome: 'Awaiting buyer budget & viewing preference',
            tone: 'neutral'
          },
          choices: [
            {
              label: 'Share budget ₱10M & Sunday afternoon viewing',
              userReply: 'Around ₱10M budget. Sunday afternoon works for a showroom viewing, and you can message me here.',
              agentReply: 'Great—₱10M fits our 2BR Corner Unit (₱9.85M). I’ve qualified your inquiry and reserved a tentative Sunday 3:00 PM Makati showroom slot for confirmation.',
              activity: {
                collected: { Customer: 'Marco Tan (Sample)', Channel: 'Facebook Messenger', 'Target budget': '₱10M', 'Viewing preference': 'Sunday 3:00 PM', 'Contact consent': 'Yes (Messenger)' },
                actions: ['Qualified buyer against ₱9.4M+ Makati inventory', 'Recommended 2BR Corner Unit (₱9.85M)', 'Offered Sunday 3:00 PM viewing slot'],
                records: 'Simulated CRM lead CRM-3102 created · Stage: Qualified (Viewing Offered)',
                outcome: 'Qualified condo buyer logged in CRM with Sunday viewing offer',
                tone: 'ok'
              }
            },
            {
              label: 'Just browsing — send brochure only',
              userReply: 'Just checking prices for next year, no viewing yet.',
              agentReply: 'No problem at all! Here is the sample 2BR brochure link. Message us anytime when you’re ready to schedule a viewing.',
              activity: {
                collected: { Customer: 'Marco Tan (Sample)', Channel: 'Facebook Messenger', 'Target budget': '', 'Viewing preference': 'Not ready yet', 'Contact consent': '' },
                actions: ['Sent sample 2BR digital brochure', 'Respected no-viewing preference (no unsolicited follow-up)'],
                records: 'No CRM lead created (early browsing only)',
                outcome: 'Brochure shared cleanly without cluttering sales CRM',
                tone: 'neutral'
              }
            }
          ]
        },
        {
          id: 'salon-booking',
          title: 'Salon customer requesting an appointment',
          channel: 'Instagram DM',
          openingUser: 'Hi! Do you have an opening for a facial consultation this Saturday?',
          openingAgent: 'Hi! Yes—our HydraGlow Facial Consultation (₱1,500 · 45 min) has two open Saturday slots: 11:00 AM or 2:30 PM. Which time works best for you?',
          initialActivity: {
            collected: { Customer: 'Bea Santos (@beasantos.ph)', Channel: 'Instagram DM', Service: 'HydraGlow Facial Consultation', 'Selected time': '', 'Booking consent': '' },
            actions: ['Checked sample Saturday salon calendar', 'Offered 2 open times (11:00 AM & 2:30 PM)'],
            records: 'No booking or CRM entry created yet (awaiting confirmation)',
            outcome: 'Waiting for customer to pick a Saturday slot',
            tone: 'neutral'
          },
          choices: [
            {
              label: 'Pick Saturday 2:30 PM & confirm contact',
              userReply: 'Let’s book Saturday at 2:30 PM. Yes, you can DM me reminders.',
              agentReply: 'Confirmed! You’re scheduled for Saturday at 2:30 PM for a HydraGlow Facial Consultation. Your simulated calendar slot and CRM record are now saved.',
              activity: {
                collected: { Customer: 'Bea Santos (@beasantos.ph)', Channel: 'Instagram DM', Service: 'HydraGlow Facial Consultation', 'Selected time': 'Sat · 2:30 PM', 'Booking consent': 'Yes (IG DM)' },
                actions: ['Confirmed Saturday 2:30 PM slot after explicit selection', 'Created simulated calendar booking & CRM record'],
                records: 'Simulated CRM lead CRM-3105 (Booked) + Calendar entry Sat 2:30 PM',
                outcome: 'Appointment recorded after confirmation; lead moved to Booked',
                tone: 'ok'
              }
            },
            {
              label: 'Ask for a human stylist first',
              userReply: 'I have sensitive skin—can someone from your clinic message me before I book?',
              agentReply: 'Of course. I’ve assigned your thread to our salon desk lead and paused automated replies so they can answer your sensitive-skin questions directly.',
              systemNote: 'Handover active · Assigned to Carla (Salon Desk Lead) · Automated replies paused · 0 bookings counted.',
              activity: {
                collected: { Customer: 'Bea Santos (@beasantos.ph)', Channel: 'Instagram DM', Service: 'Facial Consultation (Sensitive Skin)', 'Selected time': '', 'Booking consent': '' },
                actions: ['Paused automated replies immediately', 'Assigned thread to Salon Desk Lead with summary'],
                records: 'Simulated handover ticket logged (no booking counted)',
                outcome: 'Handed to human specialist cleanly with zero premature booking',
                tone: 'handover'
              }
            }
          ]
        },
        {
          id: 'shopper-stock',
          title: 'Shopper asking about stock',
          channel: 'Instagram DM',
          openingUser: 'Hi, is the Ceramic Table Lamp in Terracotta still in stock?',
          openingAgent: 'I checked our sample inventory: Ceramic Table Lamp (Terracotta) is currently out of stock (restock in 2 weeks). We do have Warm Sand (6 in stock, ₱2,450) and Sage Clay (4 in stock, ₱2,450) ready to ship today. Would you like one of those or a restock alert?',
          initialActivity: {
            collected: { Customer: 'Shopper (Sample)', Channel: 'Instagram DM', 'Requested SKU': 'Ceramic Lamp — Terracotta', 'Alternative chosen': '' },
            actions: ['Checked live sample inventory (Terracotta = 0 units)', 'Recommended in-stock Warm Sand & Sage Clay alternatives'],
            records: 'No CRM lead created (product stock check only)',
            outcome: 'Out-of-stock prevented; 2 in-stock alternatives offered',
            tone: 'neutral'
          },
          choices: [
            {
              label: 'Choose Warm Sand alternative (₱2,450)',
              userReply: 'Warm Sand looks great! Please reserve one and send checkout details.',
              agentReply: 'Reserved 1 Ceramic Table Lamp (Warm Sand, ₱2,450) in our sample order queue and sent your checkout link.',
              activity: {
                collected: { Customer: 'Shopper (Sample)', Channel: 'Instagram DM', 'Requested SKU': 'Ceramic Lamp — Terracotta', 'Alternative chosen': 'Warm Sand (₱2,450)' },
                actions: ['Converted out-of-stock inquiry to Warm Sand order intent', 'Logged simulated sales lead for checkout follow-up'],
                records: 'Simulated CRM lead CRM-3108 created · Item: Warm Sand (₱2,450)',
                outcome: 'Saved sale via in-stock alternative recommendation',
                tone: 'ok'
              }
            },
            {
              label: 'Wait for Terracotta restock only',
              userReply: 'I’ll just wait for Terracotta, thanks!',
              agentReply: 'Understood! No problem—let us know if you’d like to opt in for a one-time restock message when Terracotta arrives.',
              activity: {
                collected: { Customer: 'Shopper (Sample)', Channel: 'Instagram DM', 'Requested SKU': 'Ceramic Lamp — Terracotta', 'Alternative chosen': 'None (waiting)' },
                actions: ['Answered accurately from stock table without pushing unavailable SKU'],
                records: 'No CRM lead created (no opt-in or order requested)',
                outcome: 'Accurate inventory answer completed with zero bogus lead',
                tone: 'neutral'
              }
            }
          ]
        },
        {
          id: 'cleaning-quote',
          title: 'Condo cleaning quotation request',
          channel: 'Facebook Messenger',
          openingUser: 'Hi, can I get a quote for deep cleaning my condo?',
          openingAgent: 'Happy to prepare a draft quote! Could you share your condo location, unit size (or bedrooms), and preferred date?',
          initialActivity: {
            collected: { Customer: 'Liza Uy (Sample)', Channel: 'Facebook Messenger', Location: '', 'Unit size': '', 'Preferred date': '' },
            actions: ['Identified quotation request', 'Asked for the 3 required inputs (location, unit size, preferred date)'],
            records: 'No CRM record created yet (missing required quote fields)',
            outcome: 'Collecting unit details before preparing draft quote',
            tone: 'neutral'
          },
          choices: [
            {
              label: 'Send details: BGC, 68 sqm (2BR), Friday 9 AM',
              userReply: 'It’s in BGC, 68 sqm 2BR condo. Friday at 9 AM if possible.',
              agentReply: 'Thank you! Based on our sample rate card for a 68 sqm 2BR in BGC, your draft quotation is ₱3,850 (2 cleaners, 4 hrs, supplies included) for Friday 9:00 AM. I’ve flagged our estimator to review and send final confirmation.',
              activity: {
                collected: { Customer: 'Liza Uy (Sample)', Channel: 'Facebook Messenger', Location: 'BGC, Taguig', 'Unit size': '68 sqm (2BR)', 'Preferred date': 'Friday · 9:00 AM' },
                actions: ['Validated all 3 quotation fields', 'Prepared ₱3,850 draft quotation from sample rate card', 'Notified estimator for review'],
                records: 'Simulated CRM lead CRM-3111 created · Draft Quote: ₱3,850',
                outcome: 'Complete draft quote prepared and queued for staff review',
                tone: 'ok'
              }
            },
            {
              label: 'Request heavy post-renovation cleanup (custom)',
              userReply: 'It’s actually post-renovation with paint splatter and debris—need an ocular visit.',
              agentReply: 'Post-renovation cleanups need custom scoping. I’ve passed your request to our estimator team and paused automated replies so they can schedule an ocular check.',
              systemNote: 'Handover active · Assigned to Rico (Operations Estimator) · Automated replies paused.',
              activity: {
                collected: { Customer: 'Liza Uy (Sample)', Channel: 'Facebook Messenger', Location: '', 'Unit size': 'Post-renovation (custom)', 'Preferred date': '' },
                actions: ['Detected out-of-rate-card custom scope', 'Escalated to Operations Estimator & paused bot'],
                records: 'Simulated CRM handover CRM-3111 created (custom ocular needed)',
                outcome: 'Safely routed custom scope to human estimator without guessing price',
                tone: 'handover'
              }
            }
          ]
        },
        {
          id: 'sales-handover',
          title: 'Qualified lead asking for a sales representative',
          channel: 'Facebook Messenger',
          openingUser: 'We have 4 branches and want custom volume pricing—can I speak with a real sales rep?',
          openingAgent: 'Absolutely. I’ve assigned your conversation to Carla (Senior Sales Representative) and paused automated replies so she can pick up right from your message history.',
          systemNote: 'Ownership changed: Automated → Carla (Sales Rep) · Automated replies PAUSED.',
          initialActivity: {
            collected: { Customer: 'Multi-Branch Buyer (Sample)', Channel: 'Facebook Messenger', Scope: '4 branches · Volume pricing', Owner: 'Carla (Sales Rep)', Automation: 'Paused' },
            actions: ['Detected explicit request for sales rep + multi-branch deal', 'Transferred thread ownership to Carla', 'Paused automated replies immediately', 'Prepared concise handover brief'],
            records: 'Simulated CRM lead CRM-3115 updated · Stage: Human Handover',
            outcome: 'Handover summary ready: 4-branch custom volume pricing; next action = call/email with tiered quote',
            tone: 'handover'
          },
          choices: [
            {
              label: 'Preview handover summary sent to sales rep',
              userReply: '(Sales rep views handover card in unified inbox)',
              agentReply: 'Handover Brief — Lead: Multi-Branch Buyer (4 locations). Request: Custom multi-branch volume pricing. Automated replies paused. Suggested next action: Contact within 1 business hour with enterprise tier options.',
              activity: {
                collected: { Customer: 'Multi-Branch Buyer (Sample)', Channel: 'Facebook Messenger', Scope: '4 branches · Volume pricing', Owner: 'Carla (Sales Rep)', Automation: 'Paused' },
                actions: ['Delivered full conversation transcript + next action to Carla', 'Kept automated replies muted until rep closes ticket'],
                records: 'Simulated CRM lead CRM-3115 · Owner: Carla (Active)',
                outcome: 'Human representative has full context with zero repeated questions',
                tone: 'handover'
              }
            }
          ]
        }
      ]
    },

    'social-specialist': {
      id: 'social-specialist',
      name: 'Paolo',
      role: 'AI Social Media & Marketing Specialist',
      shortRole: 'Social & Marketing',
      avatar: 'studio/portraits/paolo-face.webp',
      summary: 'Handles Facebook comments & Instagram DMs, flags sales opportunities, drafts 7-day content calendars, moves approved drafts to scheduled, and explains campaign metrics.',
      inquiryUrl: '/?agent=AI+Social+Media+%26+Marketing+Specialist#contact',
      businessUrl: 'https://business.acesintelligence.xyz/social-media-automation',
      scenarios: [
        {
          id: 'fb-comment-price',
          title: 'Facebook comment asking “How much?”',
          channel: 'FB Comment-to-DM',
          openingUser: '(Public comment on Facial Promo post): "How much po?"',
          openingAgent: 'Public reply: "Hi! We sent the sample HydraGlow Facial rate card to your Messenger inbox." · Permitted private DM: "Hi! Our HydraGlow Facial Consultation is ₱1,500 (45 min). Would you like to see Saturday availability?"',
          initialActivity: {
            collected: { Commenter: 'FB User (Sample)', Channel: 'FB Comment-to-DM', 'Matched offer': 'HydraGlow Facial (₱1,500)', 'Escalation needed': 'No' },
            actions: ['Matched comment to active HydraGlow Facial post offer', 'Posted polite public reply & demonstrated permitted private follow-up'],
            records: 'No CRM lead created yet (awaiting DM reply or opt-in)',
            outcome: 'Public comment answered cleanly with permitted private DM follow-up',
            tone: 'ok'
          },
          choices: [
            {
              label: 'Simulate buyer replying in DM to book',
              userReply: 'Yes please, Saturday afternoon works!',
              agentReply: 'Awesome—I flagged this as a qualified sales opportunity and routed Saturday afternoon options (2:30 PM) to the booking flow.',
              activity: {
                collected: { Commenter: 'FB User (Sample)', Channel: 'FB Comment-to-DM', 'Matched offer': 'HydraGlow Facial (₱1,500)', 'Preferred window': 'Saturday PM' },
                actions: ['Flagged warm sales opportunity from DM reply', 'Logged qualified lead into simulated CRM pipeline'],
                records: 'Simulated CRM lead CRM-3201 created · Source: FB Comment-to-DM',
                outcome: 'Social comment converted into qualified CRM lead',
                tone: 'ok'
              }
            },
            {
              label: 'Test unmatched offer (older expired bundle)',
              userReply: '(Comment asks about an unlisted 2024 anniversary bundle not in offer catalog)',
              agentReply: 'Because that older bundle isn’t in the current approved offer list, I will not guess a price. I’ve routed this comment to your social desk with a clarification flag.',
              systemNote: 'Unmatched offer detected → Routed to human team for clarification · No automated price sent.',
              activity: {
                collected: { Commenter: 'FB User (Sample)', Channel: 'FB Comment-to-DM', 'Matched offer': 'Unmatched (not in catalog)', 'Escalation needed': 'Yes (Human review)' },
                actions: ['Blocked unverified price reply', 'Routed unmatched offer question to human team'],
                records: 'No CRM lead created (human clarification required first)',
                outcome: 'Prevented wrong pricing on unmatched offer via human handover',
                tone: 'handover'
              }
            }
          ]
        },
        {
          id: 'ig-dm-services',
          title: 'Instagram DM asking about services',
          channel: 'Instagram DM',
          openingUser: 'Hi! What services do you offer for skin and hair?',
          openingAgent: 'Hi! Here are our 3 most requested services: (1) HydraGlow Facial Consultation — ₱1,500, (2) Haircut & Styling — ₱950, and (3) Scalp Detox Treatment — ₱1,800. Which one are you looking into for your visit?',
          initialActivity: {
            collected: { Customer: 'IG Prospect (Sample)', Channel: 'Instagram DM', 'Selected category': '', 'Preferred date': '' },
            actions: ['Shared concise 3-item service menu', 'Asked 1 focused narrowing question'],
            records: 'No CRM lead created yet (discovery stage)',
            outcome: 'Guided prospect from broad menu question to specific need',
            tone: 'neutral'
          },
          choices: [
            {
              label: 'Pick Scalp Detox Treatment (₱1,800)',
              userReply: 'Interested in the Scalp Detox Treatment next week!',
              agentReply: 'Great choice! Our Scalp Detox takes 60 minutes (₱1,800). I’ve flagged your interest for next week and can show open slots or connect you with our booking desk.',
              activity: {
                collected: { Customer: 'IG Prospect (Sample)', Channel: 'Instagram DM', 'Selected category': 'Scalp Detox Treatment (₱1,800)', 'Preferred date': 'Next week' },
                actions: ['Narrowed inquiry to Scalp Detox Treatment', 'Captured qualified service interest in simulated CRM'],
                records: 'Simulated CRM lead CRM-3204 created · Interest: Scalp Detox',
                outcome: 'General Instagram DM narrowed and logged as qualified opportunity',
                tone: 'ok'
              }
            }
          ]
        },
        {
          id: 'weekly-calendar',
          title: 'Business owner requesting a weekly content calendar',
          channel: 'Content Calendar & Analytics',
          openingUser: 'Draft a 7-day Facebook & Instagram content calendar for our salon and tell me what worked last week.',
          openingAgent: 'Here is a 7-day draft calendar below. Last week’s sample campaign results show Saturday Facial DM reels drove 9 bookings (56% qualified-to-booked) vs. static promo cards (2 bookings)—recommendation: double down on short before/after reels with a clear comment-to-DM keyword.',
          calendarDraft: [
            { day: 'Mon', platform: 'Instagram Reel', format: '15s Tour', caption: 'Calm weekday resets start here. DM CALM for Tue–Thu times.', cta: 'DM keyword', status: 'Draft' },
            { day: 'Tue', platform: 'Facebook Post', format: 'FAQ Carousel', caption: 'First facial consultation? Here’s what happens in 45 mins.', cta: 'Comment FAQ', status: 'Draft' },
            { day: 'Wed', platform: 'Instagram Story', format: 'Poll + Link', caption: 'Morning or afternoon self-care? Tap to see open slots.', cta: 'Booking link', status: 'Draft' },
            { day: 'Thu', platform: 'Facebook Reel', format: 'Promo Clip', caption: 'Two Saturday facial slots left. Comment GLOW for rates.', cta: 'Comment-to-DM', status: 'Draft' },
            { day: 'Fri', platform: 'Instagram Post', format: 'Testimonial', caption: 'Why clients rebook HydraGlow every month.', cta: 'DM to reserve', status: 'Draft' },
            { day: 'Sat', platform: 'IG + FB Story', format: 'Behind Scenes', caption: 'Saturday desk live! Last-minute cancellations posted here.', cta: 'Waitlist DM', status: 'Draft' },
            { day: 'Sun', platform: 'Facebook Post', format: 'Next Week Menu', caption: 'Plan next week’s haircut or scalp detox in 30 seconds.', cta: 'Message us', status: 'Draft' }
          ],
          initialActivity: {
            collected: { Requester: 'Business Owner (Sample)', Scope: '7-day FB + IG Calendar', 'Draft posts': '7 Drafts', 'Scheduled posts': '0 Scheduled (0 Published)' },
            actions: ['Generated 7-day calendar (platform, format, caption, CTA)', 'Summarized sample campaign performance + practical recommendation'],
            records: 'No CRM lead created (internal marketing planning workflow)',
            outcome: '7-day draft calendar ready; click below to schedule a sample post',
            tone: 'neutral'
          },
          choices: [
            {
              label: 'Approve & schedule Thursday “GLOW” Reel',
              userReply: 'Looks solid—move Thursday’s GLOW reel from Draft to Scheduled.',
              agentReply: 'Done! Thursday’s Facebook Reel (“Two Saturday facial slots left · Comment GLOW”) is now marked Scheduled (distinct from Published) and linked to your comment-to-DM rule.',
              scheduleDay: 'Thu',
              activity: {
                collected: { Requester: 'Business Owner (Sample)', Scope: '7-day FB + IG Calendar', 'Draft posts': '6 Drafts', 'Scheduled posts': '1 Scheduled (Thu Reel · Not yet published)' },
                actions: ['Moved Thursday post from Draft → Scheduled', 'Kept Scheduled distinct from Published', 'Linked GLOW comment-to-DM trigger (Simulated)'],
                records: 'Simulated Content Calendar updated · Thu post = Scheduled',
                outcome: 'Sample post scheduled cleanly with campaign recommendation applied',
                tone: 'ok'
              }
            }
          ]
        }
      ]
    }
  };

  let activeSpecId = 'sales-specialist';
  let activeSceneId = SPECIALISTS['sales-specialist'].scenarios[0].id;
  let chosenChoiceIndex = null;

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getActiveSpec() {
    return SPECIALISTS[activeSpecId] || SPECIALISTS['sales-specialist'];
  }

  function getActiveScene() {
    const spec = getActiveSpec();
    return spec.scenarios.find((s) => s.id === activeSceneId) || spec.scenarios[0];
  }

  function render() {
    const spec = getActiveSpec();
    const scene = getActiveScene();
    const choice = chosenChoiceIndex !== null ? scene.choices[chosenChoiceIndex] : null;
    const activity = choice ? choice.activity : scene.initialActivity;

    // Specialist cards state
    document.querySelectorAll('[data-spec-select]').forEach((btn) => {
      const on = btn.dataset.specSelect === spec.id;
      btn.setAttribute('aria-selected', String(on));
    });

    // Top bar
    const topAvatar = document.getElementById('lgaTopAvatar');
    const topName = document.getElementById('lgaTopName');
    const topRole = document.getElementById('lgaTopRole');
    const reqLink = document.getElementById('lgaRequestSpecLink');
    const bizLink = document.getElementById('lgaBusinessFlowLink');
    if (topAvatar) { topAvatar.src = spec.avatar; topAvatar.alt = `${spec.name}, ${spec.role}`; }
    if (topName) topName.textContent = `${spec.name} · ${spec.role}`;
    if (topRole) topRole.textContent = `Simulated Demo · ${scene.channel}`;
    if (reqLink) {
      reqLink.href = spec.inquiryUrl;
      reqLink.textContent = `Request ${spec.shortRole}`;
    }
    if (bizLink) bizLink.href = spec.businessUrl;

    // Scenario buttons
    const pillsEl = document.getElementById('lgaScenePills');
    if (pillsEl) {
      pillsEl.innerHTML = spec.scenarios.map((s) => `
        <button type="button" class="lga-scene-btn ${s.id === scene.id ? 'is-active' : ''}" data-pick-scene="${esc(s.id)}">
          ${esc(s.title)}
        </button>`).join('');
    }

    // Chat Feed
    const feedEl = document.getElementById('lgaFeed');
    if (feedEl) {
      let html = `
        <div class="lga-msg lga-msg--user"><small>Incoming · ${esc(scene.channel)}</small>${esc(scene.openingUser)}</div>
        <div class="lga-msg lga-msg--agent"><small>${esc(spec.name)} (${esc(spec.shortRole)})</small>${esc(scene.openingAgent)}</div>`;

      if (scene.calendarDraft) {
        const schedDay = choice && choice.scheduleDay ? choice.scheduleDay : null;
        html += `
          <div class="lga-cal-table-wrap">
            <table class="lga-cal-table">
              <thead><tr><th>Day</th><th>Platform &amp; Format</th><th>Caption Idea</th><th>Action</th><th>Status</th></tr></thead>
              <tbody>
                ${scene.calendarDraft.map((r) => {
                  const st = r.day === schedDay ? 'Scheduled' : r.status;
                  const cls = st === 'Scheduled' ? 'tag-ok' : 'tag-warn';
                  return `<tr><td><strong>${esc(r.day)}</strong></td><td>${esc(r.platform)} · ${esc(r.format)}</td><td>${esc(r.caption)}</td><td>${esc(r.cta)}</td><td><span class="${cls}">${esc(st)}</span></td></tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>`;
      }

      if (scene.systemNote) {
        html += `<div class="lga-msg lga-msg--system"><small>Workflow Event</small>${esc(scene.systemNote)}</div>`;
      }

      if (choice) {
        html += `
          <div class="lga-msg lga-msg--user"><small>Follow-up Selection</small>${esc(choice.userReply)}</div>
          <div class="lga-msg lga-msg--agent"><small>${esc(spec.name)} (${esc(spec.shortRole)})</small>${esc(choice.agentReply)}</div>`;
        if (choice.systemNote) {
          html += `<div class="lga-msg lga-msg--system"><small>Workflow Event</small>${esc(choice.systemNote)}</div>`;
        }
      }
      feedEl.innerHTML = html;
    }

    // Choices
    const choicesEl = document.getElementById('lgaChoices');
    if (choicesEl) {
      if (choice) {
        choicesEl.innerHTML = `<button type="button" class="lga-choice-btn" data-reset-scene>Try another follow-up choice</button>`;
      } else {
        choicesEl.innerHTML = scene.choices.map((c, idx) => `
          <button type="button" class="lga-choice-btn" data-pick-choice="${idx}">${esc(c.label)}</button>`).join('');
      }
    }

    // Compact Activity Panel
    const actEl = document.getElementById('lgaActivityBody');
    if (actEl) {
      const kvRows = Object.entries(activity.collected).map(([k, v]) => `
        <div class="lga-kv-row"><dt>${esc(k)}</dt><dd>${v ? esc(v) : '—'}</dd></div>`).join('');
      const actList = activity.actions.map((a) => `<li>${esc(a)}</li>`).join('');
      const toneCls = activity.tone === 'handover' ? 'is-handover' : (activity.tone === 'neutral' ? 'is-neutral' : '');

      actEl.innerHTML = `
        <div class="lga-act-card">
          <h4>Details collected</h4>
          <dl class="lga-kv">${kvRows}</dl>
        </div>
        <div class="lga-act-card">
          <h4>Actions taken</h4>
          <ul class="lga-act-list">${actList}</ul>
        </div>
        <div class="lga-act-card">
          <h4>Record changes</h4>
          <p style="margin:0;font-size:12.5px;line-height:1.45;color:var(--ag-ink);">${esc(activity.records)}</p>
        </div>
        <div class="lga-outcome-box ${toneCls}">
          <strong>Final outcome:</strong> ${esc(activity.outcome)}
        </div>`;
    }
  }

  function selectSpecialist(id, updateHash) {
    const resolved = id === 'social-specialist' || id === 'paolo' ? 'social-specialist' : 'sales-specialist';
    activeSpecId = resolved;
    activeSceneId = SPECIALISTS[resolved].scenarios[0].id;
    chosenChoiceIndex = null;
    if (updateHash && window.location.hash !== `#${resolved}`) {
      history.replaceState(null, '', `#${resolved}`);
    }
    render();
  }

  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const open = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
  }

  const root = document.getElementById('lgaApp');
  if (!root) return;

  root.addEventListener('click', (e) => {
    const specBtn = e.target.closest('[data-spec-select]');
    if (specBtn) {
      selectSpecialist(specBtn.dataset.specSelect, true);
      return;
    }
    const sceneBtn = e.target.closest('[data-pick-scene]');
    if (sceneBtn) {
      activeSceneId = sceneBtn.dataset.pickScene;
      chosenChoiceIndex = null;
      render();
      return;
    }
    const choiceBtn = e.target.closest('[data-pick-choice]');
    if (choiceBtn) {
      chosenChoiceIndex = Number(choiceBtn.dataset.pickChoice);
      render();
      return;
    }
    if (e.target.closest('[data-reset-scene]')) {
      chosenChoiceIndex = null;
      render();
    }
  });

  // Support direct hash anchors (#sales-specialist, #social-specialist, #camille, #paolo)
  const initialHash = window.location.hash.replace('#', '').toLowerCase();
  if (initialHash) selectSpecialist(initialHash, false);
  else render();

  window.addEventListener('hashchange', () => {
    const h = window.location.hash.replace('#', '').toLowerCase();
    if (h) selectSpecialist(h, false);
  });
})();
