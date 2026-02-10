import prisma from '@/prisma/prisma-client';
import { NextResponse } from 'next/server';

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '6');
  const skip = (page - 1) * limit;

  try {
    const [videos, total] = await Promise.all([
      prisma.video.findMany({
        skip,
        take: limit,
        where: {
          channelId: id,
        },
        orderBy: { createdAt: 'desc' },
        include: {
          channel: { include: { image: true } },
          views: true,
          likes: true,
          category: true,
        },
      }),
      prisma.video.count({
        where: { channelId: id },
      }),
    ]);

    const hasMore = skip + videos.length < total;

    return NextResponse.json({
      videos,
      total,
      hasMore,
      page, // ✅ Добавлено
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Server Error' }, { status: 500 });
  }
}
