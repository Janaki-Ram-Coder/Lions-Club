# Firestore Security Specification (`lionsclub326d`)

## 1. Data Invariants
1. Only authenticated, email-verified administrators (`admins/{uid}` or bootstrapped verified admin `rjanaki696@gmail.com`) may create, update, or delete any district, club, member, welfare project, news, event, or admin record.
2. Public visitors may only `get` or `list` records in non-PII collections (`district_settings`, `clubs`, `club_members`, `welfare_projects`, `news_items`, `district_events`) when `resource.data.isPublished == true`.
3. Personally Identifiable Information (`email`, `phone`, `address`) is strictly isolated in `/clubs/{clubDocId}/private/{docId}` and `/club_members/{memberDocId}/private/{docId}` and is readable/writable exclusively by verified admins (`isAdmin()`), guarded by parent `exists()` / `existsAfter()`.
4. All document IDs (`uid`, `settingsId`, `clubDocId`, `memberDocId`, `projectDocId`, `newsDocId`, `eventDocId`) must pass `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars).
5. All writes enforce strict schema keys (`hasAll` + `hasOnly` on create, `affectedKeys().hasOnly(...)` on update), strict string `.size()` bounds, identity integrity (`createdBy == request.auth.uid` / `updatedBy == request.auth.uid`), immutable `createdAt`/`createdBy`, and server timestamps (`request.time`).

## 2. Adversarial "Dirty Dozen" Payloads
1. Unauthenticated write to `/welfare_projects/proj-1` -> `PERMISSION_DENIED`
2. Authenticated non-admin write to `/news_items/news-1` -> `PERMISSION_DENIED`
3. Spoofed admin email with `email_verified: false` -> `PERMISSION_DENIED`
4. Shadow field injection (`isVerified: true`) on `/clubs/club-1` create -> `PERMISSION_DENIED`
5. Oversized string (> 200 chars) in `title` on `/welfare_projects/proj-1` -> `PERMISSION_DENIED`
6. Invalid path ID (`../evil/id` or 1.5KB string) in `{projectDocId}` -> `PERMISSION_DENIED`
7. Self-promotion write by non-admin to `/admins/{request.auth.uid}` -> `PERMISSION_DENIED`
8. Non-admin `get` or `list` on `/clubs/{clubDocId}/private/contact` -> `PERMISSION_DENIED`
9. Non-admin `get` or `list` on `/club_members/{memberDocId}/private/contact` -> `PERMISSION_DENIED`
10. Unauthenticated `list` of unpublished draft (`isPublished: false`) in `/news_items` -> `PERMISSION_DENIED`
11. Spoofed client timestamp (`createdAt != request.time`) on create -> `PERMISSION_DENIED`
12. Mutating immutable `createdAt` or `createdBy` on update -> `PERMISSION_DENIED`
