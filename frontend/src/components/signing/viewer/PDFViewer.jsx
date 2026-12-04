import { useMemo } from "react";

import { EmbedPDF } from "@embedpdf/core/react";
import { usePdfiumEngine } from "@embedpdf/engines/react";

import {
  DocumentContent,
} from "@embedpdf/plugin-document-manager/react";

import { createSigningPlugins } from "../../../services/embedPdfConfig";

import PDFViewport from "./PDFViewport";
import PDFToolbar from "./PDFToolbar";
import SignatureSidebar from "../sidebar/SignatureSidebar";
import AnnotationListener from "./AnnotationListener";

export default function PDFViewer({ documentUrl }) {
  const { engine, isLoading } = usePdfiumEngine();
  const plugins = useMemo(() => createSigningPlugins(documentUrl), [documentUrl]);

  if (isLoading || !engine) {
    return (
      <div className="flex h-full items-center justify-center">
        Loading PDF Engine...
      </div>
    );
  }

  return (
 

    <EmbedPDF key={documentUrl || "development-fallback"} engine={engine} plugins={plugins}>
        {({ activeDocumentId }) => (
            <DocumentContent documentId={activeDocumentId}>
            {({ isLoaded }) =>
                isLoaded && (

                // <div className="flex h-full flex-col">

                //     <PDFToolbar documentId={activeDocumentId} />

                //     <div className="flex flex-1 overflow-hidden">

                //         <div className="flex-1">
                //         <PDFViewport documentId={activeDocumentId} />
                //         </div>

                //         <div className="w-full md:w-[400px] lg:w-[420px] border-l bg-white">
                //         <SignatureSidebar documentId={activeDocumentId} />
                //         </div>

                //     </div>

                // </div>

                <>
                  <AnnotationListener documentId={activeDocumentId} />

                  <div className="flex h-full flex-col">
                    <PDFToolbar documentId={activeDocumentId} />

                    <div className="flex flex-1 overflow-hidden">
                      <div className="flex-1">
                        <PDFViewport documentId={activeDocumentId} />
                      </div>

                      <div className="w-full md:w-[400px] lg:w-[420px] border-l bg-white">
                        <SignatureSidebar documentId={activeDocumentId} />
                      </div>
                    </div>
                  </div>
                </>
                )
            }
            </DocumentContent>
        )}
        </EmbedPDF>
  );
}
