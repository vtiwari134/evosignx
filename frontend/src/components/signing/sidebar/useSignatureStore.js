import { useCallback } from "react";

import {
  useSignatureEntries,
} from "@embedpdf/plugin-signature/react";

export default function useSignatureStore(documentId) {

  const signature = useSignatureEntries();

  const { entries, provides } = signature;

  /**
   * Save Signature
   */
  const saveSignature = useCallback(
    (signatureObject) => {
      if (!provides || !signatureObject) return null;

      return provides.addEntry({
        signature: signatureObject,
      });
    },
    [provides]
  );

  /**
   * Delete Signature
   */
  const deleteSignature = useCallback(
    (entryId) => {
      if (!provides) return;

      provides.removeEntry(entryId);
    },
    [provides]
  );

  /**
   * Activate Placement
   */
  const useSignature = useCallback(
    (entryId) => {
      if (!provides || !documentId) return;

      // We will replace this with the
      // official placement API in Phase E.
      console.log(
        "Use Signature:",
        entryId,
        "Document:",
        documentId
      );
    },
    [provides, documentId]
  );

  return {
    entries,
    provides,

    saveSignature,
    deleteSignature,
    useSignature,
  };
}