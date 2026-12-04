import { createPluginRegistration } from "@embedpdf/core";

import { DocumentManagerPluginPackage } from "@embedpdf/plugin-document-manager/react";
import { ViewportPluginPackage } from "@embedpdf/plugin-viewport/react";
import { RenderPluginPackage } from "@embedpdf/plugin-render/react";
import { ScrollPluginPackage } from "@embedpdf/plugin-scroll/react";

import { InteractionManagerPluginPackage } from "@embedpdf/plugin-interaction-manager/react";
import { SelectionPluginPackage } from "@embedpdf/plugin-selection/react";
import { HistoryPluginPackage } from "@embedpdf/plugin-history/react";

import {
    ZoomPluginPackage,
    ZoomMode
} from "@embedpdf/plugin-zoom/react";

import {
    AnnotationPluginPackage
} from "@embedpdf/plugin-annotation/react";

import {
    SignaturePluginPackage,
    SignatureMode
} from "@embedpdf/plugin-signature/react";

export const plugins = [

    createPluginRegistration(DocumentManagerPluginPackage),

    createPluginRegistration(ViewportPluginPackage),

    createPluginRegistration(RenderPluginPackage),

    createPluginRegistration(ScrollPluginPackage),

    createPluginRegistration(InteractionManagerPluginPackage),

    createPluginRegistration(SelectionPluginPackage),

    createPluginRegistration(HistoryPluginPackage),

    createPluginRegistration(ZoomPluginPackage,{
        defaultZoomLevel:ZoomMode.FitPage
    }),

    createPluginRegistration(AnnotationPluginPackage),

    createPluginRegistration(SignaturePluginPackage,{
        mode:SignatureMode.SignatureOnly,
        defaultSize:{
            width:150,
            height:50
        }
    })

];