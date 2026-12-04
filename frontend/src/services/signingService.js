import axios from "axios";

// Signing links are public capabilities, not user sessions.  This client has
// no auth interceptor and never redirects a signer to the dashboard login.
const publicSigningApi = axios.create({
  baseURL: "/api/v1",
  headers: { "Content-Type": "application/json" },
});

function signingPath(token, suffix = "") {
  return `/signing/${encodeURIComponent(token)}${suffix}`;
}

function unwrap(response) {
  if (!response.data?.success) {
    throw new Error(response.data?.message || "Unable to process this signing link.");
  }
  return response.data.data;
}

export async function validateSigningLink(token) {
  const response = await publicSigningApi.get(signingPath(token));
  return unwrap(response);
}

export function getSigningDocumentUrl(token) {
  return signingPath(token, "/document");
}

export async function loadSigningDocument(token) {
  const response = await publicSigningApi.get(getSigningDocumentUrl(token), {
    responseType: "blob",
  });
  const contentType = response.headers["content-type"] || "";
  if (!contentType.includes("application/pdf")) {
    throw new Error("The signing document is not a PDF.");
  }
  return URL.createObjectURL(response.data);
}

export async function requestSigningOtp(token, email) {
  const response = await publicSigningApi.post(signingPath(token, "/verify-otp"), { email });
  return unwrap(response);
}

export async function verifySigningOtp(token, email, otpCode) {
  const response = await publicSigningApi.post(signingPath(token, "/validate-otp"), {
    email,
    otp_code: otpCode,
  });
  return unwrap(response);
}

export async function submitSigningField(token, payload) {
  const response = await publicSigningApi.post(signingPath(token, "/sign"), payload);
  return unwrap(response);
}
