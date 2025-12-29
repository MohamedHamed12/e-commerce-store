
import { NextResponse } from 'next/server';

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  // TODO: Replace with actual logic to fetch a product from a database
  const product = {
    id: params.id,
    name: 'Product ' + params.id,
    description: 'This is the product with id ' + params.id,
    price: '100.00',
    image: 'https://via.placeholder.com/300',
    stock: 10,
    category: 1,
  };

  return NextResponse.json(product);
}

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { name, description, price, image, stock, category } = await req.json();

  if (!name || !description || !price || !image || !stock || !category) {
    return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
  }

  // TODO: Replace with actual logic to update a product in a database
  const updatedProduct = {
    id: params.id,
    name,
    description,
    price,
    image,
    stock,
    category,
  };

  return NextResponse.json(updatedProduct);
}

export async function DELETE(
    req: Request,
    { params }: { params: { id: string } }
) {
    // TODO: Replace with actual logic to delete a product from a database
    return NextResponse.json({ message: `Product ${params.id} deleted` });
}
