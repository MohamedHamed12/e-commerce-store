
'use client';

import { useEffect, useState } from 'react';

interface OrderItem {
  id: string;
  product_name: string;
  quantity: number;
  price: string;
  subtotal: string;
}

interface Order {
  id: string;
  status: string;
  total_price: string;
  created_at: string;
  items: OrderItem[];
  shipping_address: string;
  phone_number: string;
}

export default function OrderDetailPage({ params }: { params: { id: string } }) {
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
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Order #{order.id}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold mb-4">Order Details</h2>
          <p>Status: {order.status}</p>
          <p>Total: ${order.total_price}</p>
          <p>Date: {order.created_at}</p>
        </div>
        <div>
          <h2 className="text-xl font-bold mb-4">Shipping Information</h2>
          <p>{order.shipping_address}</p>
          <p>{order.phone_number}</p>
        </div>
      </div>
      <div className="mt-8">
        <h2 className="text-xl font-bold mb-4">Order Items</h2>
        <div className="space-y-4">
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between items-center p-4 border rounded-md">
              <div>
                <p className="font-semibold">{item.product_name}</p>
                <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
              </div>
              <div>
                <p className="font-semibold">${item.subtotal}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
