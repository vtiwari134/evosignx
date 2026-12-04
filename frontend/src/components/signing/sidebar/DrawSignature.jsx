import { useState } from "react";
import { SignatureDrawPad } from "@embedpdf/plugin-signature/react";

import useSignatureStore from "./useSignatureStore";

export default function DrawSignature({
  documentId,
}) {
  const [result, setResult] = useState(null);
  const [padKey, setPadKey] = useState(0);

  const store = useSignatureStore(documentId);

  const saveSignature = () => {
    if (!result) return;

    const id = store.saveSignature(result);

    console.log("ENTRY ID:", id);

    setResult(null);

    // Clear canvas
    setPadKey((prev) => prev + 1);
  };

  return (
    <div className="flex flex-col gap-4">

      {/* Draw Area */}

      <div
        className="
          h-[180px]
          overflow-hidden
          rounded-lg
          border
          bg-white
        "
      >
        <SignatureDrawPad
          key={padKey}
          strokeColor="#000"
          strokeWidth={2}
          onResult={setResult}
        />
      </div>

      {/* Save Button */}

      <button
        onClick={saveSignature}
        disabled={!result}
        className="
          w-full
          rounded-lg
          bg-blue-600
          py-3
          font-medium
          text-white
          transition
          hover:bg-blue-700
          disabled:bg-gray-300
        "
      >
        Save Signature
      </button>

    </div>
  );
}