# Portfolio Improvement Plan: "V5 - Telemetry & Distribution"

## Goal
To fully instrument the product telemetry we initialized in V3, and to add a programmatic distribution channel (RSS) for the headless Notion CMS.

## Step-by-Step Plan

### Phase 1: Event Instrumentation (PostHog)
We added the PostHog provider, but we need to track specific user interactions to understand conversion and engagement.
- **Action:** Update `src/components/Terminal.tsx` to capture events: `terminal_opened`, `ai_query_sent`, and `voice_toggled`.

### Phase 2: Headless RSS Feed
Since your essays are now managed via a headless Notion CMS, you should own your distribution layer.
- **Action:** Create `src/app/rss.xml/route.ts`.
- **Implementation:** Fetch the essays from `getEssays()` and map them into a dynamic XML RSS feed so users can subscribe to your thoughts via any RSS reader.

## Execution
Since you invoked "execute the plan", I am immediately proceeding with the implementation of V5.