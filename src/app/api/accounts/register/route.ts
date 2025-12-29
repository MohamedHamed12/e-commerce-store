
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const { email, password } = await req.json();

  // TODO: Replace with actual registration logic
  if (email && password) {
    return NextResponse.json({ message: 'Registration successful' });
  } else {
    return new Response(
      JSON.stringify({ message: 'Missing email or password' }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}
