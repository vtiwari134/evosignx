import { useEffect, useState } from "react";
import { validateSigningLink } from "../services/signingService";

export default function useSigning(token) {
  const [loading, setLoading] = useState(() => Boolean(token));
  const [signingData, setSigningData] = useState(null);
  const [error, setError] = useState(() => (token ? null : "This signing link is incomplete."));

  useEffect(() => {
    if (!token) {
      return undefined;
    }

    let cancelled = false;

    const loadSigningData = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await validateSigningLink(token);
        if (!cancelled) setSigningData(data);
      } catch (err) {
        if (!cancelled) {
          setError(err.response?.data?.message || err.message || "Unable to validate this signing link.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadSigningData();
    return () => {
      cancelled = true;
    };
  }, [token]);

  return {
    loading,
    signingData,
    error,
  };
}
