import * as pdfjs from "pdfjs-dist";

// Serve the matching, untransformed classic worker. Vite's dependency transform
// adds ESM exports to ?url dependency requests, which PDF.js 3 cannot execute.
pdfjs.GlobalWorkerOptions.workerSrc = `${import.meta.env.BASE_URL}pdfjs/pdf.worker-${pdfjs.version}.min.js`;

export { pdfjs };