# Project memory

## Product intent & audience

- Live Russia Gaming — community gaming platform with live chat, radio/DJ panel, live stage, calls, announcements, loan center, staff, rules, reports, complaints, support, and admin/moderation tooling.
- Recovery effort: restored codebase from GitHub repo `xteam7213-cell/Live-Russia` at commit `916e261` and continued development.
- Audience: existing member community with accounts, roles, profiles, and message history that must be preserved.

## Brand personality & voice

- Branded "LIVE RUSSIA GAMING" throughout the UI.
- The only "Mobile" wording is a game info card on the login page (actual game content, not the platform name).

## Visual design & UX direction

- Stack: Vite + React + JSX, Tailwind CSS, Lucide React icons. Use `@/` path alias for imports.
- Theme: black-and-gold aesthetic across all ~20 pages and logo asset.
- Admin/Moderation panel is permission-gated; includes active bans and chat-timeout management with confirm-before-lift interactions.
- Global design/UX instructions live in `.bolt/prompt`; follow them without restating.

## Decisions, constraints & rationale

- Restored all files from the GitHub commit: 20 pages, logo asset, black-and-gold theme, and 17 Supabase migration files.
- Fixed pre-existing build errors: radio page sync bug and missing Moderation panel on Admin page. Build and type checks pass clean.
- Supabase auth and RBAC are core: accounts, roles (member/staff/admin), profiles, chats, and files tied to the Supabase project.
- Do not request or use a Supabase service-role key; only the public anon key is acceptable.
- DB decision resolved: site now points to the original Supabase project (`https://zeezrgphnzabsqqvhypn.supabase.co`) via a local env file. No data was touched — accounts, chat history, departments, notifications, and 42 activity records verified intact before and after.
- Connection file is gitignored / safe from publishing; published deployments read env from hosting side, not project files.

## Open questions & assumptions

- User must manually add the same env values (project address + anon key) in Publish settings so the live published site loads the original project — local env file alone is insufficient for production deployments.
- Domain `live-russia-gaming.bolt.host` belonged to the old Bolt account; reclaiming requires the old publication to be removed first, then entering `live-russia-gaming` in Publish settings.
- Next planned work: homepage and community improvements.