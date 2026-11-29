# Private PDF viewer repair

## Rule
An authorized PDF must display its pages or provide a clear failure message and private fallback. Opening a caregiver file must continue to use current server authorization, single-use access tickets, and the existing view log. No private file becomes public.

## Confirmed cause
The captured runtime error is `Unexpected token 'export'` in `pdf.worker.min.js`, followed by `Setting up fake worker`. The preview dependency server transformed the classic PDF.js 3.11.174 worker into an ES module, but PDF.js loaded it as a classic worker/script. The viewer suppressed its own error display, leaving the blank canvas and unresolved page count. This is not evidence of a storage permission failure, wrong PDF MIME type, or ticket expiration: the caregiver viewer had already obtained the bytes and created a PDF-typed private blob.

All PDF.js consumers now import one configuration using an untransformed, version-matched worker served from a static app asset. The asset is executable worker code, not a caregiver document. A regression test compares it with the installed package and verifies classic-script parsing.

## Entry-point audit (code read)
| Entry point | Result |
| --- | --- |
| Admin Onboarding / `CaregiverDocumentViewer` | Shared canvas viewer fixed; fallback obtains and consumes a fresh ticket so the unchanged gateway reauthorizes and logs this additional open. |
| `NursingFormsTab` uploaded client PDF preview | Shared canvas viewer fixed; input remains authenticated Storage bytes in a temporary blob. |
| `UploadedPdfFiller` / `PdfTypewriterFiller` | Same worker defect fixed; visible failure and private input-byte/new-tab fallback added. |
| `Form618Filler` uploaded 618 editor | Same worker defect fixed; previously console-only rendering failures now appear with a private-input fallback. |
| `CaregiverApplication` / `ApplicationFormFiller` | Same worker defect fixed; rendering/fetch failures are visible; cleanup cancels stale render tasks. No application records changed. |
| `NurseCredentialsTab` | Uses authenticated Storage download and native browser viewing, not PDF.js; unaffected and unchanged. |
| `CaregiverTraining`, `CaregiverPortal`, `LmsTraining` training certificates | Use existing short-lived authorized Storage URLs or generated local PDF downloads, not PDF.js; unaffected and unchanged. |
| `lmsCertificatePdf`, `orientationCertificatePdf` | PDF generation/download only; no broken viewer worker. Unchanged. |
| `Assessment618Form` / `form618Pdf` / `pdfFillShared` signed 618 print/download | Generates official PDF bytes and uses download/native printing with an existing save fallback; no PDF.js worker. Unchanged settled forms and output contents. |
| `NurseVisitForm` / `nurseVisitPdf` | Same native print/download path; no PDF.js worker. Unchanged. |
| `ClientFormsTab`, `DocumentsTab` client file new-tab opens | Existing authorized Storage URLs/native browser viewing; no PDF.js worker. Unchanged permissions and links. |
| `ClientIntakeForm` preview | HTML preview and generated PDF download, not a PDF.js canvas. Unchanged. |
| Background and server code | Source search found PDF.js rendering only in the four frontend consumers above; no server/background worker configuration changed. |

## Verification
- Actual browser rendering with an isolated, synthetic two-page `TEST-certificate.pdf` fixture for Test Caregiver at desktop 1280px, phone 390px, and the user's 692px width. Both pages, Prev/Next, page count, and fit-width verified after rendering completes.
- Forced worker loading failure with valid synthetic PDF bytes: visible failure and Open in new tab; the second open obtained a different single-use ticket before opening authorized blob bytes. Requests were intercepted with isolated fixtures, not live accounts.
- Isolated actual gateway tests confirm admin opens log access and forbidden other-caregiver/office-file opens fail; this gateway and storage policies were not modified.
- Full isolated regression suite: 504 tests passed. After additional stalled-page cleanup and a timeout test, all 13 latest focused tests passed. Compilation reports build OK.
- No account sign-in, live document access/write, account change, database change, storage permission change, or private document publication occurred.

## Remaining verification
The actual uploaded Test Caregiver PDF was not opened as an admin because admin sign-in is prohibited. The new frontend must be published before live-site verification; no claim is made that the currently published pages already contain this repair.