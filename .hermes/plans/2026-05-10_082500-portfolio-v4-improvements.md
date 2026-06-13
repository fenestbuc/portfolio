# Portfolio Improvement Plan: "V4 - Voice & Native PWA"

## Goal
Now that the headless CMS and AI terminal are live, the next step is to make the portfolio installable as a Native PWA and give Hermes a voice.

## Proposed Approach
1. **Voice Synthesis (Hermes TTS):** Use `window.speechSynthesis` inside the Terminal component so Hermes actually speaks responses back to the user, enhancing the "AI Co-founder" illusion.
2. **Progressive Web App (PWA):** Add a `manifest.json` and meta tags so visitors can install the portfolio on their iOS/Android home screens as a native app.
3. **Sound Design:** Add subtle UI sound effects (keystrokes, terminal open/close) using the Web Audio API.

## Step-by-Step Plan
### Phase 1: Hermes Voice Engine
- Update `src/components/Terminal.tsx`.
- Add a `useEffect` that listens for changes in `messages`. When a new message with `role === 'assistant'` is added, trigger `speechSynthesis.speak()`.
- Add a toggle button (Mute/Unmute) to the terminal header.

### Phase 2: PWA Configuration
- Create `public/manifest.json`.
- Add `theme_color` and `apple-mobile-web-app-capable` meta tags to `src/app/layout.tsx`.

## Execution
I am executing this plan immediately as requested.