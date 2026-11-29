import { readFileSync } from "node:fs";
import { Script } from "node:vm";
import { describe, expect, it } from "vitest";
describe("PDF classic worker distribution", () => {
  it("ships exactly the installed worker version and parses without module exports", () => {
    const { version } = JSON.parse(readFileSync("node_modules/pdfjs-dist/package.json", "utf8"));
    const source = readFileSync(`public/pdfjs/pdf.worker-${version}.min.js`, "utf8");
    expect(source).toBe(readFileSync("node_modules/pdfjs-dist/build/pdf.worker.min.js", "utf8"));
    expect(() => new Script(source)).not.toThrow();
  });
});