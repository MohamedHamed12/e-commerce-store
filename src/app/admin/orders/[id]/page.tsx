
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
  const [status, setStatus] = useState('');

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await fetch(`/api/orders/${params.id}`);
        if (response.ok) {
          const data = await response.json();
          setOrder(data);
          setStatus(data.status);
        } else {
          console.error('Failed to fetch order');
        }
      } catch (error) {
        console.error('An error occurred while fetching the order', error);
      }
    };

    fetchOrder();
  }, [params.id]);

  const handleStatusUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch(`/api/orders/${params.id}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status }),
        }
      );

      if (response.ok) {
        const updatedOrder = await response.json();
        setOrder(updatedOrder);
        setStatus(updatedOrder.status);
      } else {
        console.error('Failed to update order status');
      }
    } catch (error) {
      console.error('An error occurred while updating the order status', error);
    }
  };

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
        <div className="mt-8">
          <h2 className="text-xl font-bold mb-4">Update Status</h2>
          <form onSubmit={handleStatusUpdate} className="flex items-center space-x-4">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="p-2 border rounded-md"
            >
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
            <button type="submit" className="bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-500">
              Update
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
