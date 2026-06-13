# Portfolio Improvement Plan: "The e/acc Founder Interface"

## Goal
Elevate the current static portfolio into a dynamic, highly interactive, and live-updating digital identity that reflects Vaibhav's focus on extreme lean execution, AI agents (Hermes), and fintech infrastructure (NavDhan).

## Current Context
The portfolio is currently a Next.js 16 (App Router) application deployed on Vercel. It features statically injected, highly accurate data from the latest resume and X (Twitter) profile. While factually dense, there is room to improve the interactive experience, data freshness, and narrative depth.

## Proposed Approach
We will upgrade the portfolio across three phases:
1. **Interactive/UX Upgrades:** Adding a CLI-native Easter egg to reflect your work on Hermes.
2. **Live Data Integration:** Moving from static JSON to live feeds for continuous relevance.
3. **Deep-Dive Case Studies:** Expanding on NavDhan and Hermes to show *how* you build, not just what you build.
4. **Technical Polish:** SEO, Open Graph, and Web Vitals.

## Step-by-Step Plan

### Phase 1: The "Hermes" CLI Interface (UX)
Since you build CLI-native AI systems, your portfolio should reflect that aesthetic.
- **Action:** Build a hidden (or toggleable) terminal interface component (`<TerminalUI />`).
- **Feature:** Visitors can type commands like `cat resume.md`, `whoami`, or `execute navdhan_thesis.sh` to read your content in a terminal view.
- **Tech:** Simple React state management + Framer Motion for the drop-down/slide-in animation.

### Phase 2: Live Data Integrations
Static arrays are good, but live data proves you are actively building.
- **Action 1:** Integrate the **Substack API / RSS feed** to automatically fetch and display your latest essays.
- **Action 2:** Integrate the **GitHub GraphQL API** to show real-time commit activity, top languages, or recent open-source pushes (e.g., `SDE-Platform`, `hermes-chunked-code-generation`).
- **Action 3:** Convert the static tweets array to a live edge-cached fetch using the X API or a lightweight scraper endpoint.

### Phase 3: NavDhan & Hermes Deep Dives
Your manifesto is strong, but investors and engineers want to see the architecture.
- **Action:** Create dedicated dynamic routes (e.g., `/projects/navdhan` and `/projects/hermes`).
- **NavDhan Page:** Add an SVG/Framer-animated architecture diagram showing how the embedded credit protocol collapses the 90-day payment cycle.
- **Hermes Page:** Add a simulated typing animation showing Hermes executing a multi-step task autonomously.

### Phase 4: SEO & Performance Polish
- **Action 1:** Generate dynamic Open Graph (OG) images (`@vercel/og`) so when you share the link on X/LinkedIn, it generates a custom preview card with your latest stat or essay.
- **Action 2:** Add JSON-LD Schema markup (`Person` and `Organization` for Kubar Labs) to dominate search results for your name.
- **Action 3:** Run a Lighthouse audit and optimize any remaining LCP/CLS issues using `next/image` and font optimization.

## Files Likely to Change
- `src/components/Terminal.tsx` (New)
- `src/app/api/github/route.ts` (New)
- `src/app/api/substack/route.ts` (New)
- `src/app/projects/[slug]/page.tsx` (New)
- `src/app/layout.tsx` (Metadata and SEO additions)
- `src/data.ts` (Refactoring to support fetching functions)

## Risks, Tradeoffs, and Open Questions
- **Tradeoff:** Adding live APIs means managing API keys and rate limits. *Mitigation:* We will use Next.js Route Handlers with aggressive Edge caching (`revalidate: 3600`) to prevent rate-limiting and keep the site blazing fast.
- **Open Question:** Do you want the CLI interface to be the *primary* way people navigate the site, or just an Easter egg toggle (e.g., hitting `CMD+K` or `` ` `` to open)?

---
*To execute this plan, simply reply with "execute" or specify which phase you'd like to prioritize.*