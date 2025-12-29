
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Order {
  id: string;
}

export default function OrderConfirmationPage({ params }: { params: { id: string } }) {
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await fetch(`/api/orders/${params.id}`);
        if (response.ok) {
          const data = await response.json();
          setOrder(data);
        } else {
          console.error('Failed to fetch order');
        }
      } catch (error) {
        console.error('An error occurred while fetching the order', error);
      }
    };

    fetchOrder();
  }, [params.id]);

  if (!order) {
    return <div>Loading...</div>;
  }

  return (
    <div class="text-center">
      <h1 class="text-3xl font-bold mb-4">Thank You for Your Order!</h1>
      <p class="text-lg mb-8">Your order ID is: {order.id}</p>
      <div class="flex justify-center space-x-4">
        <Link href={`/store/orders/${order.id}`}>
          <p class="bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-500">
            View Order Details
          </p>
        </Link>
        <Link href="/store">
          <p class="bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-400">
            Continue Shopping
          </p>
        </Link>
      </div>
    </div>
  );
}
