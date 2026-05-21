import { NextResponse } from 'next/server';

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:3001';

export async function GET() {
  try {
    const backendUrl = `${BACKEND_URL}/api/health`;

    const response = await fetch(backendUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      return NextResponse.json(
        { status: 'degraded', backend: 'unhealthy' },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json({
      status: 'ok',
      frontend: 'healthy',
      backend: data.status,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Health check failed:', error);
    return NextResponse.json(
      { status: 'unhealthy', error: 'Backend connection failed' },
      { status: 503 }
    );
  }
}
