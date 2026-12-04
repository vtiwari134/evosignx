import {
  ZoomIn,
  ZoomOut,
  Download,
  Maximize2,
  RotateCw,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  useZoom,
  ZoomMode,
} from "@embedpdf/plugin-zoom/react";
import FinishSigningButton from "./FinishSigningButton";


export default function PDFToolbar({ documentId }) {
  const { provides: zoom, state } = useZoom(documentId);

  // Wait until the Zoom plugin is ready
  if (!zoom) {
    return (
      <div className="h-14 border-b flex items-center px-4">
        Loading...
      </div>
    );
  }

  return (
    <div className="h-14 bg-white border-b px-4 flex items-center justify-between">

      {/* Left Side */}
      <div className="flex items-center gap-2">

        <button className="p-2 rounded hover:bg-gray-100">
          <ChevronLeft size={18} />
        </button>

        <button className="p-2 rounded hover:bg-gray-100">
          <ChevronRight size={18} />
        </button>

        <span>1 / --</span>

      </div>

      {/* Center */}
      <div className="flex items-center gap-2">

        <button
          className="p-2 rounded hover:bg-gray-100"
          onClick={zoom.zoomOut}
        >
          <ZoomOut size={18} />
        </button>

        <span className="w-16 text-center">
          {Math.round(state.currentZoomLevel * 100)}%
        </span>

        <button
          className="p-2 rounded hover:bg-gray-100"
          onClick={zoom.zoomIn}
        >
          <ZoomIn size={18} />
        </button>

        <button
          className="px-3 py-1 rounded border"
          onClick={() => zoom.requestZoom(ZoomMode.FitPage)}
        >
          Fit
        </button>

      </div>

      {/* Right */}
      <div className="flex items-center gap-2">

        <button className="p-2 rounded hover:bg-gray-100">
          <RotateCw size={18} />
        </button>

        <button className="p-2 rounded hover:bg-gray-100">
          <Download size={18} />
        </button>

        <button className="p-2 rounded hover:bg-gray-100">
          <Maximize2 size={18} />
        </button>

      </div>

      <FinishSigningButton documentId={documentId} />

    </div>
  );
}