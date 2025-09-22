import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { code, code_verifier } = await req.json();

    if (!code || !code_verifier) {
      return new NextResponse('Missing required parameters', { status: 400 });
    }

    const CLIENT_ID = 'ownerapi';
    const REDIRECT_URI = 'https://auth.tesla.com/void/callback';

    // Step 1: Exchange authorization code for bearer token
    const tokenResponse = await fetch('https://auth.tesla.com/oauth2/v3/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent': 'Tesla App',
      },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        client_id: CLIENT_ID,
        code,
        code_verifier,
        redirect_uri: REDIRECT_URI,
      }).toString(),
    });

    if (!tokenResponse.ok) {
      const error = await tokenResponse.text();
      console.error('Token exchange failed:', error);
      return new NextResponse('Failed to exchange code for token', { 
        status: tokenResponse.status 
      });
    }

    const tokens = await tokenResponse.json();

    // Step 2: Exchange bearer token for access token (if needed for older API versions)
    let accessToken = tokens.access_token;
    if (!tokens.access_token) {
      const accessTokenResponse = await fetch('https://owner-api.teslamotors.com/oauth/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${tokens.access_token}`,
        },
        body: JSON.stringify({
          grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
          client_id: 'ownerapi',
        }),
      });

      if (!accessTokenResponse.ok) {
        console.error('Access token exchange failed:', await accessTokenResponse.text());
        return new NextResponse('Failed to obtain access token', { 
          status: accessTokenResponse.status 
        });
      }

      const accessTokenData = await accessTokenResponse.json();
      accessToken = accessTokenData.access_token;
    }

    // Create response with success message
    const response = NextResponse.json({ success: true });

    // Set tokens in HTTP-only cookies
    response.cookies.set('tesla_access_token', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 8, // 8 hours - Tesla tokens expire in 8 hours
    });

    if (tokens.refresh_token) {
      response.cookies.set('tesla_refresh_token', tokens.refresh_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 45, // 45 days - Tesla refresh tokens last 45 days
      });
    }

    return response;
  } catch (error) {
    console.error('Token exchange error:', error);
    return new NextResponse(
      error instanceof Error ? error.message : 'Internal server error',
      { status: 500 }
    );
  }
}