
import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  // TODO: Replace with actual logic to fetch stats from a database
  const stats = {
    totalOrders: 123,
    totalRevenue: 12345.67,
    totalUsers: 45,
  };

  return NextResponse.json(stats);
}
