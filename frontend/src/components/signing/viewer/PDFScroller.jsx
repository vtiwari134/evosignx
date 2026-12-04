import { Scroller } from "@embedpdf/plugin-scroll/react";

import { RenderLayer } from "@embedpdf/plugin-render/react";

import {
    PagePointerProvider
} from "@embedpdf/plugin-interaction-manager/react";

import {
    SelectionLayer
} from "@embedpdf/plugin-selection/react";

import {
    AnnotationLayer
} from "@embedpdf/plugin-annotation/react";

import {
    MarqueeZoom
} from "@embedpdf/plugin-zoom/react";

export default function PDFScroller({ documentId }) {

    return (

        <Scroller

            documentId={documentId}

            renderPage={({ pageIndex, width, height }) => (

                <div
                    style={{
                        width,
                        height,
                        position: "relative",
                    }}
                >

                    <PagePointerProvider
                        documentId={documentId}
                        pageIndex={pageIndex}
                    >

                        <RenderLayer
                            documentId={documentId}
                            pageIndex={pageIndex}
                        />

                        <SelectionLayer
                            documentId={documentId}
                            pageIndex={pageIndex}
                        />

                        <AnnotationLayer
                            documentId={documentId}
                            pageIndex={pageIndex}
                        />

                        <MarqueeZoom
                            documentId={documentId}
                            pageIndex={pageIndex}
                        />

                    </PagePointerProvider>

                </div>

            )}

        />

    );

}