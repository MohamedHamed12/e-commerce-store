
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const { email, password } = await req.json();

  // TODO: Replace with actual authentication logic
  if (email === 'test@example.com' && password === 'password') {
    return NextResponse.json({ message: 'Login successful' });
  } else {
    return new Response(
      JSON.stringify({ message: 'Invalid email or password' }),
      {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}
