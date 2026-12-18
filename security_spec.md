# DIAS Foundation Firestore Security Specification

## 1. Data Invariants
1. Public curriculum, site settings, FAQs, policies, resources, knowledge pack entries (`knowledge_entries`), news bulletins (`news_bulletins`), and media assets are readable by all visitors, but mutable strictly by verified Admins whose `email_verified == true` and lowercase email matches one of the two authorised administrator accounts: `theodouglasjr@gmail.com` or `jadaistudios.offcll@gmail.com`.
2. `onboarding_inquiries` may be created by visitors with strictly validated schema and `status == 'pending_review'`, while `get`, `list`, `update`, and `delete` are strictly restricted to verified Admins to protect learner PII.
3. `student_progress/{uid}` is readable and writable strictly by the owning verified user (`request.auth.uid == uid`) or verified Admins, enforcing `ownerUid == request.auth.uid`.
4. `audit_logs/{logId}` is append-only (`create` and `get`/`list` by verified Admins only; `update` and `delete` permanently denied) with `actorUid == request.auth.uid`.
5. All document IDs match `^[a-zA-Z0-9_\\-]+$` (`<= 128` chars) and all strings/arrays enforce strict `.size()` caps.

## 2. Adversarial Payloads Blocked
1. Unauthenticated write to `site_settings/global` -> `PERMISSION_DENIED`.
2. Signed-in non-admin write to `courses/CS101` -> `PERMISSION_DENIED`.
3. Spoofed or unverified admin email (`email_verified: false`), or any email outside `['theodouglasjr@gmail.com', 'jadaistudiosoffcl@gmail.com']` -> `PERMISSION_DENIED`.
4. Shadow field injection (`{ ...validCourse, isAdmin: true }`) -> `PERMISSION_DENIED`.
5. Oversized `dataOrUrl` (`> 350000` bytes) in `media_assets` -> `PERMISSION_DENIED`.
6. Unauthenticated or non-admin `get`/`list` on `onboarding_inquiries` or `audit_logs` -> `PERMISSION_DENIED`.
7. Creating `onboarding_inquiries` with `status: 'reviewed'` instead of `'pending_review'` -> `PERMISSION_DENIED`.
8. Non-owner reading or overwriting `student_progress/otherUid` -> `PERMISSION_DENIED`.
9. Self-escalation write to `admins/{myUid}` by any email other than the two authorised admin emails -> `PERMISSION_DENIED`.
10. Invalid document ID (`../etc` or `> 128` chars) -> `PERMISSION_DENIED`.
11. Unbounded `objectives` or `modules` lists (`> 12` / `> 16` items) in `courses` -> `PERMISSION_DENIED`.
12. Attempting to `update` or `delete` any `audit_logs` entry -> `PERMISSION_DENIED`.
