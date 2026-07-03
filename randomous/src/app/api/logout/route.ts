import { NextResponse } from 'next/server';

export const runtime = 'edge';
export async function POST() {
  const response = NextResponse.json({ success: true });
  // This clears the security token
  response.cookies.set('admin_token', '', { expires: new Date(0) });
  return response;
}