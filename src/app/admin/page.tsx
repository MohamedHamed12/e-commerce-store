
'use client';

import { useEffect, useState } from 'react';

interface Stats {
  totalOrders: number;
  totalRevenue: number;
  totalUsers: number;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('/api/admin/stats');
        if (response.ok) {
          const data = await response.json();
          setStats(data);
        } else {
          console.error('Failed to fetch stats');
        }
      } catch (error) {
        console.error('An error occurred while fetching stats', error);
      }
    };

    fetchStats();
  }, []);

  if (!stats) {
    return <div>Loading...</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="p-4 bg-white rounded-md shadow">
        <h2 className="text-lg font-bold">Total Orders</h2>
        <p className="text-3xl font-bold">{stats.totalOrders}</p>
      </div>
      <div className="p-4 bg-white rounded-md shadow">
        <h2 className="text-lg font-bold">Total Revenue</h2>
        <p className="text-3xl font-bold">${stats.totalRevenue.toFixed(2)}</p>
      </div>
      <div className="p-4 bg-white rounded-md shadow">
        <h2 className="text-lg font-bold">Total Users</h2>
        <p className="text-3xl font-bold">{stats.totalUsers}</p>
      </div>
    </div>
  );
}
