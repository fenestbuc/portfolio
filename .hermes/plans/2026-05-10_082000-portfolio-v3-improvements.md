# Portfolio Improvement Plan: "V3 - The AI-Native Headless Upgrade"

## Goal
Transform the portfolio from a statically-driven site with an Easter egg terminal into a fully AI-native, headless experience. This iteration will make the "Hermes" terminal an actual AI agent, move content management to Notion, and add product telemetry.

## Current Context
The site has robust SEO, dynamic project pages, a foundational terminal UI, and GitHub API integration. Content is currently hardcoded in `src/data.ts`. The terminal UI only responds to static regex/string matching.

## Proposed Approach
We will upgrade the site across four distinct phases:

### Phase 1: "Talk to Hermes" (AI Terminal Integration)
Transform the static `<TerminalUI />` into an actual LLM-backed interface so visitors can "chat" with Hermes about your experience.
- **Action:** Integrate the Vercel AI SDK (`ai` and `@ai-sdk/google` or OpenAI).
- **Implementation:** Create a new `/api/chat` route handler. Feed `data.ts` into the system prompt so the LLM acts as your personal executive assistant, answering questions accurately based on your resume.
- **Files:** `src/app/api/chat/route.ts`, update `src/components/Terminal.tsx`.

### Phase 2: Headless CMS via Notion API
You use Notion for workspace management. Your website should pull data directly from it so you don't need to push code to update a project or essay.
- **Action:** Replace `src/data.ts` arrays (like projects and essays) with ISR (Incremental Static Regeneration) fetches from a Notion Database.
- **Implementation:** Use `@notionhq/client`. Map a Notion database containing your Essays and Projects to the Next.js frontend, caching it at the edge with a 1-hour revalidation.
- **Files:** `src/lib/notion.ts` (New), updates to `src/app/page.tsx` and `src/app/projects/[slug]/page.tsx`.

### Phase 3: Interactive WebGL "Credit Network"
The current Three.js scene is passive. We will make it represent the "embedded credit marketplace" narrative.
- **Action:** Upgrade the `@react-three/fiber` scene to an interactive particle/node network.
- **Implementation:** Nodes connect with lines when the mouse hovers near them (similar to a neural network or blockchain graph), reacting to scroll velocity (`lenis` integration).
- **Files:** `src/components/Scene.tsx`.

### Phase 4: PostHog Telemetry (Analytics)
To treat your portfolio like a product, you need to know how it converts.
- **Action:** Integrate PostHog for privacy-friendly product analytics.
- **Implementation:** Track custom events like `terminal_opened`, `terminal_command_entered`, and `manifesto_read`. Use this to iterate on the copy.
- **Files:** `src/providers/PostHogProvider.tsx` (New), `src/app/layout.tsx`.

## Files Likely to Change
- `src/components/Terminal.tsx` (Upgraded to use `useChat` from `ai/react`)
- `src/app/api/chat/route.ts` (New)
- `src/lib/notion.ts` (New)
- `src/components/Scene.tsx` (WebGL logic updates)
- `package.json` (Adding `ai`, `@ai-sdk/google`, `@notionhq/client`, `posthog-js`)

## Risks, Tradeoffs, and Open Questions
- **Risk (Phase 1):** LLM hallucination. Visitors might trick the agent into saying something out of character. *Mitigation:* Strict system prompt guidelines and temperature set to `0.1`.
- **Tradeoff (Phase 2):** Notion API can be slow. *Mitigation:* We will rely heavily on Next.js `next: { revalidate: 3600 }` cache so users never hit the Notion API directly.
- **Open Question:** Do we have the `NOTION_API_KEY` and the specific Database IDs ready to integrate? 

---
*To execute this plan, simply reply with "execute". I will process all phases sequentially. If you only want specific phases (e.g., "execute Phase 1"), please specify.*