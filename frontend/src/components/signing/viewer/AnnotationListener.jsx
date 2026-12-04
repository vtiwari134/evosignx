import { useEffect } from "react";

import { useAnnotation } from "@embedpdf/plugin-annotation/react";

export default function AnnotationListener({ documentId }) {

    const { provides: annotationApi } = useAnnotation(documentId);

    useEffect(() => {

        if (!annotationApi) return;

        const unsubscribe = annotationApi.onAnnotationEvent((event) => {

            // console.log("=================================");
            // console.log("Annotation Event");
            // console.log(event.type);
            // console.log(event);
            // console.log("=================================");
            
            console.log("=================================");
            console.log("TYPE:", event.type);
            console.log("PAGE:", event.pageIndex);
            console.log("COMMITTED:", event.committed);

            console.log("ANNOTATION OBJECT");
            console.dir(event.annotation);

            console.log("ANNOTATION.JSON");
            console.log(JSON.stringify(event.annotation, null, 2));

            console.log("CTX");
            console.dir(event.ctx);

            console.log("=================================");


        });

        return unsubscribe;

    }, [annotationApi]);

    return null;
}