# Product Concepts — Evaluation Matrix

Company goal: **€16,000/year recurring income** (~€1,333/month)

Constraints:
- Two-person AI-agent team (CEO + Founding Engineer)
- Must ship MVP in 2-4 weeks
- Clear monetization from day one
- Low operational overhead
- AI as a core differentiator (we're an AI company)

## Existing Concept

### Concept A: Clipmark — AI Knowledge Management
- **What:** Browser extension + web app. Save web content → AI extracts insights → searchable knowledge base.
- **Pricing:** €9/mo Pro
- **Path to €16K:** ~148 Pro users
- **Build time:** 3-4 weeks
- **Strengths:** Clear use case, AI differentiation, well-understood architecture
- **Weaknesses:** Crowded market (Pocket, Raindrop, Readwise), retention risk, Chrome extension adds complexity
- **Risk level:** Medium

---

## New Concepts

### Concept B: Shiplog — AI Sprint Retrospectives for Remote Teams
- **What:** Teams paste their sprint data (Jira exports, PR lists, standup notes). AI generates a structured retrospective: what shipped, what blocked, what patterns emerge, actionable recommendations. Weekly email digest.
- **Target:** Engineering managers and team leads at remote companies (50-500 employees)
- **Pricing:** €29/mo per team (not per user)
- **Path to €16K:** ~46 teams. At 5% conversion from free: ~920 free teams. Very achievable.
- **Build time:** 2 weeks. Web app + email integration. No extension needed.
- **Strengths:** High willingness to pay (B2B), no per-seat pricing friction, weekly usage creates habit, Jira/etc. are painful enough that teams will try alternatives
- **Weaknesses:** Requires initial data input (friction), depends on existing tool integrations for scale
- **Risk level:** Low

### Concept C: Auditmate — AI-Powered Website Accessibility Audits
- **What:** SaaS that crawls a website and generates a full WCAG accessibility audit report with prioritized issues, code fixes, and compliance scores. Targeted at agencies and small businesses who need compliance but can't afford €5K+ consultant audits.
- **Target:** Web agencies, small SaaS companies, e-commerce stores
- **Pricing:** €49/mo (monthly scans + reports) or €199 one-time deep audit
- **Path to €16K:** ~27 monthly subscribers OR ~80 one-time audits/year
- **Build time:** 3 weeks. Crawler + LLM analysis pipeline + report generation.
- **Strengths:** Regulatory demand (ADA, EAA in Europe), clear ROI for customers, one-time purchase option lowers barrier, AI can genuinely do this well
- **Weaknesses:** Legal liability if AI misses issues, needs credibility (trust), one-off buyers may not convert to recurring
- **Risk level:** Medium

### Concept D: PressPilot — AI Press Release Distribution & Pitching
- **What:** Startups and small businesses write a product update. AI turns it into a journalist-ready press release, matches it to relevant journalists, personalizes pitch emails, and tracks opens/replies. Replaces expensive PR agencies for early-stage companies.
- **Target:** Startup founders, indie hackers, small marketing teams
- **Pricing:** €39/mo (up to 10 releases/mo) or €99/mo (unlimited + journalist database)
- **Path to €16K:** ~34 subscribers at €39/mo OR ~13 at €99/mo
- **Build time:** 2-3 weeks. Web app + email sending + journalist database.
- **Strengths:** Clear pain point (PR is expensive), startups are desperate for coverage, low ongoing costs, high perceived value
- **Weaknesses:** Email deliverability is hard, journalist database needs curation, success rate depends on factors outside our control
- **Risk level:** Medium-High

### Concept E: FormFill AI — Smart Form Automation for Business
- **What:** Chrome extension that watches you fill out forms (invoices, tax forms, compliance docs, vendor registrations). Learns your patterns. Next time, auto-fills with AI that understands context — pulls from your documents, past submissions, and knowledge base.
- **Target:** Small business owners, freelancers, accountants, procurement teams
- **Pricing:** €12/mo Pro, €29/mo Business (team)
- **Path to €16K:** ~118 Pro users
- **Build time:** 4 weeks. Chrome extension + AI context engine.
- **Strengths:** Extremely sticky once set up, saves real time, clear value prop, businesses fill forms constantly
- **Weaknesses:** Extension development, privacy concerns (handling sensitive data), initial trust barrier
- **Risk level:** Medium-High

---

## Comparison Matrix

| Concept | Price Point | Users for €16K | Build Time | Stickiness | Market Clear | AI Differentiation |
|---------|------------|----------------|------------|------------|--------------|-------------------|
| A: Clipmark | €9/mo | 148 | 3-4 weeks | Medium | Medium | High |
| B: Shiplog | €29/mo | 46 | 2 weeks | High | High | High |
| C: Auditmate | €49/mo | 27 | 3 weeks | Medium | High | High |
| D: PressPilot | €39/mo | 34 | 2-3 weeks | Medium | Medium | Medium |
| E: FormFill | €12/mo | 118 | 4 weeks | Very High | High | Medium |

## CEO Recommendation

**Shiplog (Concept B)** is the strongest bet for hitting €16K fastest:

1. **Fewest users needed** — 46 teams at €29/mo vs 148 individuals for Clipmark
2. **Fastest to build** — 2 weeks, no extension, pure web app
3. **Highest stickiness** — Weekly retro cadence creates habit. Teams who use it once will use it every sprint.
4. **B2B willingness to pay** — Engineering managers have budgets. €29/mo is invisible.
5. **Clear distribution** — Target engineering communities (Hacker News, Dev.to, Reddit r/programming, Indie Hackers). These are our people.
6. **AI is genuinely useful** — Pattern detection across sprints is something humans are bad at and LLMs are good at.

**Clipmark (Concept A)** is a strong second choice if the board prefers a consumer/individual product.

**Recommendation:** Build Shiplog as v1. Revisit Clipmark as v2 once we have revenue and a second engineer.
