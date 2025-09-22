import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const accessToken = request.cookies.get('tesla_access_token')?.value;
  if (!accessToken) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  // Fetch vehicles from Tesla API
  const res = await fetch('https://owner-api.teslamotors.com/api/1/vehicles', {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!res.ok) {
    let errorText = '';
    try {
      errorText = await res.text();
    } catch {}
    return NextResponse.json({ error: 'Failed to fetch vehicles', details: errorText, status: res.status }, { status: 500 });
  }

  const data = await res.json();
  return NextResponse.json(data);
}
