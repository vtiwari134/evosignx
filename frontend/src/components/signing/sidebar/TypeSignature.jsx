// // import { useRef, useState } from "react";

// // import {
// //   SignatureTypePad,
// // } from "@embedpdf/plugin-signature/react";

// // import useSignatureStore from "./useSignatureStore";
// // import * as htmlToImage from "html-to-image";

// // import FontSelector from "./FontSelector";
// // import SignaturePreview from "./SignaturePreview";

// // const defaultFont = {
// //   id: "great-vibes",
// //   name: "Great Vibes",
// //   family: "'Great Vibes', cursive",
// // };

// // export default function TypeSignature({documentId}) {
// //   const [name, setName] = useState("");

// //   const [selectedFont, setSelectedFont] = useState(defaultFont);

// //   const [signatureResult, setSignatureResult] = useState(null);

// //   const store = useSignatureStore(documentId);

// //   const previewRef = useRef(null);

// //   // const saveSignature = async () => {
// //   //   if (!previewRef.current) return;

// //   //   const dataUrl = await htmlToImage.toPng(
// //   //     previewRef.current,
// //   //     {
// //   //       backgroundColor: "transparent",
// //   //     }
// //   //   );

// //   //   console.log("Generated PNG:", dataUrl);

// //   //   console.log(dataUrl);

// //   //   // Next phase:
// //   //   // Save into EmbedPDF Signature Library
// //   // };

// //   const saveSignature = () => {

// //       if (!signatureResult) {

// //           alert("Please type your signature.");

// //           return;

// //       }

// //       const id = store.saveSignature(signatureResult);

// //       console.log("Saved:", id);

// //       setName("");

// //   };

// //   return (
// //     <div className="flex h-full flex-col">

// //       {/* Scrollable Area */}

// //       <div className="flex-1 overflow-y-auto space-y-5 pr-2">

// //         {/* Name */}

// //         <div>

// //           <label className="mb-2 block text-sm font-semibold">

// //             Signature Name

// //           </label>

// //           <input
// //             type="text"
// //             placeholder="Enter your full name"
// //             value={name}
// //             onChange={(e) => setName(e.target.value)}
// //             className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
// //           />

// //         </div>

// //         {/* Fonts */}

// //         <div>

// //           <label className="mb-2 block text-sm font-semibold">

// //             Choose Font

// //           </label>

// //           <FontSelector
// //             name={name}
// //             selectedFont={selectedFont}
// //             setSelectedFont={setSelectedFont}
// //           />

// //         </div>

// //         {/* Preview */}

// //         <div>

// //           <label className="mb-2 block text-sm font-semibold">

// //             Preview

// //           </label>

// //           <SignaturePreview
// //             ref={previewRef}
// //             name={name}
// //             font={selectedFont}
// //           />

// //           {/* Hidden EmbedPDF Generator */}

// //           <div className="hidden">

// //               <SignatureTypePad
// //                   fontFamily={selectedFont.family}
// //                   fontSize={44}
// //                   color="#000000"
// //                   placeholder=""
// //                   onResult={setSignatureResult}
// //               />

// //           </div>

// //         </div>

// //       </div>

// //       {/* Fixed Save Button */}

// //       <div className="border-t bg-white pt-4">

// //         <button
// //           onClick={saveSignature}
// //           disabled={!name.trim()}
// //           className="w-full rounded-lg bg-blue-600 py-3 font-medium text-white transition hover:bg-blue-700 disabled:bg-gray-300"
// //         >
// //           Save Signature
// //         </button>

        

// //       </div>

// //     </div>
// //   );
// // }


// import { useState } from "react";

// import {
//   SignatureTypePad,
// } from "@embedpdf/plugin-signature/react";

// import useSignatureStore from "./useSignatureStore";

// export default function TypeSignature({ documentId }) {
//   const store = useSignatureStore(documentId);

//   const [result, setResult] = useState(null);

//   const handleSave = () => {
//     if (!result) {
//       alert("Please type your signature.");
//       return;
//     }

//     const id = store.saveSignature(result);

//     console.log("Saved Signature:", id);

//     setResult(null);
//   };

//   return (
//     <div className="flex h-full flex-col">

//       {/* Typing Area */}

//       <div className="flex-1">

//         <label className="mb-2 block text-sm font-semibold">
//           Type Your Signature
//         </label>

//         <div className="rounded-lg border bg-white p-4">

//           <SignatureTypePad
//             onResult={setResult}
//           />

//         </div>

//       </div>

//       {/* Save Button */}

//       <div className="mt-5 border-t pt-4">

//         <button
//           onClick={handleSave}
//           disabled={!result}
//           className="w-full rounded-lg bg-blue-600 py-3 font-medium text-white disabled:bg-gray-300"
//         >
//           Save Signature
//         </button>

//       </div>

//     </div>
//   );
// }


import { useState } from "react";

import {
  SignatureTypePad,
} from "@embedpdf/plugin-signature/react";

import useSignatureStore from "./useSignatureStore";

export default function TypeSignature({ documentId }) {
  const store = useSignatureStore(documentId);

  const [result, setResult] = useState(null);

  // Used to reset SignatureTypePad after saving
  const [padKey, setPadKey] = useState(0);

  const handleSave = () => {
    if (!result) {
      alert("Please type your signature.");
      return;
    }

    const id = store.saveSignature(result);

    console.log("Saved Signature:", id);

    // Clear React state
    setResult(null);

    // Force SignatureTypePad to remount (clears input)
    setPadKey((prev) => prev + 1);
  };

  return (
    <div className="flex h-full flex-col">

      {/* Typing Area */}
      <div className="flex-1">

        <label className="mb-2 block text-sm font-semibold text-gray-800">
          Type Your Signature
        </label>

        <div className="rounded-lg border border-gray-300 bg-white p-4 shadow-sm">

          <SignatureTypePad
            key={padKey}
            onResult={setResult}
          />

        </div>

      </div>

      {/* Save Button */}
      <div className="mt-5 border-t pt-4">

        <button
          onClick={handleSave}
          disabled={!result}
          className="w-full rounded-lg bg-blue-600 py-3 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          Save Signature
        </button>

      </div>

    </div>
  );
}