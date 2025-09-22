"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ManualAuthPage() {
  const [callbackUrl, setCallbackUrl] = useState("");
  const [code, setCode] = useState("");
  const [codeVerifier, setCodeVerifier] = useState("");
  const [state, setState] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  // Parse callback URL and extract code/state
  const handleParseUrl = () => {
    try {
      const url = new URL(callbackUrl);
      setCode(url.searchParams.get("code") || "");
      setState(url.searchParams.get("state") || "");
    } catch {
      setError("Invalid callback URL");
    }
  };

  // Try to auto-fill code_verifier from localStorage
  useEffect(() => {
    const verifier = localStorage.getItem("tesla_code_verifier");
    if (verifier) setCodeVerifier(verifier);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, code_verifier: codeVerifier }),
      });
      if (!res.ok) {
        throw new Error("Failed to exchange code for token");
      }
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Manual Tesla OAuth</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium">Callback URL</label>
          <input
            type="text"
            value={callbackUrl}
            onChange={e => setCallbackUrl(e.target.value)}
            className="w-full border px-2 py-1 rounded"
            placeholder="Paste full Tesla callback URL here"
          />
          <button type="button" className="mt-2 bg-gray-200 px-2 py-1 rounded" onClick={handleParseUrl}>
            Parse URL
          </button>
        </div>
        <div>
          <label className="block font-medium">Code</label>
          <input
            type="text"
            value={code}
            onChange={e => setCode(e.target.value)}
            className="w-full border px-2 py-1 rounded"
            required
          />
        </div>
        <div>
          <label className="block font-medium">Code Verifier</label>
          <input
            type="text"
            value={codeVerifier}
            onChange={e => setCodeVerifier(e.target.value)}
            className="w-full border px-2 py-1 rounded"
            required
          />
        </div>
        <div>
          <label className="block font-medium">State</label>
          <input
            type="text"
            value={state}
            onChange={e => setState(e.target.value)}
            className="w-full border px-2 py-1 rounded"
            required
          />
        </div>
        {error && <div className="text-red-600">{error}</div>}
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
          disabled={isLoading}
        >
          {isLoading ? "Authenticating..." : "Submit"}
        </button>
      </form>
      <div className="mt-6 text-sm text-gray-600">
        <p>Paste the <b>full Tesla callback URL</b> above. The form will parse <b>code</b> and <b>state</b> for you.<br />
        The <b>code_verifier</b> will be auto-filled from localStorage if available.</p>
      </div>
    </div>
  );
}
