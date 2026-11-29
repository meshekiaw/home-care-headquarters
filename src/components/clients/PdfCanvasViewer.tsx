import { useEffect, useMemo, useRef, useState } from "react";
import { pdfjs as pdfjsLib } from "@/lib/pdfjs";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type PdfCanvasViewerProps = {
  fileUrl: string;
  className?: string;
  onOpenInNewTab?: () => Promise<void>;
};

export function PdfCanvasViewer({ fileUrl, className, onOpenInNewTab }: PdfCanvasViewerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [opening, setOpening] = useState(false);

  const [doc, setDoc] = useState<any>(null);
  const [pageCount, setPageCount] = useState(0);
  const [page, setPage] = useState(1);

  const [scaleMode, setScaleMode] = useState<"fit" | "manual">("fit");
  const [manualScale, setManualScale] = useState(1.2);
  const [containerWidth, setContainerWidth] = useState<number>(0);

  const effectiveScale = useMemo(() => {
    return scaleMode === "manual" ? manualScale : 1; // fit scale computed during render
  }, [manualScale, scaleMode]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect?.width ?? 0;
      setContainerWidth(w);
    });

    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    let loadingTask: ReturnType<typeof pdfjsLib.getDocument> | undefined;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => {
      if (cancelled) return;
      cancelled = true;
      controller.abort();
      void loadingTask?.destroy();
      setLoading(false);
      setError("The PDF preview took too long to load. Try opening it in a new tab.");
    }, 20000);

    async function load() {
      if (!fileUrl) return;
      setLoading(true);
      setError(null);
      setDoc(null);
      setPageCount(0);
      setPage(1);

      try {
        const res = await fetch(fileUrl, { cache: "no-store", signal: controller.signal });
        if (!res.ok) throw new Error(`Failed to load PDF (${res.status})`);
        const buf = await res.arrayBuffer();
        if (cancelled) return;

        // Clone to avoid ArrayBuffer detachment edge-cases.
        const bufferCopy = buf.slice(0);
        loadingTask = pdfjsLib.getDocument({ data: bufferCopy });
        const loaded = await loadingTask.promise;

        if (cancelled) return;
        setDoc(loaded);
        setPageCount(loaded.numPages);
        setPage(1);
      } catch (e: any) {
        if (!cancelled) setError(e?.message || "Failed to load PDF preview.");
      } finally {
        window.clearTimeout(timeout);
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      controller.abort();
      void loadingTask?.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fileUrl]);

  useEffect(() => {
    let cancelled = false;
    let renderTask: ReturnType<pdfjsLib.PDFPageProxy["render"]> | undefined;
    const timeout = window.setTimeout(() => {
      if (cancelled || !doc) return;
      cancelled = true;
      renderTask?.cancel();
      setLoading(false);
      setError("The PDF page took too long to display. Try opening it in a new tab.");
    }, 20000);

    async function render() {
      if (!doc || !canvasRef.current) return;

      setLoading(true);
      setError(null);

      try {
        const pdfPage = await doc.getPage(page);
        if (cancelled) return;

        const baseViewport = pdfPage.getViewport({ scale: 1 });

        let scale = effectiveScale;
        if (scaleMode === "fit") {
          const w = containerWidth || (containerRef.current?.clientWidth ?? 0);
          if (w > 0) {
            // Small padding so the page doesn't touch the border.
            const padded = Math.max(0, w - 16);
            scale = padded / baseViewport.width;
          }
        }

        const viewport = pdfPage.getViewport({ scale });

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("This browser could not display the PDF page.");

        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);

        renderTask = pdfPage.render({ canvasContext: ctx, viewport });
        await renderTask.promise;
      } catch (e: any) {
        if (!cancelled) setError(e?.message || "Failed to render PDF page.");
      } finally {
        window.clearTimeout(timeout);
        if (!cancelled) setLoading(false);
      }
    }

    render();
    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      renderTask?.cancel();
    };
  }, [doc, page, effectiveScale, scaleMode, containerWidth]);

  return (
    <div className={cn("flex h-full flex-col gap-2", className)}>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={loading || Boolean(error) || page <= 1}
        >
          Prev
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setPage((p) => Math.min(pageCount || 1, p + 1))}
          disabled={loading || Boolean(error) || page >= (pageCount || 1)}
        >
          Next
        </Button>

        <span className="text-xs text-muted-foreground">
          {pageCount ? `Page ${page} / ${pageCount}` : error ? "Preview unavailable" : "Loading PDF…"}
        </span>

        <div className="ml-auto flex items-center gap-2">
          <Button
            type="button"
            variant={scaleMode === "fit" ? "secondary" : "outline"}
            size="sm"
            onClick={() => setScaleMode("fit")}
            disabled={loading}
          >
            Fit width
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setScaleMode("manual");
              setManualScale((s) => Math.max(0.6, Math.round((s - 0.2) * 10) / 10));
            }}
            disabled={loading}
          >
            −
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setScaleMode("manual");
              setManualScale((s) => Math.min(3.0, Math.round((s + 0.2) * 10) / 10));
            }}
            disabled={loading}
          >
            +
          </Button>
        </div>
      </div>

      {error && <div className="space-y-2 rounded-md border p-3">
        <p role="alert" className="text-sm text-destructive">This PDF could not be displayed. {error}</p>
        <Button variant="outline" disabled={opening} onClick={async () => {
          setOpening(true);
          try {
            if (onOpenInNewTab) await onOpenInNewTab();
            else {
              const opened = window.open(fileUrl, "_blank", "noopener,noreferrer");
              // noopener may return null even when opening succeeds.
              void opened;
            }
          } catch (e) {
            setError(e instanceof Error ? e.message : "The file could not be opened. Try again.");
          } finally { setOpening(false); }
        }}>{opening ? "Opening…" : "Open in new tab"}</Button>
      </div>}

      <div ref={containerRef} className="min-h-0 flex-1 rounded-lg border overflow-auto">
        <div className="inline-block align-top p-2">
          <canvas ref={canvasRef} className={cn("block", error && "hidden")} aria-label="PDF preview canvas" />
        </div>

        {loading && (
          <div className="p-3 text-sm text-muted-foreground">Loading…</div>
        )}
      </div>
    </div>
  );
}
