import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

export async function GET(request: NextRequest) {
  // Generate PKCE code verifier and challenge
  const codeVerifier = crypto.randomBytes(32).toString('base64url');
  const codeChallenge = crypto
    .createHash('sha256')
    .update(codeVerifier)
    .digest('base64url');

  // Generate state
  const state = crypto.randomUUID();

  // Store codeVerifier and state in a secure cookie
  const response = NextResponse.redirect(
    `https://auth.tesla.com/oauth2/v3/authorize?` +
      new URLSearchParams({
        client_id: 'ownerapi',
        redirect_uri: `${request.nextUrl.origin}/api/auth/tesla/callback`,
        response_type: 'code',
        scope: 'openid email offline_access',
        state,
        code_challenge_method: 'S256',
  code_challenge: codeChallenge,
      }).toString()
  );
  response.cookies.set('tesla_code_verifier', codeVerifier, { httpOnly: true, secure: true, path: '/' });
  response.cookies.set('tesla_auth_state', state, { httpOnly: true, secure: true, path: '/' });
  return response;
}
