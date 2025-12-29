
import Link from 'next/link';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-gray-100">
      <div className="w-64 bg-gray-800 text-white">
        <div className="p-4 text-xl font-bold">Admin</div>
        <nav className="mt-8">
          <ul>
            <li>
              <Link href="/admin">
                <p className="block p-4 hover:bg-gray-700">Dashboard</p>
              </Link>
            </li>
            <li>
              <Link href="/admin/products">
                <p className="block p-4 hover:bg-gray-700">Products</p>
              </Link>
            </li>
            <li>
              <Link href="/admin/orders">
                <p className="block p-4 hover:bg-gray-700">Orders</p>
              </Link>
            </li>
            <li>
              <Link href="/admin/users">
                <p className="block p-4 hover:bg-gray-700">Users</p>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow p-4">
          <h1 className="text-2xl font-bold">Dashboard</h1>
        </header>
        <main className="flex-1 p-8">{children}</main>
      </div>
    </div>
  );
}
