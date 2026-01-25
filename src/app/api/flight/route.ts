import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const flightHash = searchParams.get('flight_iata');

    if (!flightHash) {
        return NextResponse.json({ error: 'Missing flight_iata parameter' }, { status: 400 });
    }

    const apiKey = process.env.AVIATIONSTACK_API_KEY;

    if (!apiKey) {
        return NextResponse.json({ error: 'Server configuration error: API Key missing' }, { status: 500 });
    }

    try {
        // Aviationstack is HTTP only for free tier, but let's try to use the user's requirement.
        // The user specifically mentioned "Aviationstack is an HTTP-only API" and to use the proxy for that reason.
        const apiUrl = `http://api.aviationstack.com/v1/flights?access_key=${apiKey}&flight_iata=${flightHash}`;

        // Using fetch
        const response = await fetch(apiUrl);

        if (!response.ok) {
            return NextResponse.json({ error: `Upstream API error: ${response.statusText}` }, { status: response.status });
        }

        const data = await response.json();
        return NextResponse.json(data);

    } catch (error) {
        console.error('Proxy error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
