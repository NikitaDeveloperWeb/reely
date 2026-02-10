import { NextResponse } from 'next/server';
import prisma from '@/prisma/prisma-client';

export async function GET() {
  try {
    const subs = await prisma.subscriptions.findMany({
      include: {
        subscribedTo: {
          include: { image: true },
        },
      },
    });
    return NextResponse.json(subs);
  } catch (error) {
    console.error('GET /api/subscriptions', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
