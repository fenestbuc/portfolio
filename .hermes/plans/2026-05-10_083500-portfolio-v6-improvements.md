# Portfolio Improvement Plan: "V6 - Dynamic Edge SEO (Open Graph)"

## Goal
To programmatically generate dynamic Open Graph (OG) images at the edge using `@vercel/og`. This ensures that whenever you share a link to your portfolio, an essay, or a specific project on X or LinkedIn, a highly customized, branded preview card is generated instantly without needing manual image creation.

## Proposed Approach
1. **Dynamic Edge Image Generation:** Implement an API route handler (`/api/og`) that leverages `@vercel/og` to generate an SVG-based preview card converted to a PNG at the edge.
2. **Dynamic Metadata:** Update `src/app/layout.tsx` and `src/app/projects/[slug]/page.tsx` to dynamically point their `openGraph` image URLs to the new edge endpoint, passing the page title via search parameters.

## Step-by-Step Plan
### Phase 1: Package Installation & API Route
- Install `@vercel/og`.
- Create `src/app/api/og/route.tsx` with edge runtime enabled.
- Design a clean, minimal, dark-themed OG image component matching the `#030303` visual identity of the portfolio.

### Phase 2: Metadata Integration
- Update `layout.tsx` to use the dynamic endpoint for the root site.
- Update the project dynamic route (`projects/[slug]/page.tsx`) to pass the specific project name to the OG generator.

## Execution
Since the instruction was "execute the plan", I am immediately proceeding with the implementation of V6.