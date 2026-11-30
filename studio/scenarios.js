/* ==========================================================================
   ACES INTELLIGENCE | AGENTS — Interactive Studio Scenario Workflows
   6 AI Employees × 3 Guided Scenario Workflows × 2 Distinct Outcomes
   Each scenario includes plain-English workflow steps & sample business records.
   ========================================================================== */

function scene(title, prompt, answer, checkStep, sampleRecord, options) {
  return { title, prompt, answer, checkStep, sampleRecord, options };
}

const agents = {
  mika: {
    name: 'Mika',
    role: 'Booking Concierge',
    field: 'Bookings',
    audience: 'Salons, spas, and service shops',
    page: 'agent1.html',
    headline: 'Find a time together.',
    intro: 'Give Mika a scheduling puzzle. She checks two stylists’ calendars, protects existing bookings, and books only after confirmation.',
    workflowSteps: [
      'Read guest request',
      'Check live stylist calendars',
      'Confirm & lock appointments'
    ],
    poseCaptions: {
      idle: 'Ready · Appointment book open',
      action: 'Scanning stylist slots in appointment book',
      done: 'Appointments confirmed & locked'
    },
    scenarios: [
      scene(
        'Book two stylists together',
        'My sister and I want haircuts after 4 on Saturday. Can we go together?',
        'Yes. Ana and Kai each have a 45-minute opening at 4:30 and 5:15. Which pair of appointments should I reserve?',
        'Checked Ana & Kai’s Saturday calendars after 4:00 PM',
        {
          title: 'Saturday Stylist Schedule (Sample)',
          rows: [
            ['4:00 PM', 'Ana: Color (Busy) · Kai: Open'],
            ['4:30 PM', 'Ana: Open · Kai: Open (Paired match)'],
            ['5:15 PM', 'Ana: Open · Kai: Open (Paired match)']
          ],
          pendingStatus: '2 paired openings ready to book'
        },
        [
          [
            'Take 4:30',
            'Both sample bookings are confirmed for Saturday, 4:30–5:15. You’re with Ana and your sister is with Kai.',
            { status: 'Confirmed · Sat 4:30–5:15', detail: 'Locked side-by-side chairs with Ana & Kai + 24h SMS reminder queued.' }
          ],
          [
            'Take 5:15',
            'Both sample bookings are confirmed for Saturday, 5:15–6:00. Ana and Kai will see you together.',
            { status: 'Confirmed · Sat 5:15–6:00', detail: 'Locked side-by-side chairs with Ana & Kai + 24h SMS reminder queued.' }
          ]
        ]
      ),
      scene(
        'Move an existing booking',
        'Can I move my Friday 2 pm color appointment to Saturday with the same stylist?',
        'Ana needs 90 minutes for color. Saturday at 11:00 is free until 12:30. Your Friday appointment is still yours. Shall I move it?',
        'Checked Ana’s 90-minute Saturday color blocks while holding Friday',
        {
          title: 'Ana’s Color Calendar (Sample)',
          rows: [
            ['Current slot', 'Friday 2:00–3:30 PM (Protected)'],
            ['Open match', 'Saturday 11:00 AM–12:30 PM (90 min)']
          ],
          pendingStatus: 'Awaiting your confirmation to move'
        },
        [
          [
            'Move it to Saturday',
            'Your sample booking is now Saturday, 11:00–12:30 with Ana. Friday at 2 is available again.',
            { status: 'Rescheduled · Sat 11:00–12:30', detail: 'Friday 2:00 PM slot automatically released back to the waitlist.' }
          ],
          [
            'Keep Friday',
            'You’re still booked with Ana on Friday, 2:00–3:30. Saturday’s slot stays available.',
            { status: 'Kept Intact · Fri 2:00–3:30', detail: 'No changes made; Saturday 11:00 AM remains open for other guests.' }
          ]
        ]
      ),
      scene(
        'Handle a full calendar',
        'I need a trim before noon on Sunday. Any openings?',
        'Sunday morning is full. I can add you to the morning cancellation list or reserve our first confirmed opening at 12:15.',
        'Checked Sunday 9:00 AM–12:45 PM openings & waitlist queue',
        {
          title: 'Sunday Trim Availability (Sample)',
          rows: [
            ['9:00–12:00 PM', 'All stylists booked (Morning full)'],
            ['AM Waitlist', '0 guests ahead (Priority #1)'],
            ['12:15–12:45 PM', 'First confirmed trim opening']
          ],
          pendingStatus: 'Waitlist or 12:15 opening available'
        },
        [
          [
            'Join the waitlist',
            'You’re on the sample Sunday waitlist for a trim ending before noon. A matching cancellation would trigger an offer.',
            { status: 'Waitlist Active · Priority #1', detail: 'Instant SMS offer triggers automatically if a morning guest cancels.' }
          ],
          [
            'Reserve 12:15',
            'Your sample trim is booked for Sunday, 12:15–12:45. You can plan around a confirmed time.',
            { status: 'Confirmed · Sun 12:15–12:45', detail: '30-minute trim reserved on the live schedule with confirmation sent.' }
          ]
        ]
      )
    ]
  },

  idris: {
    name: 'Idris',
    role: 'Lead & Quote Assistant',
    field: 'Estimates',
    audience: 'Cleaners, contractors, and event suppliers',
    page: 'agent2.html',
    headline: 'Put a price on the request.',
    intro: 'Let Idris gather missing scope details, calculate an itemized estimate from your rate card, and create a ready-to-follow-up CRM lead.',
    workflowSteps: [
      'Gather job scope details',
      'Calculate rate-card line items',
      'Send estimate & log CRM lead'
    ],
    poseCaptions: {
      idle: 'Ready · Rate card & estimate pad open',
      action: 'Checking off itemized rate-card lines',
      done: 'Estimate checked off & logged in CRM'
    },
    scenarios: [
      scene(
        'Price a move-out clean',
        'What would a two-bedroom move-out clean cost?',
        'Our sample rate card is ₱2,400 for the base clean plus ₱600 per bedroom. That’s ₱3,600 for two bedrooms. An oven deep clean adds ₱450. Which scope should I quote?',
        'Loaded Move-Out Rate Card & checked add-on pricing',
        {
          title: 'Draft Estimate Q-104 (Sample Rate Card)',
          rows: [
            ['Base move-out clean', '₱2,400'],
            ['2 Bedrooms (2 × ₱600)', '₱1,200'],
            ['Optional: Oven deep clean', '+₱450']
          ],
          pendingStatus: 'Base total: ₱3,600 · With oven: ₱4,050'
        },
        [
          [
            'Quote the base clean',
            'Draft estimate Q-104 · Base ₱2,400 + two bedrooms ₱1,200 = ₱3,600. Ready for review.',
            { status: 'Estimate Q-104 · ₱3,600', detail: 'Saved to CRM Lead Board with follow-up reminder scheduled.' }
          ],
          [
            'Include the oven',
            'Draft estimate Q-104 · Base ₱2,400 + bedrooms ₱1,200 + oven ₱450 = ₱4,050. Ready for review.',
            { status: 'Estimate Q-104 · ₱4,050', detail: 'Itemized estimate + oven add-on saved to CRM for follow-up.' }
          ]
        ]
      ),
      scene(
        'Fit a catering budget',
        'Can we cater lunch for 30 people within ₱12,000?',
        'Boxed lunches are ₱350 each, or ₱10,500 for 30. Delivery is ₱600. That leaves ₱900 for optional drinks at ₱30 each.',
        'Checked 30-guest menu pricing against ₱12,000 budget ceiling',
        {
          title: 'Catering Quote · 30 Guests (Sample)',
          rows: [
            ['30 Boxed lunches (₱350 ea)', '₱10,500'],
            ['Delivery fee', '₱600'],
            ['Optional: 30 Drinks (₱30 ea)', '+₱900']
          ],
          pendingStatus: 'Budget ceiling: ₱12,000'
        },
        [
          [
            'Include 30 drinks',
            'Draft quote · Lunches ₱10,500 + delivery ₱600 + drinks ₱900 = ₱12,000. Exactly on budget.',
            { status: 'Quote Ready · ₱12,000', detail: 'Matches the ₱12,000 budget cap exactly with meals, drinks & delivery.' }
          ],
          [
            'Meals and delivery only',
            'Draft quote · Lunches ₱10,500 + delivery ₱600 = ₱11,100. Remaining budget: ₱900.',
            { status: 'Quote Ready · ₱11,100', detail: '₱900 under budget; logged as an active catering lead.' }
          ]
        ]
      ),
      scene(
        'Qualify a painting inquiry',
        'Can you quote repainting our office? I only know it has five rooms.',
        'Five rooms gives me a starting point. Wall area and surface condition determine paint and labor. Do you have measurements, or should I prepare a site-visit request?',
        'Identified missing wall-area & surface condition inputs before quoting',
        {
          title: 'Office Painting Lead Brief (Sample)',
          rows: [
            ['Known scope', '5-room commercial office'],
            ['Rate (2 coats, sound walls)', '₱220 / m²'],
            ['Missing details', 'Wall area (m²) & surface prep']
          ],
          pendingStatus: 'Needs measurements or site visit'
        },
        [
          [
            'We have 180 m² of sound walls',
            'Preliminary estimate · 180 m² × ₱220/m² = ₱39,600 for two coats on sound walls. Lead note: confirm measurements and finish before issuing the quote.',
            { status: 'Preliminary Estimate · ₱39,600', detail: 'CRM lead tagged for measurement & finish verification.' }
          ],
          [
            'Request a site visit',
            'Site-visit brief prepared: five-room office, area unknown. The estimator should measure paintable walls and assess repairs before pricing.',
            { status: 'Site-Visit Brief Logged', detail: 'Assigned to field estimator to measure walls before pricing.' }
          ]
        ]
      )
    ]
  },

  jules: {
    name: 'Jules',
    role: 'Order Resolution Agent',
    field: 'Orders',
    audience: 'Online shops and retailers',
    page: 'agent3.html',
    headline: 'Make an order right.',
    intro: 'Bring Jules a damaged order, address change, or late return. They check live inventory and store policy, then prepare the customer’s chosen remedy.',
    workflowSteps: [
      'Inspect order & live stock',
      'Apply store return policy',
      'Prepare chosen remedy'
    ],
    poseCaptions: {
      idle: 'Ready · Standing by for order support',
      action: 'Inspecting damaged parcel & live stock',
      done: 'Order confirmation slip ready to ship'
    },
    scenarios: [
      scene(
        'Replace a broken lamp',
        'One of my two lamps arrived cracked. The blue shade is sold out.',
        'I found two lamps on sample order S-208. We can replace the damaged one in cream at no charge or prepare a ₱1,450 refund for that lamp. Which works for you?',
        'Verified Order S-208, confirmed Blue=0 stock, Cream=In Stock, Damaged-on-Arrival eligible',
        {
          title: 'Order S-208 & Stock Check (Sample)',
          rows: [
            ['Order S-208', '2× Ceramic Lamp (Blue · ₱1,450 ea)'],
            ['Live inventory', 'Blue: Sold Out (0) · Cream: In Stock'],
            ['Policy rule', 'Free swap or ₱1,450 refund for broken item']
          ],
          pendingStatus: '2 policy-approved remedies ready'
        },
        [
          [
            'Choose cream',
            'Replacement request prepared: one cream lamp, ₱0 due. Your undamaged lamp stays on the order.',
            { status: 'Replacement Ready · Cream (₱0)', detail: '1× Cream lamp reserved for next-day dispatch; undamaged lamp untouched.' }
          ],
          [
            'Choose the refund',
            'Refund request prepared for ₱1,450 for the damaged lamp. It is ready for store approval.',
            { status: 'Refund Ready · ₱1,450', detail: 'Partial refund slip for 1 damaged lamp queued for store sign-off.' }
          ]
        ]
      ),
      scene(
        'Change a delivery address',
        'My parcel goes out today. Can I change the address?',
        'Sample order S-219 is packed but hasn’t been handed to the courier. Your saved office and home addresses are both in the same delivery zone.',
        'Checked courier handoff cutoff & delivery zone parity for Order S-219',
        {
          title: 'Order S-219 Dispatch Queue (Sample)',
          rows: [
            ['Status', 'Packed · Pre-courier handoff'],
            ['Saved addresses', 'Home & Office (Same delivery zone · ₱0 fee)']
          ],
          pendingStatus: 'Label swap possible before courier pickup'
        },
        [
          [
            'Use my office',
            'Dispatch note updated in the demo: use the saved office address. The packing team would print a replacement label before handoff.',
            { status: 'Updated · Office Address', detail: 'Replacement shipping label queued for packing desk before pickup.' }
          ],
          [
            'Keep my home address',
            'Your home address stays on the sample label. The order remains in today’s dispatch queue.',
            { status: 'Confirmed · Home Address', detail: 'Order S-219 remains in today’s scheduled courier batch.' }
          ]
        ]
      ),
      scene(
        'Handle a late return',
        'I bought a chair 40 days ago. Can I return it?',
        'The sample store accepts change-of-mind returns for 30 days. Defects go through a separate review. What happened with the chair?',
        'Checked purchase date (Day 40) against 30-day standard return window',
        {
          title: 'Return Policy Evaluation (Sample)',
          rows: [
            ['Days since purchase', '40 days (10 days past standard window)'],
            ['Change-of-mind policy', '30 days maximum'],
            ['Defect coverage', 'Separate warranty review eligible']
          ],
          pendingStatus: 'Awaiting reason to route correctly'
        },
        [
          [
            'The hinge broke',
            'Defect review prepared. The next step is a photo of the hinge and the order number so support can assess repair or replacement.',
            { status: 'Defect Review Opened', detail: 'Routed to warranty team with photo-request checklist.' }
          ],
          [
            'I changed my mind',
            'The standard return window ended 10 days ago. I’ve prepared an exception request for the store manager with no refund promised.',
            { status: 'Manager Exception Logged', detail: 'Policy enforced accurately; escalated cleanly without promising a refund.' }
          ]
        ]
      )
    ]
  },

  noor: {
    name: 'Noor',
    role: 'Stock Reorder Assistant',
    field: 'Inventory',
    audience: 'Cafés, restaurants, and small retailers',
    page: 'agent4.html',
    headline: 'Order what the weekend needs.',
    intro: 'Ask Noor to compare shelf stock, recent sales pace, incoming deliveries, and supplier minimums before drafting a purchase order for manager approval.',
    workflowSteps: [
      'Compare stock & sales pace',
      'Factor incoming deliveries',
      'Draft PO for manager approval'
    ],
    poseCaptions: {
      idle: 'Ready · Stock sheet & oat milk ready',
      action: 'Weighing oat milk & tallying stock sheet',
      done: 'Purchase order checked off & ready'
    },
    scenarios: [
      scene(
        'Forecast weekend oat milk',
        'We have 24 liters of oat milk. Will it last the weekend?',
        'At last weekend’s pace you’ll use 60 L. That leaves a 36 L gap. Your supplier sells 12 L cases. Three cases cover demand; four also give you a 12 L buffer.',
        'Compared 24 L shelf stock against 60 L weekend demand & 12 L supplier case size',
        {
          title: 'Weekend Oat Milk Projection (Sample)',
          rows: [
            ['Current shelf stock', '24 L'],
            ['Expected weekend usage', '60 L (Last Saturday pace)'],
            ['Projected shortfall', '-36 L (3 cases of 12 L)']
          ],
          pendingStatus: 'Shortfall detected · Draft PO ready'
        },
        [
          [
            'Cover demand only',
            'Draft purchase order · 3 cases × 12 L = 36 L. Starting stock plus delivery is 60 L, matching expected use.',
            { status: 'Draft PO · 3 Cases (36 L)', detail: '60 L total available for weekend; ready for manager approval.' }
          ],
          [
            'Add the buffer',
            'Draft purchase order · 4 cases × 12 L = 48 L. You’ll have 72 L available and 12 L left after forecast demand.',
            { status: 'Draft PO · 4 Cases (48 L)', detail: '72 L total available (+12 L safety buffer); ready for manager approval.' }
          ]
        ]
      ),
      scene(
        'Count an incoming delivery',
        'We need 90 cups. There are 30 on the shelf and 40 due tomorrow.',
        'If tomorrow’s delivery lands, you’re 20 cups short. With packs of 25, one more pack covers it. Is the incoming shipment confirmed?',
        'Reconciled 30 on-hand + 40 incoming against 90-cup target (packs of 25)',
        {
          title: '12 oz Cup Stock Sheet (Sample)',
          rows: [
            ['Event requirement', '90 cups'],
            ['On shelf + incoming', '30 on hand + 40 due tomorrow'],
            ['Supplier pack size', '25 cups per pack']
          ],
          pendingStatus: 'Depends on tomorrow’s shipment confirmation'
        },
        [
          [
            'Delivery is confirmed',
            'Draft order · 1 pack of 25. With 30 on hand and 40 incoming, total available is 95 cups.',
            { status: 'Draft PO · 1 Pack (25 cups)', detail: 'Total supply: 95 cups (30 + 40 + 25).' }
          ],
          [
            'Delivery is delayed',
            'Revised draft · 3 packs of 25 for the event. With 30 on hand, you’ll have 105 cups without counting the delayed shipment.',
            { status: 'Revised PO · 3 Packs (75 cups)', detail: 'Total supply: 105 cups safely excluding the delayed shipment.' }
          ]
        ]
      ),
      scene(
        'Meet a supplier minimum',
        'We need six coffee bags. Our usual supplier requires ten.',
        'The usual supplier charges ₱400 per bag with a ten-bag minimum. A local supplier sells six at ₱440 each. Both can deliver before opening.',
        'Compared usual supplier MOQ (10 × ₱400) vs local supplier (6 × ₱440)',
        {
          title: 'Supplier Minimum Comparison (Sample)',
          rows: [
            ['Local supplier (No MOQ)', '6 bags × ₱440 = ₱2,640 (0 surplus)'],
            ['Usual supplier (10-bag MOQ)', '10 bags × ₱400 = ₱4,000 (4 carry over)']
          ],
          pendingStatus: 'Both deliver before morning open'
        },
        [
          [
            'Minimize cash today',
            'Local supplier draft · 6 × ₱440 = ₱2,640. That covers the six bags needed and leaves no surplus.',
            { status: 'Draft PO · Local (₱2,640)', detail: 'Saves ₱1,360 in immediate cash with zero extra inventory.' }
          ],
          [
            'Buy for next week too',
            'Usual supplier draft · 10 × ₱400 = ₱4,000. Six bags cover this week and four carry over.',
            { status: 'Draft PO · Usual (₱4,000)', detail: 'Locks in lower ₱400/bag unit cost; 4 bags roll into next week.' }
          ]
        ]
      )
    ]
  },

  rafa: {
    name: 'Rafa',
    role: 'Shift Coverage Agent',
    field: 'Staffing',
    audience: 'Restaurants, stores, and service teams',
    page: 'agent5.html',
    headline: 'Find someone who can open.',
    intro: 'Give Rafa a last-minute shift call-out or swap. He checks opening permissions, availability, and the 40-hour overtime cap before drafting coverage requests.',
    workflowSteps: [
      'Audit hours & certifications',
      'Filter overtime-safe options',
      'Draft shift coverage request'
    ],
    poseCaptions: {
      idle: 'Ready · Shift roster & hours open',
      action: 'Checking watch & overtime-safe roster',
      done: 'Zero-overtime shift coverage drafted'
    },
    scenarios: [
      scene(
        'Cover Saturday’s opener',
        'Who can cover Saturday, 8–4, without exceeding our 40-hour cap?',
        'Diego is opener-trained, available, and scheduled for 30 hours. Adding eight brings him to 38. Maya would reach 44. I can draft Diego’s request or check a split.',
        'Checked 40-hour overtime limit & opening-key clearance across Saturday roster',
        {
          title: 'Saturday 8–4 Roster Check (Sample)',
          rows: [
            ['Diego (Opener-trained)', '30h scheduled (38h full / 34h split · Eligible)'],
            ['Sam (Available 12–4)', '32h scheduled (36h split · Eligible)'],
            ['Maya (Opener-trained)', '36h scheduled (44h · Blocked Overtime)']
          ],
          pendingStatus: 'Zero-overtime options ready'
        },
        [
          [
            'Ask Diego',
            'Request draft for Diego: “Can you open Saturday, 8–4?” Projected total: 38 hours. The shift stays open until he accepts.',
            { status: 'Draft Sent · Diego (8–4 · 38h)', detail: 'Single coverage request ready; shift stays open pending Diego’s reply.' }
          ],
          [
            'Split the shift',
            'Split proposal · Diego opens 8–12, then Sam covers 12–4. Their projected totals are 34 and 36 hours. Two acceptances are needed.',
            { status: 'Split Draft · Diego 8–12 & Sam 12–4', detail: 'Both stay safely under 40h (34h & 36h); 2 acceptances required.' }
          ]
        ]
      ),
      scene(
        'Check a proposed swap',
        'Can Jo take Inez’s register shift and give Inez a closing shift?',
        'Both are free and register-trained. Only Jo has closing clearance. Inez can handle the register at close if a trained closer stays on duty.',
        'Verified closing-key permissions & register qualifications for Jo and Inez',
        {
          title: 'Shift Swap Clearance Check (Sample)',
          rows: [
            ['Jo', 'Register-trained + Closing clearance'],
            ['Inez', 'Register-trained · No lockup clearance'],
            ['Bea (On duty)', 'Lead closer already scheduled at lockup']
          ],
          pendingStatus: 'Closing clearance rule flagged'
        },
        [
          [
            'Keep Jo as closer',
            'Swap withdrawn. The original roster keeps Jo assigned to closing duties and Inez on her register shift.',
            { status: 'Original Roster Kept', detail: 'Lockup compliance protected; no schedule edits applied.' }
          ],
          [
            'Pair Inez with a closer',
            'Revised swap draft · Inez handles register; lead closer Bea already covers lockup. Jo takes Inez’s original shift. Ready for supervisor review.',
            { status: 'Revised Swap Draft Ready', detail: 'Lockup stays covered by Bea; queued for supervisor sign-off.' }
          ]
        ]
      ),
      scene(
        'Cover a partial absence',
        'Our barista has to leave at 2. Who can cover until 6?',
        'Lina is barista-trained and free 2–5. Omar is trained and free 3–6. Neither can cover all four hours alone.',
        'Matched trained baristas across 2:00–6:00 PM availability overlap (3–5 PM)',
        {
          title: '2:00–6:00 PM Barista Gap (Sample)',
          rows: [
            ['Lina (Barista-trained)', 'Available 2:00–5:00 PM'],
            ['Omar (Barista-trained)', 'Available 3:00–6:00 PM'],
            ['Overlap handoff window', '3:00 PM or 5:00 PM']
          ],
          pendingStatus: '2 split-handoff schedules available'
        },
        [
          [
            'Hand off at 3',
            'Coverage draft · Lina 2–3, Omar 3–6. All four hours covered. Both staff members need to accept.',
            { status: 'Drafted · Lina 2–3 & Omar 3–6', detail: 'All 4 hours covered with two pending staff confirmations.' }
          ],
          [
            'Hand off at 5',
            'Coverage draft · Lina 2–5, Omar 5–6. The later handoff keeps Lina through the afternoon rush.',
            { status: 'Drafted · Lina 2–5 & Omar 5–6', detail: 'Keeps Lina on espresso bar through afternoon peak.' }
          ]
        ]
      )
    ]
  },

  zora: {
    name: 'Zora',
    role: 'Campaign Launch Assistant',
    field: 'Campaigns',
    audience: 'Local businesses, franchises, and marketing teams',
    page: 'agent6.html',
    headline: 'Give quiet hours a campaign.',
    intro: 'Set a goal for Zora. She turns your open calendar slots, audience, and discount limits into on-brand email, SMS, and social drafts ready for owner approval.',
    workflowSteps: [
      'Read open slots & margin cap',
      'Draft on-brand campaign copy',
      'Wait for owner launch approval'
    ],
    poseCaptions: {
      idle: 'Ready · Amber swatch & campaign card set',
      action: 'Matching amber swatch to campaign card',
      done: 'Tuesday Refresh draft ready to launch'
    },
    scenarios: [
      scene(
        'Fill eight Tuesday slots',
        'Our salon has eight Tuesday openings. Keep the discount within 10%.',
        'I’d feature the quiet Tuesday appointment and give guests a direct booking link. We can lead with early access at full price or offer 10% on those eight slots.',
        'Checked 8 open Tuesday salon slots & enforced 10% maximum discount cap',
        {
          title: 'Tuesday Campaign Brief (Sample)',
          rows: [
            ['Open inventory', '8 Tuesday appointments (10 AM–4 PM)'],
            ['Margin guardrail', '10% maximum discount cap enforced'],
            ['Channels ready', 'Email (full price) or Social (TUESDAY10)']
          ],
          pendingStatus: '2 on-brand campaign options ready'
        },
        [
          [
            'Keep full price',
            'Email draft · Subject: A quieter Tuesday at the salon. Body: Eight appointments are open this Tuesday. Pick your stylist and take a little time for yourself. CTA: Choose a Tuesday slot.',
            { status: 'Email Draft Ready · 0% Discount', detail: 'Preserves full service margin; ready for owner approval to send.' }
          ],
          [
            'Offer 10% off',
            'Social draft · Eight Tuesday appointments just opened. Take 10% off your Tuesday service with TUESDAY10 while those slots last. CTA: Book a Tuesday appointment.',
            { status: 'Social Draft Ready · 10% Cap', detail: 'Code TUESDAY10 auto-stops once all 8 slots book; awaiting approval.' }
          ]
        ]
      ),
      scene(
        'Bring café regulars back',
        'Write a message for regulars who haven’t visited in a month.',
        'For opted-in regulars, I’d lead with something worth returning for. Which feature should the message highlight?',
        'Segmented opted-in 30-day lapsed regulars & checked active menu highlights',
        {
          title: 'Regulars Win-Back Brief (Sample)',
          rows: [
            ['Audience', 'Opted-in regulars (30+ days since last visit)'],
            ['Angle A', 'New seasonal cinnamon oat latte (Email)'],
            ['Angle B', '7–9 AM order-ahead pickup window (SMS)']
          ],
          pendingStatus: 'Choose highlight angle to generate copy'
        },
        [
          [
            'The new seasonal latte',
            'Email draft · Subject: Your next café favorite? Body: Our cinnamon oat latte is here. Drop in this week and tell us how you like it. CTA: See the seasonal menu.',
            { status: 'Win-Back Email Ready', detail: 'On-brand email draft queued for owner review.' }
          ],
          [
            'The morning pickup window',
            'SMS draft · Your morning coffee can be ready when you are. Order ahead for pickup between 7 and 9 this week. CTA: Choose a pickup time.',
            { status: 'Win-Back SMS Ready', detail: 'Concise SMS draft with pickup link queued for owner review.' }
          ]
        ]
      ),
      scene(
        'Promote a sold-out workshop',
        'Our pottery workshop sold out, but people keep asking about tickets.',
        'Let’s use the interest without advertising seats we can’t offer. Would you rather build a waitlist for cancellations or collect interest for the next class?',
        'Verified 0 remaining seats so copy never advertises unavailable tickets',
        {
          title: 'Pottery Workshop Status (Sample)',
          rows: [
            ['Current session', 'Sold out (0 seats available)'],
            ['Goal', 'Capture demand without over-promising seats']
          ],
          pendingStatus: 'Choose waitlist or next-class capture'
        },
        [
          [
            'Build a waitlist',
            'Post draft · This pottery session is full. Join the cancellation list and we’ll reach out in order if a seat opens. CTA: Join this session’s waitlist.',
            { status: 'Waitlist Post Ready', detail: 'Captures cancellation demand cleanly; awaiting owner approval.' }
          ],
          [
            'Collect next-class interest',
            'Post draft · Missed the pottery workshop? Tell us you’re interested and we’ll send the next date when it’s set. CTA: Get the next class announcement.',
            { status: 'Next-Class Post Ready', detail: 'Builds launch list for the next date; awaiting owner approval.' }
          ]
        ]
      )
    ]
  },

  camille: {
    name: 'Camille',
    role: 'AI Sales & Lead Generation Specialist',
    field: 'Sales & Leads',
    audience: 'Salons, real estate, cleaning, clinics, and service firms',
    page: '/lead-generation-agent#sales-specialist',
    headline: 'Qualify leads and book while buyers are ready.',
    intro: 'Test Camille on Messenger or Instagram DMs. She answers pricing questions, collects budget and timing, logs simulated CRM records, and hands complex requests to your sales team.',
    workflowSteps: [
      'Identify intent & answer from offer menu',
      'Collect budget, timing & contact consent',
      'Log CRM lead, book slot, or hand over'
    ],
    poseCaptions: {
      idle: 'Ready · Social inbox & CRM pipeline open',
      action: 'Qualifying inquiry & checking live slots',
      done: 'Qualified lead synced to CRM'
    },
    scenarios: [
      scene(
        'Condo buyer asking about pricing',
        'Hi, how much are your 2-bedroom Makati condos?',
        'Our 2BR Makati units start at ₱9.4M (bank financing available). What budget range are you targeting and when would you prefer a showroom viewing?',
        'Shared approved 2BR starting range & asked 2 qualification questions',
        {
          title: 'Condo Lead Qualification (Sample)',
          rows: [
            ['Starting price', '₱9.4M (2BR Makati, 58–64 sqm)'],
            ['Target budget', 'Awaiting reply'],
            ['CRM status', 'Not created until qualified']
          ],
          pendingStatus: 'Choose buyer reply to see CRM action'
        },
        [
          [
            'Share ₱10M budget & Sunday viewing',
            '₱10M matches our 2BR Corner Unit (₱9.85M). I created a simulated CRM lead and reserved a tentative Sunday 3:00 PM viewing.',
            { status: 'CRM Lead Created · Qualified', detail: 'Budget ₱10M · Sunday 3:00 PM viewing offered (Simulated).' }
          ],
          [
            'Ask for a sales rep (4-branch deal)',
            'Assigned to Carla (Sales Lead) with full chat history and paused automated replies.',
            { status: 'Handed Over · Bot Paused', detail: 'Ownership moved to Carla; no premature booking created.' }
          ]
        ]
      ),
      scene(
        'Salon customer requesting Saturday consult',
        'Is a facial consultation available this Saturday?',
        'Yes—our HydraGlow Facial Consultation (₱1,500 · 45 min) has Saturday openings at 11:00 AM and 2:30 PM. Which time do you prefer?',
        'Checked Saturday salon calendar & offered 2 open consultation slots',
        {
          title: 'Salon Consultation Booking (Sample)',
          rows: [
            ['Service', 'HydraGlow Facial Consultation (₱1,500)'],
            ['Open Saturday slots', '11:00 AM · 2:30 PM'],
            ['Booking status', 'Awaiting customer confirmation']
          ],
          pendingStatus: 'Pick a Saturday time or request a human'
        },
        [
          [
            'Confirm Saturday 2:30 PM',
            'Booked Saturday at 2:30 PM in the simulated calendar and moved Bea Santos to Booked in CRM.',
            { status: 'Booked · Sat 2:30 PM (Simulated)', detail: 'Lead + calendar entry synced; replay stays idempotent.' }
          ],
          [
            'Ask for a stylist first',
            'Assigned to the Salon Desk Lead and paused automated replies. Zero bookings counted.',
            { status: 'Human Handover · 0 Bookings', detail: 'Sensitive-skin question passed cleanly to staff.' }
          ]
        ]
      )
    ]
  },

  paolo: {
    name: 'Paolo',
    role: 'AI Social Media & Marketing Specialist',
    field: 'Social Media',
    audience: 'Local businesses, clinics, retail, hospitality, and agencies',
    page: '/lead-generation-agent#social-specialist',
    headline: 'Turn comments, DMs, and content into bookings.',
    intro: 'Try Paolo on Facebook comments, Instagram DMs, and weekly content calendars. He answers FAQs, flags warm leads, drafts 7-day schedules, and summarizes campaign performance.',
    workflowSteps: [
      'Match comment or DM to approved offers',
      'Draft 7-day calendar & permitted follow-ups',
      'Flag sales opportunities & report conversions'
    ],
    poseCaptions: {
      idle: 'Ready · Social comments & content calendar open',
      action: 'Matching comment-to-DM & drafting calendar',
      done: 'Post scheduled & warm lead flagged'
    },
    scenarios: [
      scene(
        'Facebook comment asking “How much?”',
        'Comment on Facial Promo post: "How much po?"',
        'Public reply confirms rate card sent via DM. Permitted private DM shares HydraGlow Facial Consultation (₱1,500) and asks if Saturday works.',
        'Matched comment to active offer catalog & avoided guessing unmatched promos',
        {
          title: 'FB Comment-to-DM Rule (Sample)',
          rows: [
            ['Matched offer', 'HydraGlow Facial Consultation (₱1,500)'],
            ['Private follow-up', 'Permitted DM with rate card'],
            ['Unmatched fallback', 'Escalate to human social desk']
          ],
          pendingStatus: 'Test matched DM reply or unmatched offer'
        },
        [
          [
            'Buyer replies in DM for Saturday',
            'Flagged as a warm sales opportunity and created a simulated CRM lead linked to the thread.',
            { status: 'Sales Opportunity Flagged', detail: 'Simulated CRM lead created from FB Comment-to-DM.' }
          ],
          [
            'Unmatched expired bundle comment',
            'Did not guess a price—routed to human social team for clarification with zero CRM lead created.',
            { status: 'Escalated to Human · No Guess', detail: 'Unmatched offer cleanly handed off for clarification.' }
          ]
        ]
      ),
      scene(
        'Draft weekly 7-day content calendar',
        'Create a 7-day Facebook & Instagram calendar and summarize last week’s results.',
        'Drafted 7 posts (Mon–Sun) with platform, format, caption, and CTA. Last week’s reels drove 9 bookings vs. 2 from static posts—recommend prioritizing short comment-to-DM reels.',
        'Prepared 7-day draft calendar & reviewed sample campaign conversion rates',
        {
          title: 'Weekly Content Calendar (Sample)',
          rows: [
            ['Draft posts', '7 posts (Mon–Sun · IG & FB)'],
            ['Scheduled vs Published', '0 Scheduled · 0 Published'],
            ['Top recommendation', 'Focus Thu reel on GLOW comment-to-DM']
          ],
          pendingStatus: 'Approve a draft post to move it to Scheduled'
        },
        [
          [
            'Schedule Thursday GLOW Reel',
            'Moved Thursday’s Facebook Reel from Draft to Scheduled (distinct from Published) and linked the GLOW comment trigger.',
            { status: '1 Post Scheduled (Not Published)', detail: '6 drafts + 1 scheduled post ready for publishing.' }
          ]
        ]
      )
    ]
  }
};
