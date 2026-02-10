import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/prisma/prisma-client';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const categoryId = searchParams.get('categoryId');
  const excludeId = searchParams.get('excludeId');

  if (!categoryId) {
    return NextResponse.json([]);
  }

  const videos = await prisma.video.findMany({
    where: {
      categoryId,
      id: { not: excludeId },
    },
    take: 10,
    orderBy: { createdAt: 'desc' },
    include: {
      channel: { include: { image: true } },
      likes: true,
      views: true,
    },
  });

  return NextResponse.json(videos);
}
