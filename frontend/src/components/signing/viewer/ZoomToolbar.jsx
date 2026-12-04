import { ZoomMode, useZoom } from "@embedpdf/plugin-zoom/react";
import {
  ZoomIn,
  ZoomOut,
 Expand,
} from "lucide-react";

export default function ZoomToolbar({ documentId }) {
  const { provides: zoom, state } = useZoom(documentId);

  if (!zoom) return null;

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={zoom.zoomOut}
        className="rounded p-2 hover:bg-gray-100"
      >
        <ZoomOut size={18} />
      </button>

      <span className="w-16 text-center">
        {Math.round(state.currentZoomLevel * 100)}%
      </span>

      <button
        onClick={zoom.zoomIn}
        className="rounded p-2 hover:bg-gray-100"
      >
        <ZoomIn size={18} />
      </button>

      <button
        onClick={() => zoom.requestZoom(ZoomMode.FitPage)}
        className="rounded p-2 hover:bg-gray-100"
      >
        <Expand size={18} />
      </button>
    </div>
  );
}