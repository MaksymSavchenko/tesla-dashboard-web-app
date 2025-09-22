'use client';

import { useEffect } from 'react';

export default function VoidCallback() {
  useEffect(() => {
    // Get the current URL parameters
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    const state = params.get('state');
    const error = params.get('error');
    const errorDescription = params.get('error_description');

    // Get our app's callback URL from session storage
    const appCallback = sessionStorage.getItem('tesla_app_callback');
    const redirectUrl = new URL(appCallback || '/auth/callback', window.location.origin);

    // Add the auth parameters to our callback URL
    if (code) redirectUrl.searchParams.set('code', code);
    if (state) redirectUrl.searchParams.set('state', state);
    if (error) redirectUrl.searchParams.set('error', error);
    if (errorDescription) redirectUrl.searchParams.set('error_description', errorDescription);

    // If this is a popup, send message to opener
    if (window.opener) {
      window.opener.postMessage({
        type: 'TESLA_AUTH_CALLBACK',
        search: redirectUrl.searchParams.toString()
      }, window.location.origin);
      window.close();
    } else {
      // If not a popup, redirect to our callback
      window.location.href = redirectUrl.toString();
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Completing Authentication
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