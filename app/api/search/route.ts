import { NextResponse } from 'next/server';
import prisma from '@/prisma/prisma-client';
import { auth } from '@/shared/lib/auth/auth';

export async function GET(req: Request) {
  const session = await auth();
  const { searchParams } = new URL(req.url);
  const query = searchParams.get('q');
  const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10));
  const limit = Math.min(50, Math.max(1, parseInt(searchParams.get('limit') || '10', 10)));
  const skip = (page - 1) * limit;
  const userId = session?.user.id;

  if (!query || query.trim().length === 0) {
    return NextResponse.json({ videos: [], total: 0, nextPage: null });
  }

  try {
    const videos = await prisma.video.findMany({
      where: {
        title: {
          contains: query,
          mode: 'insensitive',
        },
      },
      include: {
        channel: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
        views: true,
      },
      take: limit,
      skip,
      orderBy: {
        createdAt: 'desc',
      },
    });

    const videosWithMeta = await Promise.all(
      videos.map(async (video) => {
        const [viewCount, hasView] = await Promise.all([
          // Общее количество просмотров
          prisma.views.count({ where: { videoId: video.id } }),

          // Просматривал ли текущий пользователь
          userId
            ? prisma.views.findFirst({
                where: { videoId: video.id, userId },
                select: { id: true },
              })
            : null,
        ]);

        return {
          ...video,
          thumbnail: video.wallpaper || '/placeholder-thumbnail.jpg',
          duration: video.date ? Math.floor(video.date.getTime() / 1000) : null,
          viewCount, // ✅ Число
          isWatched: !!hasView,
        };
      }),
    );

    const total = await prisma.video.count({
      where: {
        title: {
          contains: query,
          mode: 'insensitive',
        },
      },
    });

    const nextPage = total > skip + videos.length ? page + 1 : null;

    return NextResponse.json({
      videos: videosWithMeta, // ✅ Передаём уже обогащённые данные
      total,
      nextPage,
    });
  } catch (error) {
    console.error('GET /api/search', error);
    return NextResponse.json({ error: 'Server Error' }, { status: 500 });
  }
}
