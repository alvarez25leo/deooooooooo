import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ 
    message: 'Proxy test route working',
    timestamp: new Date().toISOString(),
    proxy: 'active'
  });
}

