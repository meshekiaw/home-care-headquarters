# Form defaults and private-file access review

## Rule
Only authorized staff may see agency form defaults. Private files require a signed-in account with a role, and people other than admins must be restricted to the appropriate uploader or caregiver. Shared orientation audio is the exception: all role-bearing signed-in users may listen, but only admins change it. Caregiver documents must continue to record every admin open.

## What the findings referred to
- `agency_form_defaults` holds the agency/provider name and ID, mailing address, referral source, standard 618 service-end/physician entries and Section XI wording, plus the in-service program start date. Its former authenticated read policy accepted every signed-in account.
- The flagged storage folder was `orientation-audio`, and the rule was `Auth users can read orientation-audio`. It allowed signed-in accounts to read all audio without checking their role. Shared listening remains intentional; roleless accounts are now denied.

## All checked entry points
These entries were read in source or live function definitions, not merely inferred from names.

| Place | Result |
| --- | --- |
| Settings — Assessment Form Defaults; `useAgencyFormDefaults` | Existing reads/writes now obey admin-only writes and admin/assigned-618-nurse reads. No form wording changed. |
| Assigned 618 form page — default loading and print/download | Read-only defaults allowed for a nurse with an assigned 618 assessment; no access for caregiver or roleless accounts. Individual form overrides remain unchanged. |
| Settings — In-service program start date | Admin read/write unchanged. No dates changed. |
| Caregiver roster and In-Service tab — shared compliance hook | Non-admin users read only the start date through a role-checked function, never the agency-defaults row. Calculations and hours unchanged. |
| Caregiver Onboarding upload/download; shared onboarding request hook | All bytes still pass through the authenticated caregiver document gateway. Own-record AND own-upload checks remain required. Office uploads and other caregivers' files are denied. |
| Admin Onboarding — file list, caregiver-step View, office-step upload/View/replacement | Gateway permits admin access across folders; views use the same logged, user-bound access-ticket flow. Replacement notes/history remain required. |
| Shared caregiver document viewer | Requests a 60-second user-bound ticket, reauthorizes its consumption, and uses browser blob bytes. No Storage URL is returned. |
| Caregiver documents gateway — list, request_access, open, upload, archive | Server checks roles, caregiver ownership and uploader identity; admin opens are logged before any bytes are returned. Admin role takes precedence over an additional nurse role for file management. |
| Client Forms tab — upload and open | Stores paths only, no new one-year links; open requests authorization and a 60-second link instead of navigating to raw paths. |
| Client Documents tab — open | Uses a currently authorized Storage request. New policies enforce admin or actual uploader ownership. |
| Nursing Forms tab — upload, PDF/image preview, downloads and Open in New Tab | Replaced raw unauthenticated fetches with authenticated private downloads. Viewer never falls back to a saved URL after access fails. |
| Nurse Credentials — add, View and remove | Stores paths for new uploads. Existing stored URLs are parsed as paths, never rewritten. View downloads authenticated bytes; admins and the nurse uploader are allowed. |
| Caregiver Training and portal — certificate upload/download/local certificate generation | Existing course behavior untouched. Certificate reads enforce admin or linked caregiver folder membership. Existing upload permissions remain admin-only, as before. |
| LMS Training — office certificate open | Existing authorized certificate open remains available to admins. |
| Orientation runner/section and management | Current narration uses browser speech; no direct bucket download path bypasses access. Audio bucket remains private; shared listening requires a role, changes require admin. |
| Background/notification functions | Searched all current Edge Function sources; only the caregiver document gateway accesses these file stores. No background sender or job bypass was found. |
| Storage policies — every existing bucket | All five remain private. Four command-specific policies enforce ownership and role checks; a restrictive role guard denies roleless accounts, and the restrictive caregiver gateway lock stays in place. |
| `nurse_needs_618_defaults`, `current_nurse_id`, `get_in_service_program_start` | Assigned 618 access uses the app's existing nurse identity resolver. The start-date function returns one date only and denies unsigned/roleless accounts. |
| `register_caregiver_document`, `archive_caregiver_document`, `replace_caregiver_document` | Service-only entry points; gateway supplies the authenticated actor. Uploader/record checks preserved, admin file-management priority made consistent. |
| `enforce_portal_document_limits`, `guard_onboarding_credential_link`, `review_caregiver_onboarding`, `save_office_onboarding`, `save_onboarding_certificate`, `change_caregiver_onboarding_step` | Read live definitions. Document limits, links and onboarding review/date/approval rules preserved. They do not return storage bytes or transferable links. No onboarding lifecycle changes. |

## Verification
- 498 isolated tests passed across 40 test files.
- Executed the actual caregiver document HTTP handler against synthetic Test Caregiver fixtures: admin ticket/open returned file bytes and wrote the required view log; admin upload succeeded into the test caregiver folder.
- The same handler rejected another caregiver's file and an office-uploaded file with 403, without any Storage download.
- Isolated database tests exercised actual installed policy SQL for roleless, caregiver, nurse and admin permissions, including assigned-618-only defaults, roleless folder denial, uploader ownership, certificate membership and admin-only audio changes.
- No account was signed in. No real user or caregiver record was opened or changed. No live file upload, file open or access-log insert was performed. All test identities and bytes were isolated fixtures, not real accounts.
- Read-only before/after fingerprints match for the agency defaults row, all 68 Storage object records and all 5 caregiver document records. No data migration, account/password change, completion change, or hour change was performed.
- Preview build reports OK; caregiver document function deployed successfully.
- Final quick security recheck: **zero critical findings, zero warnings, one informational finding**. The remaining notice is the existing shared orientation-module content read rule; it was neither changed nor ignored.
- This was a targeted database/file-access recheck, not a new deep code scan. The check's optional external configuration scanner was skipped because no connector is configured. A live signed-in admin open was not performed because admin/real-user sign-ins are prohibited; confirmation is from actual-handler isolated tests plus live policy/function inspection.
