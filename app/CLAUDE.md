# Fatima Riyad — Executive Media Portfolio

## Project intent
A private, Arabic-first executive portfolio for Fatima Riyad, intended for review when applying for a Head of Media / Media Office Director role. The site should feel like a polished editorial documentary, not a generic résumé template.

## Non-negotiable visual identity
- Strict palette: Iraqi red, white, and restrained near-black for contrast. Core tokens: `#B51F32`, `#8E182B`, `#5C101D`, `#171416`, `#FFFFFF`.
- Never introduce gold, yellow, beige, or unrelated accent colors.
- Arabic RTL throughout; preserve the supplied Thmanyah Sans, Thmanyah Serif Display, and Thmanyah Serif Text families from `https://github.com/EngDawood/thmanyah-font-web`.
- Keep the minister's supplied reference images recognizable. Clearly label generated/editorial concepts; never present generated scenes as documentary evidence.
- Use generous but controlled whitespace. Desktop layout is a first-class target (1440px, 1366px, 1280px); mobile must remain overflow-free.

## Engineering expectations
- React 19 + TanStack Start + TypeScript + Vite.
- Keep the existing scroll-scrub hero and its reduced-motion fallback.
- Preserve and improve keyboard-accessible gallery, filters, navigation, and expandable experience rows.
- Add meaningful focus states, accessible names, responsive navigation, and reduced-motion support.
- Do not invent contact details, dates, employers, titles, or achievements. Keep factual claims grounded in supplied CV/context.
- Keep dependencies minimal. Do not add packages for effects that CSS/React can implement.

## Required validation before committing
1. `bun run check:ui`
2. `bun run typecheck`
3. `bun run build`
4. Browser-check desktop at 1440x960 and 1366x768, plus mobile at 390x844.
5. Confirm the Thmanyah fonts load, no horizontal overflow, no console errors, no remaining gold/yellow palette tokens, and all interactive controls work with mouse and keyboard.
6. Verify reduced-motion behavior and the actual deployed URL after publishing.

## Collaboration protocol
When reviewing changes, first inspect the current files and report concrete issues with file paths and line references. Do not replace the visual direction or rewrite the content without a reason. Make focused edits, run all validation, summarize changed files and unresolved risks, and never claim a deployment is public until verified from an unauthenticated browser.
