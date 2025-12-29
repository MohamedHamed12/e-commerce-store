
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
  customerName: string;
  totalPrice: string;
  status: string;
  shipping_address: string;
  items: OrderItem[];
}

export default function OrderDetailsPage({ params }: { params: { id: string } }) {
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
    <div>
      <h1 className="text-3xl font-bold mb-8">Order Details</h1>
      <div className="bg-white rounded-md shadow p-8">
        <div className="grid grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-bold mb-4">Customer Information</h2>
            <p><strong>Name:</strong> {order.customerName}</p>
            <p><strong>Shipping Address:</strong> {order.shipping_address}</p>
          </div>
          <div>
            <h2 className="text-xl font-bold mb-4">Order Information</h2>
            <p><strong>Order ID:</strong> {order.id}</p>
            <p><strong>Total Price:</strong> ${order.totalPrice}</p>
            <p><strong>Status:</strong> {order.status}</p>
          </div>
        </div>
        <div className="mt-8">
          <h2 className="text-xl font-bold mb-4">Order Items</h2>
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-4">Product</th>
                <th className="text-left p-4">Quantity</th>
                <th className="text-left p-4">Price</th>
                <th className="text-left p-4">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item) => (
                <tr key={item.id} className="border-b">
                  <td className="p-4">{item.product_name}</td>
                  <td className="p-4">{item.quantity}</td>
                  <td className="p-4">${item.price}</td>
                  <td className="p-4">${item.subtotal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
