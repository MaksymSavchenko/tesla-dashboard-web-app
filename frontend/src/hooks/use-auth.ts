'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export interface AuthHook {
  login: () => Promise<void>;
  logout: () => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

export function useAuth(): AuthHook {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Function to generate a random base64url encoded string
  const generateCodeVerifier = async () => {
    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    return btoa(String.fromCharCode.apply(null, Array.from(array)))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=/g, '');
  };

  // Function to create SHA256 hash of the code verifier
  const generateCodeChallenge = async (verifier: string) => {
    const encoder = new TextEncoder();
    const data = encoder.encode(verifier);
    const hash = await crypto.subtle.digest('SHA-256', data);
    return btoa(String.fromCharCode.apply(null, Array.from(new Uint8Array(hash))))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=/g, '');
  };

  const login = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const TESLA_AUTH_URL = 'https://auth.tesla.com/oauth2/v3/authorize';
      const CLIENT_ID = 'ownerapi';
      const REDIRECT_URI = 'https://auth.tesla.com/void/callback';
      
      // Store our app's callback URL in session storage to redirect after auth
      sessionStorage.setItem('tesla_app_callback', `${window.location.origin}/auth/callback`);

      // Generate PKCE values
      const codeVerifier = await generateCodeVerifier();
      const codeChallenge = await generateCodeChallenge(codeVerifier);
      
  // Store code verifier in both sessionStorage and localStorage for easier access
  sessionStorage.setItem('tesla_code_verifier', codeVerifier);
  localStorage.setItem('tesla_code_verifier', codeVerifier);

      // Create state for CSRF protection
      const state = crypto.randomUUID();
      sessionStorage.setItem('tesla_auth_state', state);

      const params = new URLSearchParams({
        client_id: CLIENT_ID,
        redirect_uri: REDIRECT_URI,
        response_type: 'code',
        scope: 'openid email offline_access',
        state,
        code_challenge_method: 'S256',
        code_challenge: codeChallenge,
      });

      // Store our callback URL
      sessionStorage.setItem('tesla_app_callback', `${window.location.origin}/auth/callback`);

      // Open Tesla auth in a popup window
      const width = 600;
      const height = 700;
      const left = window.screenX + (window.outerWidth - width) / 2;
      const top = window.screenY + (window.outerHeight - height) / 2;
      
      const authWindow = window.open(
        `${TESLA_AUTH_URL}?${params.toString()}`,
        'tesla_auth',
        `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes,status=yes`
      );

      if (!authWindow) {
        throw new Error('Popup was blocked. Please allow popups for this site.');
      }

      // Poll the popup window for the callback URL
      const pollTimer = setInterval(async () => {
        // If the popup is closed by the user, stop polling
        if (authWindow.closed) {
          clearInterval(pollTimer);
          setIsLoading(false);
          return;
        }

        try {
          // Check if the popup has been redirected to the callback URL
          if (authWindow.location.href.startsWith(REDIRECT_URI)) {
            const url = new URL(authWindow.location.href);
            const searchParams = url.searchParams;
            
            clearInterval(pollTimer);
            authWindow.close();

            if (searchParams.has('code')) {
              const code = searchParams.get('code');
              const responseState = searchParams.get('state');

              if (responseState !== state) {
                setError('State verification failed');
                setIsLoading(false);
                return;
              }

              try {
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
                  throw new Error('Failed to exchange code for token');
                }

                // Clear storage
                sessionStorage.removeItem('tesla_code_verifier');
                sessionStorage.removeItem('tesla_auth_state');
                
                router.push('/dashboard');
              } catch (err) {
                console.error('Token exchange error:', err);
                setError(err instanceof Error ? err.message : 'Failed to complete authentication');
                setIsLoading(false);
              }
            } else if (searchParams.has('error')) {
              setError(searchParams.get('error_description') || 'Authentication failed');
              setIsLoading(false);
            }
          }
        } catch (error) {
          // Ignore cross-origin errors which are expected until the redirect happens
        }
      }, 500);
    } catch (err) {
      console.error('Login error:', err);
      setError(err instanceof Error ? err.message : 'Authentication failed');
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      // Clear auth token cookie
      document.cookie = 'auth_token=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
      document.cookie = 'refresh_token=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
      router.push('/login');
    } catch (err) {
      console.error('Logout error:', err);
      setError(err instanceof Error ? err.message : 'Logout failed');
    } finally {
      setIsLoading(false);
    }
  };

  return { login, logout, isLoading, error };
}