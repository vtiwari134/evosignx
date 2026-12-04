// import { useAnnotation } from "@embedpdf/plugin-annotation/react";
// import { exportAnnotations } from "../../../services/pdfExport";

// export default function FinishSigningButton({ documentId }) {
//   const { provides: annotationApi } = useAnnotation(documentId);

//   const handleFinish = async () => {
//     try {
//       const annotations = await exportAnnotations(annotationApi);

//       console.log("Export Successful");
//       console.log(annotations);

//       alert("Annotations exported successfully.");
//     } catch (err) {
//       console.error(err);
//       alert("Export failed.");
//     }
//   };

//   return (
//     <button
//       onClick={handleFinish}
//       className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
//     >
//       Finish Signing
//     </button>
//   );
// }

import { useExport } from "@embedpdf/plugin-export/react";

export default function FinishSigningButton({ documentId }) {
  const { provides: exportApi } = useExport(documentId);

  const handleFinish = async () => {
    try {
      if (!exportApi) {
        alert("Export plugin is not ready.");
        return;
      }

      // Downloads the signed PDF
      exportApi.download();

      console.log("Signed PDF downloaded successfully.");
    } catch (err) {
      console.error(err);
      alert("Failed to export PDF.");
    }
  };

  return (
    <button
      onClick={handleFinish}
      disabled={!exportApi}
      className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
    >
      Finish Signing
    </button>
  );
}