<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Site conventions

- No em dashes in copy or metadata. `test/em-dash.test.ts` fails on any em dash outside a comment in `app/`, `components/`, `content/tiers/`, `lib/`.
- Text is solid `#fff` on dark surfaces and `var(--text)` on light ones. Filled teal buttons use `var(--teal-fill)` (white on `#2AA5A0` fails AA). Teal text on light surfaces is `#19696a`.
- Bottom-of-page CTAs use `.page-end-cta` / `.page-end-cta-inner` in `app/globals.css`, placed directly above the footer.
- Booking link, email and phone live in `lib/contact-channels.ts`. Prices live in `lib/pricing.ts`. Schema, `llms.txt` and the agent API read from those modules, so do not hardcode them.

## Maintaining this file

Keep this file for knowledge useful to almost every future agent session in this project.
Do not repeat what the codebase already shows; point to the authoritative file or command instead.
Prefer rewriting or pruning existing entries over appending new ones.
When updating this file, preserve this bar for all agents and keep entries concise.
