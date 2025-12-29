
'use client';

import { useEffect, useState } from 'react';

interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
}

export default function ProductListingPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`/api/products?search=${searchTerm}`);
        if (response.ok) {
          const data = await response.json();
          setProducts(data.results);
        } else {
          console.error('Failed to fetch products');
        }
      } catch (error) {
        console.error('An error occurred while fetching products', error);
      }
    };

    fetchProducts();
  }, [searchTerm]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Products</h1>
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="p-2 border rounded-md"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <div key={product.id} className="border rounded-md overflow-hidden">
            <img src={product.image} alt={product.name} className="w-full h-64 object-cover" />
            <div className="p-4">
              <h2 className="text-xl font-bold">{product.name}</h2>
              <p className="text-gray-500">{product.description}</p>
              <div className="flex justify-between items-center mt-4">
                <p className="font-semibold">${product.price}</p>
                <button className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-500">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
