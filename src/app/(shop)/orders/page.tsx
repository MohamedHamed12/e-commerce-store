
'use client';

import { useEffect, useState } from 'react';

interface Order {
  id: string;
  status: string;
  total_price: string;
  created_at: string;
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch('/api/orders');
        if (response.ok) {
          const data = await response.json();
          setOrders(data.results);
        } else {
          console.error('Failed to fetch orders');
        }
      } catch (error) {
        console.error('An error occurred while fetching orders', error);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Your Orders</h1>
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="p-4 border rounded-md">
            <div className="flex justify-between">
              <div>
                <p className="font-semibold">Order #{order.id}</p>
                <p className="text-sm text-gray-500">{order.created_at}</p>
              </div>
              <div>
                <p className="font-semibold">{order.status}</p>
                <p className="text-sm text-gray-500">Total: ${order.total_price}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
