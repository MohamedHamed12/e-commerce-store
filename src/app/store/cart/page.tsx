
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface CartItem {
  id: string;
  product_name: string;
  quantity: number;
  price: string;
  subtotal: string;
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  useEffect(() => {
    // TODO: Replace with actual logic to fetch cart items from an API
    const fetchCartItems = () => {
      const mockCartItems: CartItem[] = [
        {
          id: '1',
          product_name: 'Product 1',
          quantity: 2,
          price: '100.00',
          subtotal: '200.00',
        },
        {
          id: '2',
          product_name: 'Product 2',
          quantity: 1,
          price: '50.00',
          subtotal: '50.00',
        },
      ];
      setCartItems(mockCartItems);
    };

    fetchCartItems();
  }, []);

  const totalPrice = cartItems.reduce((total, item) => total + parseFloat(item.subtotal), 0).toFixed(2);

  return (
    <div>
      <h1 class="text-3xl font-bold mb-8">Shopping Cart</h1>
      <div class="bg-white rounded-md shadow overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b">
              <th class="text-left p-4">Product</th>
              <th class="text-left p-4">Quantity</th>
              <th class="text-left p-4">Price</th>
              <th class="text-left p-4">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map((item) => (
              <tr key={item.id} class="border-b">
                <td class="p-4">{item.product_name}</td>
                <td class="p-4">{item.quantity}</td>
                <td class="p-4">${item.price}</td>
                <td class="p-4">${item.subtotal}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div class="flex justify-end mt-8">
        <div class="text-2xl font-bold">Total: ${totalPrice}</div>
      </div>
      <div class="flex justify-end mt-4">
        <Link href="/store/checkout">
          <p class="bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-500">
            Checkout
          </p>
        </Link>
      </div>
    </div>
  );
}
