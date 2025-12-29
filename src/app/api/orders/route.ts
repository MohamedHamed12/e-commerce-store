
import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  // TODO: Replace with actual logic to fetch orders from a database
  const orders = {
    count: 2,
    next: null,
    previous: null,
    results: [
      {
        id: '1',
        user: 1,
        status: 'Processing',
        total_price: '100.00',
        shipping_address: '123 Main St, Anytown, USA',
        phone_number: '123-456-7890',
        items: [
          {
            id: '1',
            order: '1',
            product: '1',
            product_name: 'Product 1',
            quantity: 1,
            price: '100.00',
            subtotal: '100.00',
          },
        ],
        created_at: '2024-01-01T12:00:00Z',
      },
      {
        id: '2',
        user: 1,
        status: 'Shipped',
        total_price: '50.00',
        shipping_address: '123 Main St, Anytown, USA',
        phone_number: '123-456-7890',
        items: [
          {
            id: '2',
            order: '2',
            product: '2',
            product_name: 'Product 2',
            quantity: 1,
            price: '50.00',
            subtotal: '50.00',
          },
        ],
        created_at: '2024-01-02T12:00:00Z',
      },
    ],
  };

  return NextResponse.json(orders);
}
