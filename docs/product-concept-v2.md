# Product Concept: Clipmark v2 — Springboard Plan

## Decision
**Clipmark it is.** The board confirmed we stick with Clipmark (Concept A). More importantly, we have an existing codebase — "Links" (babylondreams-links) — that already solves ~60% of the core problem.

## Existing Codebase: "Links"
- **Stack:** Python 3.11+ / FastAPI / Jinja2 / file-based storage
- **What works:** URL archival (PDF, Markdown, WARC), AI summarization (OpenAI + Anthropic), auth, import/export (5 formats), content processing (trafilatura, newspaper4k, Playwright, yt-dlp), API keys for mobile
- **Size:** ~11K lines of service-layer code, battle-tested in production
- **Last active:** Aug 2025
- **License:** GPL v3 (will need to address for SaaS — check compatibility)

## Architecture Decision: Hybrid

**Keep FastAPI backend. Add Next.js frontend.**

Why not rewrite everything in Next.js:
- The archival engine (trafilatura, Playwright, yt-dlp, weasyprint) is Python-native
- AI service with retry logic, provider fallback — mature and working
- Content processing pipeline — 11K lines of tested code
- Rewriting would take 4-6 weeks with high risk of regressions

Why add Next.js frontend:
- Modern SaaS UX (server components, streaming, real-time updates)
- Auth UI, pricing page, dashboard — all faster in React
- Chrome extension communicates via REST API regardless
- Stripe checkout integration is well-documented for Next.js

```
┌──────────────┐     ┌──────────────────┐     ┌──────────────┐
│ Chrome Ext   │────▶│  FastAPI Backend  │────▶│  PostgreSQL  │
│ (Manifest V3)│     │  (existing + new) │     │  (Supabase)  │
└──────────────┘     └────────┬─────────┘     └──────────────┘
┌──────────────┐              │
│ Next.js Web  │──────────────┘
│ (new)        │
└──────────────┘
```

## What We Build vs. What We Reuse

### Reuse from Links (minimal adaptation)
- `services/ai_service.py` — AI summarization with OpenAI/Anthropic
- `services/archiver.py` — Background job processing
- `services/archive_content_processor.py` — Content type routing
- `services/metadata.py` — Metadata management
- `services/validation.py` — URL validation
- `assets/python/webcatcher.py` — Core archival script
- `assets/python/*_archiver.py` — Media archivers

### New (not in Links)
- **PostgreSQL schema** — Replace file-based JSON with proper DB (multi-tenant)
- **SaaS auth** — Email/password signup, team accounts (Better Auth or Clerk)
- **Stripe integration** — Subscription management, billing portal
- **Next.js frontend** — Dashboard, search, settings, pricing, landing
- **Chrome extension** — One-click save, right-click context menu
- **Semantic search** — pgvector embeddings for AI-powered search
- **Auto-tagging** — AI-generated tags from content analysis
- **API layer** — REST endpoints for extension and frontend

### Adapt from Links
- `services/auth.py` — Extend from file-based to DB-backed SaaS auth
- `services/export.py` — Keep but add API endpoints
- `services/import_service.py` — Keep but add API endpoints
- `main.py` — Strip Jinja2 routes, expose REST API only

## Updated MVP Scope (v0.1)

### Phase 1: Foundation (Week 1)
1. Copy Links FastAPI services into our repo (backend/)
2. Set up PostgreSQL (Supabase) with schema: users, links, tags, archives
3. Replace file-based auth with Better Auth (email/password)
4. Add Stripe checkout (free + pro tiers)
5. Adapt archival pipeline to store in DB + object storage instead of filesystem
6. Next.js frontend shell: landing page, signup, login, dashboard

### Phase 2: Core Product (Week 2-3)
7. Web save flow: paste URL → archive → AI summarize → display
8. Dashboard: list saved links, search, filter by tag/date
9. Auto-tagging via AI
10. Chrome extension: one-click save from any page
11. Stripe billing portal (upgrade, cancel, manage subscription)

### Phase 3: Differentiation (Week 3-4)
12. Semantic search (pgvector + embeddings)
13. Weekly digest email (surface saved knowledge)
14. Import from existing bookmark tools (Raindrop, Pocket, browser bookmarks)

## Revenue Math (unchanged)
- Pro at €9/month = €108/year per user
- Need ~148 paying Pro users to hit €16K
- At 3% conversion: ~5,000 free users
- At 5% conversion: ~3,000 free users

## Risk: GPL License
The existing codebase is GPL v3. If we use it, the SaaS service may need to:
- Make source available to users (AGPL concern if it were AGPL, but GPL v3 is fine for SaaS)
- Include GPL license notices
- Ensure any modifications are also GPL-compatible

**Recommendation:** Confirm with board whether we're OK shipping under GPL v3 or if we need to rewrite the archival services from scratch to use a more permissive license (MIT/Apache).

## Next Steps
1. Board confirms: OK with GPL v3, or rewrite archival engine?
2. Board confirms: Copy babylondreams-links into our repo, or reference as submodule?
3. Redirect founding engineer from pure Next.js foundation to hybrid architecture
