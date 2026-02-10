import { NextResponse } from 'next/server';
import prisma from '@/prisma/prisma-client';
import { SearchSuggestion } from '@/app/types/search';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get('q');
  const limit = parseInt(searchParams.get('limit') || '8');

  if (!query || query.trim().length === 0) {
    return NextResponse.json([] satisfies SearchSuggestion[]);
  }

  try {
    // Ищем видео
    const videos = await prisma.video.findMany({
      where: {
        title: {
          contains: query,
          mode: 'insensitive',
        },
      },
      select: {
        id: true,
        title: true,
      },
      take: Math.ceil(limit / 2),
    });

    // Ищем каналы
    const channels = await prisma.channel.findMany({
      where: {
        name: {
          contains: query,
          mode: 'insensitive',
        },
      },
      select: {
        id: true,
        name: true,
      },
      take: Math.floor(limit / 2),
    });

    // ✅ Формируем результат с кастомным полем `type` УЖЕ ПОСЛЕ БД
    const results: SearchSuggestion[] = [
      ...videos.map((v) => ({ id: v.id, title: v.title, type: 'video' }) as const),
      ...channels.map((c) => ({ id: c.id, name: c.name, type: 'channel' }) as const),
    ];

    // Сортируем: те, кто начинается с запроса — выше
    results.sort((a, b) => {
      const aText = a.type === 'video' ? a.title : a.name;
      const bText = b.type === 'video' ? b.title : b.name;
      const aStarts = aText.toLowerCase().startsWith(query.toLowerCase());
      const bStarts = bText.toLowerCase().startsWith(query.toLowerCase());
      if (aStarts && !bStarts) return -1;
      if (!aStarts && bStarts) return 1;
      return 0;
    });

    return NextResponse.json(results);
  } catch (error) {
    console.error('GET /api/search/suggestions', error);
    return NextResponse.json({ error: 'Server Error' }, { status: 500 });
  }
}
