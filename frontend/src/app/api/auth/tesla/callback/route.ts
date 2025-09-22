import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const code = searchParams.get('code');
  const state = searchParams.get('state');
  const error = searchParams.get('error');

  // Get code_verifier and state from cookies
  const codeVerifier = request.cookies.get('tesla_code_verifier')?.value;
  const storedState = request.cookies.get('tesla_auth_state')?.value;

  if (error) {
    return NextResponse.redirect(`/login?error=${encodeURIComponent(error)}`);
  }

  if (!code || !state || !codeVerifier) {
    return NextResponse.redirect(`/login?error=Missing+parameters`);
  }

  if (state !== storedState) {
    return NextResponse.redirect(`/login?error=State+mismatch`);
  }

  // Exchange code for token
  const tokenRes = await fetch('https://auth.tesla.com/oauth2/v3/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      grant_type: 'authorization_code',
      client_id: 'ownerapi',
      code,
      code_verifier: codeVerifier,
      redirect_uri: `${request.nextUrl.origin}/api/auth/tesla/callback`,
    }),
  });

  if (!tokenRes.ok) {
    return NextResponse.redirect(`/login?error=Token+exchange+failed`);
  }

  const tokenData = await tokenRes.json();
  // Set token in cookie (or session, as needed)
  const response = NextResponse.redirect('/dashboard');
  response.cookies.set('tesla_access_token', tokenData.access_token, { httpOnly: true, secure: true, path: '/' });
  // Optionally set refresh_token, id_token, etc.
  return response;
}
