import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import useSigning from "../hooks/useSigning";
import {
  getSigningDocumentUrl,
  loadSigningDocument,
  requestSigningOtp,
  submitSigningField,
  verifySigningOtp,
} from "../services/signingService";
import PDFViewer from "../components/signing/viewer/PDFViewer";

function messageForSigningError(message) {
  const value = (message || "").toLowerCase();
  if (value.includes("expired")) return "This signing link has expired.";
  if (value.includes("revoked")) return "This signing link has been revoked.";
  if (value.includes("already been used")) return "This signing link has already been used.";
  if (value.includes("inactive")) return "The intended signatory is inactive.";
  if (value.includes("not currently available")) return "This workflow step is not currently available.";
  if (value.includes("invalid")) return "This signing link is invalid.";
  if (value.includes("unexpected error")) return "We could not validate this signing link. It may be invalid or unavailable.";
  return message || "Unable to validate this signing link.";
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Unable to read the signature image."));
    reader.readAsDataURL(file);
  });
}

export default function SigningPage() {
  const { token } = useParams();
  const { loading, signingData, error } = useSigning(token);
  const [otp, setOtp] = useState("");
  const [otpRequested, setOtpRequested] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState("");
  const [completed, setCompleted] = useState(false);
  const [submittedFieldIds, setSubmittedFieldIds] = useState([]);
  const [documentUrl, setDocumentUrl] = useState(null);
  const [documentError, setDocumentError] = useState("");

  const signer = signingData?.signatory;
  const documentEndpointUrl = signingData?.document_url || (token ? getSigningDocumentUrl(token) : null);

  const signedFieldIds = [...new Set([
    ...(signingData?.signature_fields || []).filter((field) => field.signed).map((field) => field.id),
    ...submittedFieldIds,
  ])];

  useEffect(() => {
    if (!signingData || !token || !documentEndpointUrl) return undefined;
    let cancelled = false;
    let objectUrl;

    loadSigningDocument(token)
      .then((loadedUrl) => {
        objectUrl = loadedUrl;
        if (!cancelled) setDocumentUrl(loadedUrl);
      })
      .catch(() => {
        if (!cancelled) setDocumentError("The signing document could not be loaded. Please contact the sender.");
      });

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [documentEndpointUrl, signingData, token]);

  const requestOtp = async () => {
    try {
      setBusy(true);
      setActionError("");
      await requestSigningOtp(token, signer.email);
      setOtpRequested(true);
    } catch (requestError) {
      setActionError(messageForSigningError(requestError.response?.data?.message || requestError.message));
    } finally {
      setBusy(false);
    }
  };

  const validateOtp = async () => {
    try {
      setBusy(true);
      setActionError("");
      await verifySigningOtp(token, signer.email, otp);
      setOtpVerified(true);
    } catch (requestError) {
      setActionError(messageForSigningError(requestError.response?.data?.message || requestError.message));
    } finally {
      setBusy(false);
    }
  };

  const submitField = async (field, file) => {
    if (!file) return;
    try {
      setBusy(true);
      setActionError("");
      const signatureData = await readFileAsDataUrl(file);
      const result = await submitSigningField(token, {
        signature_field_id: field.id,
        signature_type: "UPLOADED",
        signature_data: signatureData,
      });
      setSubmittedFieldIds((current) => [...new Set([...current, field.id])]);
      if (result?.all_signed) setCompleted(true);
    } catch (requestError) {
      setActionError(messageForSigningError(requestError.response?.data?.message || requestError.message));
    } finally {
      setBusy(false);
    }
  };

  if (loading) {
    return <main className="grid min-h-screen place-items-center bg-slate-50 text-slate-700">Loading signing request…</main>;
  }

  if (error) {
    return (
      <main className="grid min-h-screen place-items-center bg-slate-50 p-6">
        <section className="max-w-md rounded-xl border border-red-200 bg-white p-6 text-center shadow-sm">
          <h1 className="text-xl font-semibold text-slate-900">Signing link unavailable</h1>
          <p className="mt-3 text-slate-600">{messageForSigningError(error)}</p>
        </section>
      </main>
    );
  }

  if (completed) {
    return (
      <main className="grid min-h-screen place-items-center bg-slate-50 p-6">
        <section className="max-w-md rounded-xl border border-emerald-200 bg-white p-6 text-center shadow-sm">
          <h1 className="text-xl font-semibold text-emerald-800">Signing complete</h1>
          <p className="mt-3 text-slate-600">Your required signature fields have been submitted.</p>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 p-4 sm:p-8">
      <section className="mx-auto max-w-3xl rounded-xl bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-blue-700">Evolex eSign</p>
        <h1 className="mt-1 text-2xl font-semibold text-slate-900">Review and sign</h1>
        <p className="mt-3 text-slate-600">Signing as <span className="font-medium">{signer?.name}</span> ({signer?.email})</p>

        <p className="mt-2 text-sm text-slate-600">{signingData?.workflow_title || "Signing workflow"} · {signingData?.document_title || "Document"}</p>

        {documentUrl ? (
          <div className="mt-6 h-[560px] overflow-hidden rounded-lg border">
            <PDFViewer documentUrl={documentUrl} />
          </div>
        ) : !documentError ? (
          <div className="mt-6 rounded-lg border bg-slate-50 p-4 text-sm text-slate-600">Loading signing document…</div>
        ) : (
          <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            {documentError}
          </div>
        )}

        {actionError && <p className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">{actionError}</p>}

        <section className="mt-6 rounded-lg border p-4">
          <h2 className="font-semibold text-slate-900">Verify your email</h2>
          {!otpRequested ? (
            <button type="button" onClick={requestOtp} disabled={busy} className="mt-3 rounded-md bg-blue-600 px-4 py-2 text-white disabled:opacity-50">
              Send verification code
            </button>
          ) : !otpVerified ? (
            <div className="mt-3 flex flex-wrap gap-2">
              <input value={otp} onChange={(event) => setOtp(event.target.value)} inputMode="numeric" autoComplete="one-time-code" placeholder="Verification code" className="rounded-md border px-3 py-2" />
              <button type="button" onClick={validateOtp} disabled={busy || !otp.trim()} className="rounded-md bg-blue-600 px-4 py-2 text-white disabled:opacity-50">Verify code</button>
            </div>
          ) : <p className="mt-3 text-sm font-medium text-emerald-700">Email verified.</p>}
        </section>

        <section className="mt-6">
          <h2 className="font-semibold text-slate-900">Required signature fields</h2>
          <p className="mt-1 text-sm text-slate-600">Upload an image for each required signature field after verification. Optional fields may be left blank.</p>
          <div className="mt-3 space-y-3">
            {(signingData?.signature_fields || []).map((field, index) => (
              <label key={field.id} className="block rounded-lg border p-4 text-sm">
                <span className="font-medium text-slate-800">{field.label || `Signature field ${index + 1}`}</span>
                <span className="ml-2 text-slate-500">Page {field.page_number}</span>
                {field.is_required ? <span className="ml-2 text-slate-500">Required</span> : <span className="ml-2 text-slate-500">Optional</span>}
                {signedFieldIds.includes(field.id) ? <span className="ml-2 text-emerald-700">Submitted</span> : (
                  <input type="file" accept="image/png,image/jpeg" disabled={!otpVerified || busy} onChange={(event) => submitField(field, event.target.files?.[0])} className="mt-3 block" />
                )}
              </label>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
