
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const { email } = await req.json();

  // TODO: Replace with actual logic to send a password reset link
  if (email) {
    return NextResponse.json({ message: 'Password reset link sent' });
  } else {
    return new Response(JSON.stringify({ message: 'Missing email' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
