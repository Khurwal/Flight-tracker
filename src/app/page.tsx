'use client';
import { useState } from 'react';
import FlightCard from '@/components/FlightCard';

export default function Home() {
  const [flightNumber, setFlightNumber] = useState('');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [flightData, setFlightData] = useState<any[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!flightNumber.trim()) return;

    setLoading(true);
    setError('');
    setFlightData(null);

    try {
      const res = await fetch(`/api/flight?flight_iata=${flightNumber.toUpperCase()}`);

      if (!res.ok) {
        throw new Error('Failed to fetch flight data');
      }

      const data = await res.json();

      if (data.error) {
        setError(data.error.info || data.error);
      } else if (data.data && data.data.length > 0) {
        setFlightData(data.data);
      } else {
        setError('No active flight found with that number.');
      }
    } catch (err) {
      setError('An error occurred while fetching data.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-24 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="z-10 text-center w-full max-w-2xl px-4">
        <h1 className="text-4xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-8 tracking-tighter">
          SKY TRACKER
        </h1>

        <form onSubmit={handleSearch} className="mb-12 relative w-full max-w-lg mx-auto group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative flex">
            <input
              type="text"
              value={flightNumber}
              onChange={(e) => setFlightNumber(e.target.value)}
              placeholder="Enter Flight Number (e.g. AA1234)"
              className="flex-1 bg-slate-900 text-white placeholder-slate-500 px-6 py-4 rounded-l-lg outline-none focus:ring-0 border-0 font-mono tracking-wider"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-slate-800 text-white px-8 py-4 rounded-r-lg font-bold uppercase tracking-wider hover:bg-slate-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed border-l border-slate-700"
            >
              {loading ? '...' : 'Track'}
            </button>
          </div>
        </form>

        {error && (
          <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-200 mb-8 backdrop-blur-sm animate-fade-in">
            {error}
          </div>
        )}

        <div className="grid gap-6 justify-items-center w-full">
          {flightData && flightData.map((flight, index) => (
            <FlightCard key={index} data={flight} />
          ))}
        </div>

        {!flightData && !loading && !error && (
          <div className="text-slate-600 text-sm font-mono mt-8">
            Ready to track global flights via Aviationstack
          </div>
        )}
      </div>
    </main>
  );
}
