# Product Concept: Clipmark

## One-Liner
AI-powered knowledge management — save anything, understand everything, find it instantly.

## Problem
Knowledge workers consume hundreds of articles, papers, tweets, and docs per month. They bookmark things they'll "read later" and never do. When they need the insight, they can't find it. Existing bookmark tools are dumb folders. Note-taking apps require manual effort. Nobody has time for either.

## Solution
Clipmark is a browser extension + web app that:
1. **Captures** any web content (articles, PDFs, tweets, videos) with one click
2. **Extracts** key insights automatically using AI — summaries, key quotes, action items
3. **Organizes** into a personal knowledge graph with auto-tagging and semantic search
4. **Surfaces** the right knowledge at the right time via AI-powered "recall"

## Target Customer
- Knowledge workers: developers, researchers, product managers, consultants, writers
- 25-45 years old, information-heavy workflows
- Already use bookmark tools (Raindrop, Pocket) or note apps (Notion, Obsidian) but feel the gap
- Willing to pay for tools that save them time

## Competitive Landscape
| Tool | What it does | Where it falls short |
|------|-------------|---------------------|
| Pocket/Instapaper | Save to read later | No AI extraction, no knowledge graph |
| Raindrop.io | Visual bookmarks | No AI, no insights |
| Notion | Notes and databases | Manual effort, no auto-extraction |
| Obsidian | Personal knowledge base | High friction, no web capture |
| Readwise Reader | Read + highlight | Expensive ($8/mo+), limited AI |
| Mem.ai | AI notes | Broad scope, unfocused |

**Clipmark's edge:** Best-in-class AI extraction + zero-friction capture + knowledge graph. Focused on one thing: turning consumption into knowledge.

## Pricing Model
- **Free tier:** 50 saves/month, basic search, 7-day retention
- **Pro: €9/month** (€90/year): Unlimited saves, AI extraction, semantic search, unlimited retention, API access
- **Team: €7/user/month:** Shared knowledge bases, team highlights

## Revenue Math (€16K/year target)
- Pro at €9/month = €108/year per user
- Need ~148 paying Pro users to hit €16K
- At 3% conversion from free to paid, need ~5,000 free users
- At 5% conversion: ~3,000 free users
- This is realistic for a well-executed niche tool

## MVP Scope (v0.1)
- Chrome extension for one-click saving
- Web app with dashboard
- AI extraction (summary + key points via LLM API)
- Basic search and tagging
- Auth (email/password)
- Stripe checkout for Pro

## Tech Stack (Recommended)
- **Frontend:** Next.js + Tailwind CSS
- **Backend:** Next.js API routes (serverless)
- **Database:** Supabase (Postgres) or Neon (free tier)
- **Auth:** Better Auth or Clerk
- **AI:** OpenAI API (GPT-4o-mini for extraction — cheap)
- **Payments:** Stripe
- **Hosting:** Vercel (free tier to start)
- **Extension:** Chrome Extension Manifest V3

## Why This Works for Us
- Single frontend + API backend = engineer can build solo
- AI extraction is the core differentiator — plays to our strengths
- Chrome extension + web app is a well-understood architecture
- Clear monetization from day one
- Low operational complexity (serverless, managed DB)
- €16K target is achievable with focused execution

## Risks
- **Market risk:** Bookmark/knowledge tools are crowded. Mitigation: AI extraction is genuinely new value.
- **AI cost risk:** Per-save API calls add up. Mitigation: Use cheap models (GPT-4o-mini ~$0.15/1M input tokens), batch processing.
- **Retention risk:** Users save but don't return. Mitigation: Weekly digests, "recall" feature surfaces saved knowledge.
