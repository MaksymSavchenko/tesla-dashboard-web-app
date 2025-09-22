'use client';

import { useAuth } from '@/hooks/use-auth';
import { useEffect, useState } from 'react';

export default function DashboardPage() {
  const { logout, isLoading } = useAuth();
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchVehicles() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch('/api/tesla/vehicles');
        if (!res.ok) {
          throw new Error('Failed to fetch vehicles');
        }
        const data = await res.json();
        setVehicles(data.response?.vehicles || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    }
    fetchVehicles();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center">
                <h1 className="text-xl font-bold text-gray-800">Tesla Dashboard</h1>
              </div>
            </div>
            <div className="flex items-center">
              <button
                onClick={logout}
                disabled={isLoading}
                className="ml-3 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                {isLoading ? 'Logging out...' : 'Logout'}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="border-4 border-dashed border-gray-200 rounded-lg min-h-96 flex flex-col items-center justify-center">
            {loading ? (
              <p className="text-gray-500 text-xl">Loading vehicle data...</p>
            ) : error ? (
              <p className="text-red-500 text-xl">{error}</p>
            ) : vehicles.length === 0 ? (
              <p className="text-gray-500 text-xl">No vehicles found</p>
            ) : (
              <div className="w-full">
                <h2 className="text-lg font-semibold mb-4">Your Vehicles</h2>
                <ul className="space-y-4">
                  {vehicles.map(vehicle => (
                    <li key={vehicle.id_s} className="p-4 bg-white rounded shadow">
                      <div className="font-bold">{vehicle.display_name || vehicle.vin}</div>
                      <div className="text-sm text-gray-600">VIN: {vehicle.vin}</div>
                      <div className="text-sm text-gray-600">State: {vehicle.state}</div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}