// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { PdfCanvasViewer } from "./PdfCanvasViewer";
const mocks = vi.hoisted(() => ({ getDocument: vi.fn(), getPage: vi.fn(), destroy: vi.fn(), cancel: vi.fn() }));
vi.mock("@/lib/pdfjs", () => ({ pdfjs: { getDocument: mocks.getDocument } }));
beforeEach(() => {
  vi.clearAllMocks();
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
  vi.stubGlobal("fetch", vi.fn(async () => new Response("%PDF-synthetic")));
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({} as CanvasRenderingContext2D);
  mocks.getPage.mockResolvedValue({ getViewport: () => ({ width: 600, height: 800 }), render: () => ({ promise: Promise.resolve(), cancel: mocks.cancel }) });
  mocks.getDocument.mockReturnValue({ promise: Promise.resolve({ numPages: 2, getPage: mocks.getPage }), destroy: mocks.destroy });
});
afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });
describe("PDF page lifecycle", () => {
  it("renders the actual requested page on Next and Prev for a two-page file", async () => {
    render(<PdfCanvasViewer fileUrl="blob:test-caregiver-pdf" />);
    await waitFor(() => expect(mocks.getPage).toHaveBeenLastCalledWith(1));
    await waitFor(() => expect((screen.getByRole("button", { name: "Next" }) as HTMLButtonElement).disabled).toBe(false));
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    await waitFor(() => expect(mocks.getPage).toHaveBeenLastCalledWith(2));
    await waitFor(() => expect((screen.getByRole("button", { name: "Prev" }) as HTMLButtonElement).disabled).toBe(false));
    fireEvent.click(screen.getByRole("button", { name: "Prev" }));
    await waitFor(() => expect(mocks.getPage).toHaveBeenLastCalledWith(1));
  });
  it("uses the authenticated fallback callback after a renderer failure", async () => {
    mocks.getDocument.mockReturnValue({ promise: Promise.reject(new Error("Invalid PDF")), destroy: mocks.destroy });
    const open = vi.fn().mockResolvedValue(undefined);
    render(<PdfCanvasViewer fileUrl="blob:test-caregiver-pdf" onOpenInNewTab={open} />);
    fireEvent.click(await screen.findByRole("button", { name: "Open in new tab" }));
    await waitFor(() => expect(open).toHaveBeenCalledOnce());
  });
  it("destroys the loading task on unmount instead of leaving an orphan worker", async () => {
    const view = render(<PdfCanvasViewer fileUrl="blob:test-caregiver-pdf" />);
    await waitFor(() => expect(mocks.getDocument).toHaveBeenCalledOnce());
    view.unmount();
    expect(mocks.destroy).toHaveBeenCalledOnce();
  });
  it("stops a stalled worker after 20 seconds and permits the private fallback", async () => {
    vi.useFakeTimers();
    mocks.getDocument.mockReturnValue({ promise: new Promise(() => {}), destroy: mocks.destroy });
    const open = vi.fn().mockResolvedValue(undefined);
    await act(async () => { render(<PdfCanvasViewer fileUrl="blob:test-caregiver-pdf" onOpenInNewTab={open} />); });
    expect(mocks.getDocument).toHaveBeenCalledOnce();
    await act(async () => { await vi.advanceTimersByTimeAsync(20000); });
    expect(mocks.destroy).toHaveBeenCalledOnce();
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Open in new tab" })); });
    expect(open).toHaveBeenCalledOnce();
  });
});