# Phase 0 Research: Tesla Vehicle Dashboard

## Decision Summary
- Decision: Use Next.js with static-site generation (SSG) for the public UI and client-side fetches for authenticated vehicle data where necessary. No database; rely on client-side caching and ephemeral serverless proxy for token exchange if required.
- Rationale: User specified Next.js static site config and no databases. SSG provides fast static assets for public pages while client-side fetches enable per-owner authenticated access to Tesla data. Avoiding a DB reduces operational complexity for an MVP.
- Alternatives considered:
  - Full server-side backend with persistent storage — rejected for MVP due to increased ops and compliance cost.
  - Pure client-only app with no proxy — rejected because OAuth redirect flows may require a backend to keep client secrets secure in some flows.

## Integration Unknowns & Research Tasks
- OAuth flow with Tesla: Research Tesla OAuth availability and required redirect URIs. (Decision: default to Tesla OAuth; implement a minimal serverless redirect handler.)
- Token handling: Research best practice for short-lived tokens, refresh tokens, and safe storage in a static-site + serverless context.
- Rate limits: Document Tesla API rate limits and recommended retry/backoff patterns.
- Map provider options: Evaluate client-side map providers that allow lightweight embedding (e.g., MapLibre, Leaflet + OSM tiles) with permissive usage for MVP.
- Privacy/compliance: Document minimal steps for GDPR/CCPA readiness (consent capture, data export, deletion flows).

## Research Findings (brief)
- Tesla API: Official API is throttled and may require owner token-based access; an OAuth-like flow is commonly used by third-party apps. Implement serverless token exchange for best security practices.
- Map tiles: Use Leaflet + OpenStreetMap tiles or MapLibre with permissive tile usage for MVP; avoid paid map providers until necessary.
- Rate limits: Tesla rate limits vary by endpoint; implement global client-side request queuing and exponential backoff for 429 responses.

## Output
- All unknowns resolved into defaults in the spec: OAuth redirect hosted by app (serverless handler), 90-day retention, CSV/JSON exports, single-owner model, raw lat/lon + basic client-side map.
