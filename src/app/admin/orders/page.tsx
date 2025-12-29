
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Order {
  id: string;
  customerName: string;
  totalPrice: string;
  status: string;
}

export default function AdminOrdersPage() {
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
    <div>
      <h1 className="text-3xl font-bold mb-8">Orders</h1>
      <div className="bg-white rounded-md shadow overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left p-4">Order ID</th>
              <th className="text-left p-4">Customer</th>
              <th className="text-left p-4">Total</th>
              <th className="text-left p-4">Status</th>
              <th className="text-left p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b">
                <td className="p-4">{order.id}</td>
                <td className="p-4">{order.customerName}</td>
                <td className="p-4">${order.totalPrice}</td>
                <td className="p-4">{order.status}</td>
                <td className="p-4">
                  <Link href={`/admin/orders/${order.id}`}>
                    <p className="text-indigo-600 hover:underline">View</p>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
