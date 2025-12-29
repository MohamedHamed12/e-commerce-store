
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const router = useRouter();
  const [customerName, setCustomerName] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    // TODO: Replace with actual logic to get cart items
    const cartItems = [
      { productId: '1', quantity: 2, price: '100.00' },
      { productId: '2', quantity: 1, price: '50.00' },
    ];

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          shippingAddress,
          phoneNumber,
          items: cartItems,
        }),
      });

      if (response.ok) {
        const order = await response.json();
        router.push(`/store/orders/${order.id}/confirmation`);
      } else {
        console.error('Failed to place order');
      }
    } catch (error) {
      console.error('An error occurred while placing the order', error);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      <div className="bg-white rounded-md shadow p-8">
        <form onSubmit={handlePlaceOrder}>
          <div className="mb-4">
            <label htmlFor="customerName" className="block text-lg font-bold mb-2">Full Name</label>
            <input
              type="text"
              id="customerName"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full p-2 border rounded-md"
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="shippingAddress" className="block text-lg font-bold mb-2">Shipping Address</label>
            <textarea
              id="shippingAddress"
              value={shippingAddress}
              onChange={(e) => setShippingAddress(e.target.value)}
              className="w-full p-2 border rounded-md"
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="phoneNumber" className="block text-lg font-bold mb-2">Phone Number</label>
            <input
              type="tel"
              id="phoneNumber"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="w-full p-2 border rounded-md"
              required
            />
          </div>
          <button type="submit" className="bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-500">
            Place Order
          </button>
        </form>
      </div>
    </div>
  );
}
