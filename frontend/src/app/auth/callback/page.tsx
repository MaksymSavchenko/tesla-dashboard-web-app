'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function AuthCallback() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const handleCallback = async () => {
      try {
        // If we're in a popup, send the data back to the opener
        if (window.opener) {
          window.opener.postMessage({
            type: 'TESLA_AUTH_CALLBACK',
            search: searchParams.toString()
          }, window.location.origin);
          window.close();
          return;
        }

        const code = searchParams.get('code');
        const state = searchParams.get('state');
        const error = searchParams.get('error');
        const errorDescription = searchParams.get('error_description');

        // Handle error from Tesla
        if (error) {
          console.error('Tesla auth error:', error, errorDescription);
          router.push(`/login?error=${encodeURIComponent(errorDescription || error)}`);
          return;
        }

        if (!code || !state) {
          throw new Error('Missing code or state parameter');
        }

        // Verify state matches what we stored
        const storedState = sessionStorage.getItem('tesla_auth_state');
        if (state !== storedState) {
          throw new Error('State mismatch - possible CSRF attack');
        }

        // Get code verifier from session storage
        const codeVerifier = sessionStorage.getItem('tesla_code_verifier');
        if (!codeVerifier) {
          throw new Error('No code verifier found');
        }

        // Check for stored callback URL
        const storedCallback = sessionStorage.getItem('tesla_app_callback');
        if (storedCallback) {
          sessionStorage.removeItem('tesla_app_callback');
          router.replace(storedCallback + '?' + searchParams.toString());
          return;
        }

        // Exchange code for token
        const response = await fetch('/api/auth/token', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            code,
            code_verifier: codeVerifier,
          }),
        });

        if (!response.ok) {
          const errorData = await response.text();
          throw new Error(`Token exchange failed: ${errorData}`);
        }

        // Clear session storage
        sessionStorage.removeItem('tesla_code_verifier');
        sessionStorage.removeItem('tesla_auth_state');

        // Redirect to dashboard
        router.push('/dashboard');
      } catch (error) {
        console.error('Auth callback error:', error);
        router.push(`/login?error=${encodeURIComponent(error instanceof Error ? error.message : 'Authentication failed')}`);
      }
    };

    handleCallback();
  }, [router, searchParams]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Processing Authentication
        </h2>
        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-600" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}