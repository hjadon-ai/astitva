# F056: Invite-only Family Office Lobby

- **Status:** Review
- **Branch:** `feature/F056-family-lobby`
- **Pull request:** Not created
- **Priority:** High
- **Approval:** December 23, 2026, 4:27 p.m. PT; entry only, hardware separate.
- **Dependencies:** Existing Astitva session and normalized family membership; deployed API configuration will need the approved household ID.

## Goal

Open the Production Family Office lobby from the signed-in Astitva home, without a second sign-in or any exposure of the Raspberry Pi.

## User flow

1. Sign in at `https://astitva-live.web.app`.
2. A member of the enabled household sees the Lobby artwork card directly below the welcome message.
3. Tap the card to open `/entrance` on the same site. Opening the URL directly checks the same session and household access.
4. Cloud lobby stays available when the Pi is offline. The first release has no remote hardware actions; if added later, their status must never imply an offline Pi is reachable.

## In scope

- A home-page Lobby card using approved, nonpersonal entrance artwork and a text alternative.
- A same-origin `/entrance` page driven by existing Astitva session/authentication. Use Firebase Hosting's existing SPA route behavior and keep the public home and the other workspace sections unchanged.
- Server-side authorization for the explicitly configured household and eligible existing memberships, including verification and removal. No session token in a URL or sent to an unrelated origin.
- A source-only production baseline derived from reviewed Family Office Stage features. Preserve the existing main history and earlier invite work without merging unrelated systems into the new lobby.

## Out of scope

- Pi/router public access, Tailscale changes, a remote hardware bridge, TV or lamp commands, live Stage databases/PINs/credentials, auto-invites, cross-household sharing, or user account migration.
- Paid infrastructure or an unreviewed Production deployment.

## Wireframe or UI changes

Welcome message → **illustrated Family Office Lobby card** → authenticated Entrance with a clear return to Astitva Home. Nonmembers see no card. A direct visit with no valid invitation or membership lands at sign-in or a simple access-unavailable state, not private lobby content.

## API changes

Proposed `GET /api/family/lobby/access`, no parameters, existing verified Astitva session required. Resolve the member for the configured household on the server. Return minimal permission/availability information, never the household identifier, member roster, or device information. Use no-store for personalized responses.

## MongoDB changes

None proposed for the entry route. Reuse existing accepted family membership. Any later hardware or data integration is a separate scope.

## Architecture decisions

- Firebase Hosting stays the public entry point; the Pi is not the public backend.
- Family Office's reviewed release source targets `main` via a non-destructive review branch. Do not force-update main or use a local-only Stage patch as an unreviewed public deployment.
- Use an explicit server-side household enrollment setting; missing configuration denies production lobby access.
- The existing separate master branch has unique invite work. Preserve it until the owner decides how to retain or migrate it.

## Acceptance criteria

- The intended owner and an accepted family member can reach the entrance with an existing verified session.
- Unauthenticated, unverified, nonmember, removed member, and different-household accounts cannot read private lobby content from a direct URL or API call.
- No live hardware controls or private Stage records are available from Production.
- Portfolio, existing Astitva sections, and Pi Stage/Dev remain unchanged.

## Local verification

Passed: web unit tests and build; server access and HTTP integration tests with synthetic sessions and households. Checked no configured household, valid verified member, removed member, inactive household, unverified/expired sessions, feature denied, and non-cacheable response. The cloud entry uses no Pi calls. Actual signed-in browser review and production household configuration are still pending.

## Open questions

- Confirm the initial test household and approve this entry-only scope.
- Which existing Stage activities should be included in the reviewed first production baseline?
