import { beforeEach, describe, expect, it, vi } from "vitest";
const storage = vi.hoisted(() => ({ download: vi.fn(), from: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { storage: { from: storage.from } } }));
import { clientDocumentPath, downloadClientDocument } from "./clientDocumentFile";
beforeEach(() => { vi.clearAllMocks(); storage.from.mockReturnValue({ download: storage.download }); });
describe("authorized client file access", () => {
  it("opens stored paths through an authenticated download", async () => {
    const file = new Blob(["Synthetic test file"]);
    storage.download.mockResolvedValue({ data: file, error: null });
    expect(await downloadClientDocument("test-client/618/form.pdf")).toBe(file);
    expect(storage.from).toHaveBeenCalledWith("client-documents");
    expect(storage.download).toHaveBeenCalledWith("test-client/618/form.pdf");
  });
  it("reauthorizes legacy storage links instead of opening their saved tokens", async () => {
    storage.download.mockResolvedValue({ data: new Blob(["Test"]), error: null });
    await downloadClientDocument("https://example.invalid/storage/v1/object/sign/client-documents/test-client/form.pdf?token=old");
    expect(storage.download).toHaveBeenCalledWith("test-client/form.pdf");
  });
  it("fails closed when the current user cannot download a file", async () => {
    storage.download.mockResolvedValue({ data: null, error: new Error("Access denied") });
    await expect(downloadClientDocument("test-client/office.pdf")).rejects.toThrow("Access denied");
  });
  it("refuses cross-bucket references and path traversal", () => {
    expect(() => clientDocumentPath("../office.pdf")).toThrow("Invalid");
    expect(() => clientDocumentPath("https://example.invalid/storage/v1/object/public/nurse-credentials/test.pdf")).toThrow("Invalid");
  });
});
