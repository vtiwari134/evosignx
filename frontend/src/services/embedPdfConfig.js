

import { createPluginRegistration } from "@embedpdf/core";

import {
  DocumentManagerPluginPackage,
} from "@embedpdf/plugin-document-manager/react";

import {
  ViewportPluginPackage,
} from "@embedpdf/plugin-viewport/react";

import {
  ScrollPluginPackage,
} from "@embedpdf/plugin-scroll/react";

import {
  RenderPluginPackage,
} from "@embedpdf/plugin-render/react";

import {
  InteractionManagerPluginPackage,
} from "@embedpdf/plugin-interaction-manager/react";

import {
  ZoomPluginPackage,
  ZoomMode,
} from "@embedpdf/plugin-zoom/react";

import {
    SelectionPluginPackage
} from "@embedpdf/plugin-selection/react";

import {
    AnnotationPluginPackage
} from "@embedpdf/plugin-annotation/react";

import {
    HistoryPluginPackage,
} from "@embedpdf/plugin-history/react";

import {
    SignaturePluginPackage,
    SignatureMode,
} from "@embedpdf/plugin-signature/react";

import samplePdf from "../assets/pdf/sample.pdf";

import { ExportPluginPackage } from "@embedpdf/plugin-export/react";

export function createSigningPlugins(documentUrl) {
  // The bundled PDF is solely a development fallback for the legacy viewer.
  // Public signing must always supply the token-authorized document URL.
  const initialDocuments = documentUrl
    ? [{ url: documentUrl }]
    : import.meta.env.DEV
      ? [{ url: samplePdf }]
      : [];

  return [
  createPluginRegistration(DocumentManagerPluginPackage, {
    initialDocuments,
  }),

  createPluginRegistration(ViewportPluginPackage),

  createPluginRegistration(ScrollPluginPackage),

  createPluginRegistration(RenderPluginPackage),

  createPluginRegistration(InteractionManagerPluginPackage),

  createPluginRegistration(SelectionPluginPackage),

  createPluginRegistration(HistoryPluginPackage),

  createPluginRegistration(ZoomPluginPackage, {
    defaultZoomLevel: ZoomMode.FitPage,
  }),


  createPluginRegistration(AnnotationPluginPackage),

  createPluginRegistration(SignaturePluginPackage, {
        mode: SignatureMode.SignatureOnly,

        defaultSize: {
            width: 150,
            height: 50,
        },
    }),

    createPluginRegistration(
        ExportPluginPackage,
        {
            defaultFileName: "signed-document.pdf",
        }
    ),

  ];
}

export const plugins = createSigningPlugins();
