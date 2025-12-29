
'use client';

import { useEffect, useState } from 'react';

interface CartItem {
  id: string;
  product_name: string;
  quantity: number;
  price: string;
  subtotal: string;
}

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const fetchCartItems = async () => {
      try {
        const response = await fetch('/api/cart');
        if (response.ok) {
          const data = await response.json();
          setItems(data.items);
        } else {
          console.error('Failed to fetch cart items');
        }
      } catch (error) {
        console.error('An error occurred while fetching cart items', error);
      }
    };

    fetchCartItems();
  }, []);

  const handleQuantityChange = async (itemId: string, quantity: number) => {
    // TODO: Implement API call to update item quantity
    console.log(`Updating item ${itemId} to quantity ${quantity}`);
  };

  const handleRemoveItem = async (itemId: string) => {
    // TODO: Implement API call to remove item
    console.log(`Removing item ${itemId}`);
  };

  const totalPrice = items.reduce((total, item) => total + parseFloat(item.subtotal), 0);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between items-center p-4 border rounded-md">
                <div>
                  <p className="font-semibold">{item.product_name}</p>
                  <p className="text-sm text-gray-500">${item.price}</p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <button onClick={() => handleQuantityChange(item.id, item.quantity - 1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => handleQuantityChange(item.id, item.quantity + 1)}>+</button>
                  </div>
                  <button onClick={() => handleRemoveItem(item.id)} className="text-red-500">Remove</button>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border rounded-md">
            <h2 className="text-xl font-bold mb-4">Cart Summary</h2>
            <div className="flex justify-between">
              <p>Total:</p>
              <p className="font-semibold">${totalPrice.toFixed(2)}</p>
            </div>
            <button className="mt-4 w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-500">
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
