import { NextResponse } from 'next/server';
import prisma from '@/prisma/prisma-client';

export async function GET() {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { name: 'asc' },
      select: {
        id: true,
        name: true,
      },
    });

    return NextResponse.json(categories);
  } catch (error) {
    console.error('GET /api/categories', error);
    return NextResponse.json({ error: 'Server Error' }, { status: 500 });
  }
}
