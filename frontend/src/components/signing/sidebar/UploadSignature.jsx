import { useState } from "react";

import {
  useSignatureUpload,
} from "@embedpdf/plugin-signature/react";

import useSignatureStore from "./useSignatureStore";

export default function UploadSignature({ documentId }) {
  const store = useSignatureStore(documentId);

  const [result, setResult] = useState(null);

  const {
    openFilePicker,
    inputRef,
    handleFileInputChange,
  } = useSignatureUpload({
    onResult: (signature) => {
      setResult(signature);
    },
  });

  const handleSave = () => {
    if (!result) {
      alert("Please upload a signature image.");
      return;
    }

    const id = store.saveSignature(result);

    console.log("Uploaded Signature:", id);

    setResult(null);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <div className="flex h-full flex-col">

      {/* Upload Area */}

      <div className="flex-1">

        <label className="mb-2 block text-sm font-semibold">
          Upload Signature
        </label>

        <button
          type="button"
          onClick={openFilePicker}
          className="w-full rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 py-10 transition hover:border-blue-500 hover:bg-blue-50"
        >
          <div className="space-y-2">

            <div className="text-4xl">
              📁
            </div>

            <p className="font-medium">
              Click to Upload
            </p>

            <p className="text-sm text-gray-500">
              PNG, JPG, JPEG or SVG
            </p>

          </div>
        </button>

        <input
          type="file"
          ref={inputRef}
          accept="image/png,image/jpeg,image/svg+xml"
          className="hidden"
          onChange={(e) =>
            handleFileInputChange(e.nativeEvent)
          }
        />

        {/* {result && (
          <div className="mt-4 rounded-lg border bg-green-50 p-3 text-center text-green-700">
            ✅ Signature ready to save
          </div>
        )} */}

        {result && (
        <div className="mt-4 rounded-lg border p-3">

            <p className="mb-2 text-sm font-medium">
            Preview
            </p>

            <img
            src={result.previewDataUrl}
            alt="Uploaded Signature"
            className="mx-auto max-h-28 object-contain"
            />

        </div>
        )}

      </div>

      {/* Save */}

      <div className="mt-5 border-t pt-4">

        <button
          onClick={handleSave}
          disabled={!result}
          className="w-full rounded-lg bg-blue-600 py-3 font-medium text-white transition hover:bg-blue-700 disabled:bg-gray-300"
        >
          Save Signature
        </button>

      </div>

    </div>
  );
}