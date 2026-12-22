# ACES INTELLIGENCE | AGENTS

Dedicated web platform for **ACES INTELLIGENCE** AI employees, featuring selectable 2026 AI / API service providers and 6 dedicated interactive agent websites built for real daily operations.

## 6 Interactive AI Agent Websites

1. **Booking Concierge (`agent1.html`)** — *Salons, spas, and service shops*
   - Prompt: *"My sister and I want haircuts after 4 on Saturday. Can we go at the same time?"*
   - Checks two stylists' Saturday calendars, proposes matching side-by-side times, and books both appointments after confirmation.
2. **Lead & Quote Assistant (`agent2.html`)** — *Cleaners, contractors, and event suppliers*
   - Prompt: *"I need a move-out clean for a two-bedroom condo on Friday. Can you send me an estimate?"*
   - Asks for missing scope details, calculates an itemized estimate from the company's rate card, and creates a CRM lead for follow-up.
3. **Order Resolution Agent (`agent3.html`)** — *Online shops and retailers*
   - Prompt: *"I ordered two lamps. One arrived broken, and the color I bought is sold out. What can you do?"*
   - Checks the sample order, live SKU inventory, and 30-day Damaged-on-Arrival policy; presents eligible remedies and executes the customer's chosen resolution.
4. **Stock Reorder Assistant (`agent4.html`)** — *Cafés, restaurants, and small retailers*
   - Prompt: *"Will we have enough oat milk for the weekend if sales look like last Saturday?"*
   - Compares stock on hand, recent weekend POS sales, and incoming supplier deliveries, flags the shortfall, and drafts a purchase order for manager approval.
5. **Shift Coverage Agent (`agent5.html`)** — *Restaurants, stores, and service teams*
   - Prompt: *"Our Saturday opener called in sick. Who can cover without going into overtime?"*
   - Checks availability, opening-duty certifications, and weekly hours under the 40-hour overtime cap, ranks eligible replacements with reasons, and drafts a coverage request.
6. **Campaign Launch Assistant (`agent6.html`)** — *Local businesses, franchises, and marketing teams*
   - Prompt: *"Our salon has eight empty Tuesday slots. Build a promotion that stays within a 10% discount."*
   - Uses open Tuesday slots and brand guardrails (blocking discounts over 10%) to draft a customer email and social post with a tracked booking link for owner approval.

## Supported AI / API Service Providers (2026)

- **OpenAI**: `gpt-6.2-astra`, `gpt-6.2-sol`, `gpt-6-luna`, `gpt-5.5`
- **Anthropic**: `claude-sonnet-5.5`, `claude-sonnet-5`, `claude-opus-4.6`, `claude-haiku-5.5`
- **Google Gemini**: `gemini-4-argon`, `gemini-3.8-flash`, `gemini-3.5-flash-lite`
- **xAI Grok**: `grok-4.7`, `grok-4.6-fast`
- **DeepSeek**: `deepseek-v4-pro`, `deepseek-v4.1-flash`
- **Custom / Private API**: OpenRouter, Azure AI Foundry (VPC), Amazon Bedrock, Self-Hosted vLLM / Ollama

## Deployment

Static site ready for zero-config Vercel deployment (`vercel.json` included).

## Inquiry delivery

Only a consented form submission calls `/api/inquiry`. Configure server-side `ACES_LEADS_WEBHOOK_URL` and `ACES_INBOUND_LEAD_SECRET` to match ACES Leads. Leads owns the CRM write and Resend notification. A missing or mismatched receipt returns HTTP 503. Retry on the same page to keep the original submission ID.

Run `node --test tests/*.test.mjs` to check consent and the receipt contract.
