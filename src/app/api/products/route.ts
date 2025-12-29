
import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const search = searchParams.get('search') || '';

  // TODO: Replace with actual logic to fetch products from a database
  const allProducts = [
    {
      id: '1',
      name: 'Product 1',
      description: 'This is the first product',
      price: '100.00',
      image: 'https://via.placeholder.com/300',
      stock: 10,
      category: 1,
    },
    {
      id: '2',
      name: 'Product 2',
      description: 'This is the second product',
      price: '50.00',
      image: 'https://via.placeholder.com/300',
      stock: 5,
      category: 1,
    },
    {
      id: '3',
      name: 'Product 3',
      description: 'This is the third product',
      price: '25.00',
      image: 'https://via.placeholder.com/300',
      stock: 20,
      category: 2,
    },
  ];

  const filteredProducts = allProducts.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return NextResponse.json({ results: filteredProducts });
}

export async function POST(req: Request) {
  const { name, description, price, image, stock, category } = await req.json();

  if (!name || !description || !price || !image || !stock || !category) {
    return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
  }

  // TODO: Replace with actual logic to create a product in a database
  const newProduct = {
    id: String(Math.random()), // Replace with a proper ID generation
    name,
    description,
    price,
    image,
    stock,
    category,
  };

  return NextResponse.json(newProduct, { status: 201 });
}
