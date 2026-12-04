
import {
  useSignatureEntries,
  useActivePlacement,
} from "@embedpdf/plugin-signature/react";

import {
  Check,
  Trash2,
  PencilLine,
} from "lucide-react";

export default function SavedSignatures({
  documentId,
}) {
  const {
    entries,
    provides,
  } = useSignatureEntries();

  const activePlacement =
    useActivePlacement(documentId);

  const handleUse = (entryId) => {
    provides
      ?.forDocument(documentId)
      .activateSignaturePlacement(entryId);
  };

  return (
    <div className="px-4 py-5">

      {/* Header */}

      <div className="sticky top-0 z-10 bg-white pb-4">

        <h3 className="text-lg font-semibold text-gray-800">

          My Signatures

        </h3>

        <p className="mt-1 text-xs text-gray-500">

          Select a signature to place it on the document.

        </p>

      </div>

      {entries.length === 0 ? (

        // <div className="rounded-lg border border-dashed border-gray-300 py-10 text-center">

        //   <p className="text-sm text-gray-500">

        //     No signatures saved.

        //   </p>

        // </div>

        <div className="rounded-xl border border-dashed py-12 text-center">

          <PencilLine
              size={40}
              className="mx-auto mb-3 text-gray-400"
          />

          <p className="font-medium text-gray-700">
              No signatures yet
          </p>

          <p className="mt-2 text-sm text-gray-500">
              Draw, type, or upload a signature to get started.
          </p>

        </div>

      ) : (

        <div className="space-y-4">

          {entries.map((entry) => {

            const isActive =
              activePlacement?.entryId === entry.id;

            return (

              <div
                key={entry.id}
                className={`

                  rounded-xl
                  border
                  bg-white
                  p-3
                  shadow-sm
                  transition-all

                  ${
                    isActive
                      ? "border-blue-500 ring-2 ring-blue-300"
                      : "border-gray-200 hover:border-blue-300 hover:shadow-md"
                  }

                `}
              >

                {/* Preview */}

                <div className="flex justify-center rounded-lg bg-gray-50 p-3">

                  <img
                    src={entry.signature.previewDataUrl}
                    alt="Signature"
                    className="max-h-20 w-auto object-contain"
                  />

                </div>

                {/* Buttons */}

                <div className="mt-4 flex gap-2">

                  <button
                    onClick={() => handleUse(entry.id)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 py-2 text-white hover:bg-blue-700"
                  >
                    <Check size={16} />
                    Use
                  </button>

                  <button
                    onClick={() =>
                      provides?.removeEntry(entry.id)
                    }
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-500 py-2 text-white hover:bg-red-600"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>

                </div>

              </div>

            );

          })}

        </div>

      )}

    </div>
  );
}