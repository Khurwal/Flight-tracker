import React from 'react';

interface FlightData {
    flight_date: string;
    flight_status: string;
    departure: {
        airport: string;
        timezone: string;
        iata: string;
        icao: string;
        terminal: string;
        gate: string;
        delay: number;
        scheduled: string;
        estimated: string;
        actual: string;
        estimated_runway: string;
        actual_runway: string;
    };
    arrival: {
        airport: string;
        timezone: string;
        iata: string;
        icao: string;
        terminal: string;
        gate: string;
        baggage: string;
        delay: number;
        scheduled: string;
        estimated: string;
        actual: string;
        estimated_runway: string;
        actual_runway: string;
    };
    airline: {
        name: string;
        iata: string;
        icao: string;
    };
    flight: {
        number: string;
        iata: string;
        icao: string;
        codeshared: unknown;
    };
}

interface FlightCardProps {
    data: FlightData;
}

const FlightCard: React.FC<FlightCardProps> = ({ data }) => {
    const { airline, flight, departure, arrival, flight_status } = data;

    const getStatusColor = (status: string) => {
        switch (status.toLowerCase()) {
            case 'active':
                return 'text-green-400';
            case 'landed':
                return 'text-blue-400';
            case 'scheduled':
                return 'text-yellow-400';
            case 'cancelled':
                return 'text-red-400';
            case 'incident':
                return 'text-red-500';
            case 'diverted':
                return 'text-orange-400';
            default:
                return 'text-gray-400';
        }
    };

    return (
        <div className="w-full max-w-md bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-2xl p-6 shadow-xl transform transition-all hover:scale-[1.02] hover:shadow-2xl">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-white tracking-wide">{airline.name}</h2>
                    <p className="text-slate-400 text-sm font-mono tracking-wider">{flight.iata}</p>
                </div>
                <div className={`text-sm font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-slate-900/50 border border-slate-700 ${getStatusColor(flight_status)}`}>
                    {flight_status}
                </div>
            </div>

            <div className="flex justify-between items-center relative">
                {/* Departure */}
                <div className="text-left w-1/3">
                    <p className="text-3xl font-black text-white">{departure.iata}</p>
                    <p className="text-slate-500 text-xs truncate max-w-full">{departure.airport}</p>
                    <p className="text-slate-300 text-sm mt-1 font-mono">
                        {new Date(departure.scheduled).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                </div>

                {/* Path Visual */}
                <div className="flex-1 flex flex-col items-center justify-center px-2">
                    <div className="w-full h-0.5 bg-slate-600 relative flex items-center justify-center">
                        <div className="absolute w-2 h-2 bg-slate-400 rounded-full left-0 -ml-1"></div>
                        <div className="absolute w-2 h-2 bg-slate-400 rounded-full right-0 -mr-1"></div>
                        <svg className="w-6 h-6 text-slate-400 transform rotate-90 absolute" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                        </svg>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-2 tracking-widest uppercase">Flight Time</p>
                </div>

                {/* Arrival */}
                <div className="text-right w-1/3">
                    <p className="text-3xl font-black text-white">{arrival.iata}</p>
                    <p className="text-slate-500 text-xs truncate max-w-full">{arrival.airport}</p>
                    <p className="text-slate-300 text-sm mt-1 font-mono">
                        {new Date(arrival.scheduled).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-700/50 flex justify-between text-xs text-slate-400 font-mono">
                <div>
                    <span className="block text-slate-600 uppercase tracking-wider mb-1">Terminal</span>
                    <span className="text-slate-200">{departure.terminal || '-'} → {arrival.terminal || '-'}</span>
                </div>
                <div className="text-right">
                    <span className="block text-slate-600 uppercase tracking-wider mb-1">Gate</span>
                    <span className="text-slate-200">{departure.gate || '-'} → {arrival.gate || '-'}</span>
                </div>
            </div>
        </div>
    );
};

export default FlightCard;
