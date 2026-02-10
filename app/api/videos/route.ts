import prisma from '@/prisma/prisma-client';
import { NextResponse } from 'next/server';
import { auth } from '@/shared/lib/auth/auth'; // ✅ Получаем пользователя

export async function GET(request: Request) {
  const session = await auth(); // ✅ Авторизация
  const userId = session?.user.id;

  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '10');
  const categoryId = searchParams.get('category');
  const skip = (page - 1) * limit;

  try {
    const where = categoryId ? { categoryId } : {};

    const videos = await prisma.video.findMany({
      skip,
      take: limit,
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        category: true,
        channel: { include: { image: true } },
        comments: {
          include: { user: true, answerForComments: { include: { user: true } } },
        },
        views: true,
        likes: true,
      },
    });

    // 🔁 Добавляем isWatched для каждого видео
    const videosWithMeta = await Promise.all(
      videos.map(async (video) => {
        const hasView = userId
          ? await prisma.views.findFirst({
              where: {
                videoId: video.id,
                userId,
              },
              select: { id: true },
            })
          : null;

        return {
          ...video,
          isWatched: !!hasView, // ✅ Флаг просмотра
        };
      }),
    );

    const total = await prisma.video.count({ where });
    const hasMore = skip + videos.length < total;

    return NextResponse.json({ videos: videosWithMeta, total, hasMore });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Server Error' }, { status: 500 });
  }
}
