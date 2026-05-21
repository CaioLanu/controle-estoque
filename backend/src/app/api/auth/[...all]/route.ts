import { auth } from '@/lib/auth';
import { toNextJsHandler } from 'better-auth/next-js';
import { NextRequest } from 'next/server';

const baseHandler = toNextJsHandler(auth);

export async function GET(request: NextRequest) {
  return baseHandler.GET(request);
}

export async function POST(request: NextRequest) {
  return baseHandler.POST(request);
}

export async function PUT(request: NextRequest) {
  return baseHandler.PUT(request);
}

export async function DELETE(request: NextRequest) {
  return baseHandler.DELETE(request);
}
