
import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  // TODO: Replace with actual logic to fetch cart items from a database
  const cart = {
    items: [
      {
        id: '1',
        product: '1',
        product_name: 'Product 1',
        quantity: 1,
        price: '100.00',
        subtotal: '100.00',
      },
      {
        id: '2',
        product: '2',
        product_name: 'Product 2',
        quantity: 2,
        price: '50.00',
        subtotal: '100.00',
      },
    ],
  };

  return NextResponse.json(cart);
}
