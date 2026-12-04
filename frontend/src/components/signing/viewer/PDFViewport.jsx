import { Viewport } from "@embedpdf/plugin-viewport/react";
import { ZoomGestureWrapper } from "@embedpdf/plugin-zoom/react";
import PDFScroller from "./PDFScroller";

export default function PDFViewport({ documentId }) {
  return (
    <Viewport
      documentId={documentId}
      className="h-full w-full bg-slate-200"
    >
      <ZoomGestureWrapper documentId={documentId}>
        <PDFScroller documentId={documentId} />
      </ZoomGestureWrapper>
    </Viewport>
  );
}