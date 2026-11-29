// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import CaregiverDocumentViewer from "./CaregiverDocumentViewer";
const mocks = vi.hoisted(() => ({ request: vi.fn(), toast: vi.fn() }));
vi.mock("@/hooks/useCaregiverOnboarding", () => ({ caregiverDocumentRequest: mocks.request }));
vi.mock("@/hooks/use-toast", () => ({ useToast: () => ({ toast: mocks.toast }) }));
vi.mock("@/components/clients/PdfCanvasViewer", () => ({ PdfCanvasViewer: ({ onOpenInNewTab }: { onOpenInNewTab: () => Promise<void> }) => <button onClick={() => void onOpenInNewTab().catch(mocks.toast)}>Fallback</button> }));
const fixture = { id: "test-caregiver-document", file_name: "TEST-certificate.pdf", mime_type: "application/pdf" };
const tab = { opener: {}, location: { href: "" }, close: vi.fn() };
beforeEach(() => {
  vi.clearAllMocks(); tab.location.href = "";
  vi.spyOn(window, "open").mockReturnValue(tab as unknown as Window);
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:private-test-pdf");
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
  mocks.request.mockImplementation(async (body: { action: string }) => body.action === "request_access" ? { ticket: `test-ticket-${mocks.request.mock.calls.length}` } : new Blob(["%PDF-synthetic-test"], { type: "application/pdf" }));
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); });
describe("Test Caregiver private PDF fallback (no sign-in or live files)", () => {
  it("requests and consumes a fresh logged ticket for every additional open", async () => {
    render(<CaregiverDocumentViewer document={fixture} onClose={() => {}} />);
    await screen.findByRole("button", { name: "Fallback" });
    expect(mocks.request.mock.calls.map(([body]) => body)).toEqual([
      { action: "request_access", document_id: fixture.id }, { action: "open", ticket: "test-ticket-1" },
    ]);
    fireEvent.click(screen.getByRole("button", { name: "Fallback" }));
    await waitFor(() => expect(tab.location.href).toBe("blob:private-test-pdf"));
    expect(mocks.request.mock.calls.slice(2).map(([body]) => body)).toEqual([
      { action: "request_access", document_id: fixture.id }, { action: "open", ticket: "test-ticket-3" },
    ]);
    expect(tab.opener).toBeNull();
  });
  it("never reuses preview bytes when renewed authorization fails", async () => {
    render(<CaregiverDocumentViewer document={fixture} onClose={() => {}} />);
    await screen.findByRole("button", { name: "Fallback" });
    mocks.request.mockRejectedValueOnce(new Error("Access denied"));
    fireEvent.click(screen.getByRole("button", { name: "Fallback" }));
    await waitFor(() => expect(tab.close).toHaveBeenCalledOnce());
    expect(tab.location.href).toBe("");
    expect(mocks.request).toHaveBeenCalledTimes(3);
  });
});