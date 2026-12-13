# Flash & Mission V1 — coherence and test plan

## Product decision (source of truth)

- Flash V1: text-only.
- Mission V1: text-only.
- Profile avatar: optional image, handled exclusively by Profile/Media.
- Media attachments, media references, upload controls and attachment validation are out of scope for Flash and Mission V1.
- Do not add Flash/Mission media relations, migrations, or payload fields for this decision.
- The legacy database `flashes.media_ids` column is retained for compatibility/history but is dormant; V1 application flows must not read or write it. Do not drop it in this pass.
- Media API remains available for profile-avatar and other already-supported use cases.

## Coherence audit

| Layer | Finding | Decision / action |
|---|---|---|
| Flash API contract | Previously claimed attachment validation and Media API dependency | Corrected: text-only V1; no Media API dependency |
| Mission API contract | Previously listed optional attachments and Media API dependency | Corrected: text-only V1; no Media API dependency |
| Data dictionary | Legacy `flashes.media_ids` exists | Explicitly marked inactive; retain without application use |
| Core TypeScript record contracts | No Flash/Mission media fields found in the inspected contracts | Keep unchanged |
| Flash create/publish input | No media field found in inspected input shape | Keep unchanged; verify in tests |
| Mission create/update inputs | No media field found in inspected input shapes | Keep unchanged; verify in tests |
| Profile avatar | Optional image upload belongs to profile | Preserve and test separately |

## Test plan (not yet executed)

### 1. Contract and compile checks
- TypeScript typecheck/build succeeds for packages and app.
- Flash create/update/publish DTOs and domain inputs contain no media IDs, attachment arrays, or upload references.
- Mission create/update DTOs and domain inputs contain no media IDs, attachment arrays, or upload references.
- Public Flash and Mission record serializers do not expose legacy `media_ids`.

### 2. Flash domain/API
- Create a valid text Flash; assert persisted title/body and expected owner/status.
- Publish a valid text Flash; assert transition and event behavior.
- Update text fields and validate owner/visibility constraints.
- Submit an unexpected `media_ids` or `attachments` property: reject with validation error if strict DTO validation is configured, otherwise explicitly strip it; in either case assert no media association is persisted or returned.
- Assert create/update/publish path does not call Media API or Storage.
- Confirm legacy `flashes.media_ids` remains empty/default for newly created V1 records and is not selected by public projections.

### 3. Mission domain/API
- Create and publish a valid text Mission; assert required-field validation and state transitions.
- Exercise join/leave, completion and authorization rules with existing domain tests.
- Submit unexpected `media_ids` or `attachments`: reject or strip per DTO policy; assert no association persisted or returned.
- Assert mission create/update/publish path does not call Media API or Storage.

### 4. Profile avatar regression
- Upload/replace avatar through the profile flow using allowed image MIME/size.
- Resolve signed avatar URL and verify avatar is served from the avatars bucket.
- Ensure avatar upload does not add media fields to Flash or Mission records.
- Verify failure path leaves profile avatar unchanged and reports a recoverable error.

### 5. Database and security
- Run existing migration/schema tests; no new migration is expected for this scope.
- Verify RLS/ownership checks for Flash and Mission remain unchanged.
- Verify no client write path attempts to populate legacy `flashes.media_ids`.
- Do not remove legacy column or modify storage policies as part of this V1 scope.

## Execution order and acceptance gates

1. Contract/type tests (fast feedback).
2. Flash domain and repository tests.
3. Mission domain, repository and transition tests.
4. Database/RLS tests against a disposable/local Supabase instance.
5. Profile avatar regression tests.
6. App build, lint and full test suite.
7. Manual smoke test with authenticated user: create/publish text Flash, create/publish Mission, and change profile avatar.

**Acceptance:** no media attachment UI/API behavior in Flash or Mission V1; text-only workflows pass; profile avatar remains independently functional; no schema migration is introduced.

**Status:** plan prepared; tests not run in this documentation pass.
