
import { NextResponse } from 'next/server';

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  // TODO: Replace with actual logic to fetch an order from a database
  const order = {
    id: params.id,
    user: 1,
    status: 'Processing',
    total_price: '100.00',
    shipping_address: '123 Main St, Anytown, USA',
    phone_number: '123-456-7890',
    items: [
      {
        id: '1',
        order: params.id,
        product: '1',
        product_name: 'Product 1',
        quantity: 1,
        price: '100.00',
        subtotal: '100.00',
      },
    ],
    created_at: '2024-01-01T12:00:00Z',
  };

  return NextResponse.json(order);
}

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { status } = await req.json();

  // TODO: Replace with actual logic to update an order in a database
  const updatedOrder = {
    id: params.id,
    user: 1,
    status,
    total_price: '100.00',
    shipping_address: '123 Main St, Anytown, USA',
    phone_number: '123-456-7890',
    items: [
      {
        id: '1',
        order: params.id,
        product: '1',
        product_name: 'Product 1',
        quantity: 1,
        price: '100.00',
        subtotal: '100.00',
      },
    ],
    created_at: '2024-01-01T12:00:00Z',
  };

  return NextResponse.json(updatedOrder);
}
