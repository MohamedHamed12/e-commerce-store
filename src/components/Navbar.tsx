
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between">
        <Link href="/" className="font-bold text-xl">E-commerce</Link>
        <div>
          <Link href="/store" className="mr-4">Store</Link>
          <Link href="/admin">Admin</Link>
        </div>
      </div>
    </nav>
  );
}
