# Set up Clerk in Vertex

## Goal and scope

Connect the existing Next.js App Router project to the Dashboard-selected Clerk application `app_3MsDN10HZtLMA81UlpUndBur9kk`. Keep browsing public and replace the home's preview profile control with working Clerk controls. Do not scaffold a new project, provision another Clerk app, migrate users, change Clerk instance settings, or deploy.

## Guidance and inspection

- Read `clerk-setup`, `clerk-nextjs-patterns`, and `opencode` for plugin/MCP setup, plus the OpenCode MCP documentation and the installed Next.js Proxy and Authentication with Cache Components guides.
- Reviewed `package.json`, `package-lock.json` location, `next.config.ts`, `app/layout.tsx`, `app/page.tsx`, `components/home/home-header.tsx`, and `.gitignore`; searched `app/`, `components/`, and `lib/` for auth, session, and user code. No provider, auth dependency, auth routes, or user store found. This is a root npm project on Next.js 16.4.6 with Cache Components enabled, supported Node, and no shadcn `components.json`.
- Clerk skills are present as repository skills, but the OpenCode global config lists no plugins and `opencode mcp list` reports no servers. Use the approved plugin fallback, verify what it installed, and add Clerk as an OpenCode remote MCP if the installer does not support OpenCode.

## Implementation and security

- If Clerk CLI access is missing, pause and ask the user to run `npx -y clerk@latest auth login` in their host terminal before initializing. Run `npx -y clerk@latest init --app app_3MsDN10HZtLMA81UlpUndBur9kk --no-skills` at the repo root; Clerk skills are already available. If project state changes or Clerk is already in use before execution, do not initialize or switch it.
- Expected app changes: `package.json`, `package-lock.json`, `app/layout.tsx`, `proxy.ts`, `components/home/home-header.tsx`, any sign-in/sign-up catch-all pages created or required by the quickstart, `.gitignore`, and a placeholder-only `.env.example`. The Clerk CLI may create local linkage metadata and set the development keys.
- Follow the Clerk Next.js quickstart for any pieces `init` misses: keep `<ClerkProvider>` inside `<body>`, use the Next.js 16 `proxy.ts` convention, and put request-dependent auth UI and any Clerk catch-all pages behind `Suspense` where required. Keep proxy public by default; don't change the catalog, notification, or My Learning behavior.
- Keep keys and any private claim artifacts out of Git. Do not read or print existing env or claim files. Do not replace working keys, use production keys, or let the Next.js SDK provision a keyless app. Do not create a test user in the selected Clerk application without approval.

## Acceptance criteria and checks

- Vertex uses the selected development instance. The homepage remains public, shows Sign in and Sign up while signed out, and shows the Clerk profile menu while signed in.
- Run `npx -y clerk@latest doctor`, `npx tsc --noEmit`, `npm run lint`, and `npm run build`. Start `npm run dev`, record the actual URL, and verify that the signed-out homepage and auth entry points load. Report any blocked verification accurately.

## Manual test

1. Open the reported local URL in a private window. Confirm the catalog loads without signing in and that Sign in and Sign up are visible in the header.
2. Open Sign up and complete the flow with your own test account, or select Sign in with an existing development account. Confirm the profile menu replaces the signed-out controls.
3. Use the profile menu to sign out. Confirm Sign in and Sign up reappear and the catalog is still accessible.

## Publish the changes

- Reviewed Git status, the `origin` remote, and branch history. Used the One CLI GitHub skill to check `vertex-homepage`; PR #1 is already open for this branch.
- Stage only the Clerk integration files listed above, `app/page.tsx`, the Clerk prompts, and the Next.js-generated `AGENTS.md` update. Check the staged diff and ensure `.env.local`, Clerk claim files, and credentials are excluded.
- Commit and push normally to `origin/vertex-homepage` without force. Verify that PR #1 contains the new commit and return its link instead of creating a duplicate. No deployment or merge.
- Verification: run `git diff --cached --check`; confirm local HEAD matches the pushed branch. In the PR, open **Commits** and confirm the Clerk commit is listed. Browser verification remains the manual test above.
